# PHASE9_ROUND308_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 308.**
Đợt mở sched 17:35:51Z 15/12/2026 (FREEZE 19:35Z, hạn cứng 20:35Z). GO 19:06:36Z, phân tích xong 19:33:32Z, scan 19:34:58Z; nộp sau FREEZE, trước hạn cứng (suite/smoke/driver dài dưới tải cao).
Boot: đầu đợt `796822de-8975-4ca2-8c89-70a87a16e152` (uptime -s 15:41:19Z, kiểm 17:38Z) → **reboot 17:43:11Z** → `bc0490d0-a2c8-4653-b068-a3a74516fc37` (btime 1797356591; số thứ tự parent phán — boot.num null trong JSON). Toàn bộ smoke/driver/phân tích trên bc0490d0.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round308-p3/`.
Neo: aggregate 307 §14.2(k)(n)(q) + §9; P3-307 LIMITS. DECODE neo **304** (parent §14.2(n)-307 GIỮ 304), (A) chuỗi **0** (không đạt 27 lần), clamp (i)=0 chuỗi 0-(i) **1**, drift S2 307 = 74/631/497 (tốt cả 3, chuỗi cải thiện 1), sampler BẬT 41.
Tất cả giờ UTC. F tự báo dạng `F-308-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate308.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round308-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-308-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Không ghi tự khai nào khác trong cửa.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-307): KHÔNG EDQUOT đợt này.** 19 thư mục `~/workspace/tmp-round*-p3-profiles` (du tổng ~7,4G). quota-test308 **17:54:40Z OK**, kiểm lại ngay trước smoke **18:01:45Z OK** (cùng giây đặt marker smoke — ghi trước khi chạy smoke, mtime biên trong scan S1).
- **Kit:** copy 28 script `round307-p3` → `round308-p3`, đổi token 307→308 rồi sửa tay: (1) `flush-pool308.py` tuple thêm 307, 308; (2) `r2p308.py` thêm glob `round307-p3`; (3) `final308.py` base N11b n=146 qua đợt 307 (0 điểm mới 307; median 2,470, mean 3,181, ĐẠT 133/146 — giữ nguyên); (4) gate/has_w1 20/10 đường (round308-t4); (5) `decode-scan308.py` cửa 308 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 17:54:40Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse308/audio-probe-308.mjs` (W1 guard 10 đường, W1_BASES gồm `round308-t4`), `apps/web/src/lib/reverseAudio308P3.test.ts`.
- **Build:** exit=0 17:56:18Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–307). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio308P3` 9/9), 17:57:39–18:00:03Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 18:00:08Z.
- **Smoke exit=0 (attempt 1):** marker 18:01:45Z, JSON done 18:05:09Z, exit 18:06:07Z. First decode **8.093 ms** (flush 7.421, path partial, framesFed 1387) dưới loadPreClick 5,26; records 2.415.
  **S1 = [18:01:45Z, 18:05:09Z] — THEO MARKER.**
- **Driver:** bắt đầu 18:07:20Z (`setsid nohup`, boot bc0490d0), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 18:13:20Z; a OK att1 18:32:16Z; b OK att1 18:46:30Z; c OK att1 18:57:08Z; d OK att1 19:06:35Z, **GO 19:06:36Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [18:05:09Z, 18:07:20Z] (2m11s). D1 = [18:07:20Z, 19:06:36Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **12/17 = 70,6% → SAMPLER308-ON 18:32:29Z** (log T9 `round308-t9/early-rate308.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=54/56/53). P3 không chạy watcher riêng.
- **Phân tích:** 19:07:43–19:33:32Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 19:33:59–19:34:58Z, 375.733 file, epoch từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 307 | Đợt 308 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 7, b 4, c 7, d 6, smoke 6); 0 chuỗi ≥3; playFalse Δ=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 8, b 8, c 6, d 7, smoke 9); chuỗi ≥3: smoke 1 (idx 457–463), driver 0; playFalse Δ ph1 long 2 + smoke 1, a ph2 4** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 29,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,6%; 1 watcher T9; bao b/c/d) | ON 41 → **42 đề xuất** |
| Drift S2 (clusters/raw/kept) | 74/631/497 | **124/1.068/862 — xấu cả 3 (clusters +50, raw +437, kept +365)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 146 GIỮ (0 điểm mới) | **n 146 GIỮ** (0 điểm mới — loadPreClick a 2,50/b 2,89/c 3,85/d 2,14 đều ≥1,2) | — |
| J live ph1 | 34 rebuild, 0 trượt | **31 rebuild, 0 trượt** (biên hẹp nhất long 5,741 s) | — |
| J15 | 1.720, phân-biệt-thật 46 | **J15>15 s: 1.746, phân-biệt-thật 54**; J12 1.942/315 | — |
| Clamp (i) | (i)=0 (7 clamp toàn MEP, 0 KHAC; replay ph≤270,6 = 18) | **(i)=1 đề xuất** (4 clamp: 3 MEP-TREN-300 + **1 KHAC c ph1**; replay ph≤270,6 = 13) | 1 → **0 đề xuất** |
| Re-decode [270,300] | 3/5 nhanh hơn | **2/5 nhanh hơn** (a −2.928, c −1.576; long +204, b +7.357, d +880 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 96 | **96 GIỮ** (0 mới đợt 308) | — |
| Flush ≥6 s ph1 / mọi pha | 19/39 / 27/55 | **25/36 / 37/57** | — |
| DECODE | ứng viên P1 G1 + daemon-append caveat, GIỮ 304 (parent) | **ứng viên T2 birth trong S1 + T56 2 file birth trong G1 + T9 3 file birth trong D1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **1 file** (T2 LIMITS birth trong S1, §13) | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 17:54:40Z + recheck 18:01:45Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **sau FREEZE, trước hạn cứng** (GO 19:06:36Z, scan 19:34:58Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi tám liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, smoke có chuỗi ≥3, playFalse Δ≠0

- **RMS=0 sau tiếng đầu: long 12, a 8, b 8, c 6, d 7, smoke 9** (extract + final + analyze khớp; tổng driver 41 mẫu, 307: 31). First-sound idx: long 157, a 255, b 216, c 228, d 195, smoke 386. (B) chuỗi ≥3: **smoke 1 chuỗi idx 457–463 (7 mẫu liên tiếp, ph 296,833 đóng băng, c.rb=0)**; driver 0 chuỗi (cặp đôi ở long 1106–1107, a 853–854 + 1937–1938, b 1192–1193 + 1529–1530, d 782–783). `playFalse` Δ ph1: **long 2, smoke 1**, a/b/c/d 0; ph2: a 4, còn lại 0. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 3.992, a 6.114, b 6.736, c 4.883, d 6.392 ms (smoke 8.093); rebuild max ph1: long 16.314, a 15.242, b 16.514, c 15.716, d 16.690 ms. loadPreClick long 3,02, a 2,50, b 2,89, c 3,85, d 2,14, smoke 5,26. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 còn ở mọi pass và smoke có chuỗi 7 mẫu nên (A) không đạt theo thước hiện hành.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 41 → 42 đề xuất

Early-rate 12/17 = 70,6%, cờ 18:32:29Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 18:32:16Z); conc b/c/d n=54/56/53, decode có sampler n=31. Tương quan flush~chromeCpu **r=−0,244 (n=31)** (307: +0,060 n=33); flush~busy −0,077, flush~steal +0,328, flush~iowait −0,044, flush~dstate +0,126, flush~disk-await −0,226 (n=31).

## §10.3 N11b — n 146 GIỮ (0 điểm mới)

a KHÔNG (2,50; 6.114), b KHÔNG (2,89; 6.736), c KHÔNG (3,85; 4.883), d KHÔNG (2,14; 6.392); long không eligible (3,02; 3.992). **n=146, median 2,470, mean 3,181, ĐẠT 133/146** (giống hệt 307).

## §10.4 J live / J15

J live ph1 **31 rebuild, 0 trượt** — biên hẹp nhất: long 5,741 s, a 6,441 s, d 6,812 s, c 6,867 s, b 7,187 s. Max decode ph1: long 16.314, a 15.242, b 16.514, c 15.716, d 16.690 ms. **J15>15 s: 1.746 (từ 1.720), phân-biệt-thật 54; J12>12 s: 1.942, phân-biệt-thật 315.** Vọt >2×: 417 cặp (6 mới đợt 308: a#1, b#2/#3, d#2, long#1/#5).

## §10.5 Drift S2 — 124/1.068/862 (307: 74/631/497) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 397 (375+22), a 168 (160+8), b 121 (116+5), c 134 (123+11), d 248 (240+8). Kept (overBar S2): long 293, a 154, b 118, c 107, d 190. Clusters: long 40, a 21, b 16, c 18, d 29. Raw−kept = 206 mẫu bị lọc lag/stale khỏi over-bar (307: 134). Drift med/max ph1: long 0,234/1,503, a 0,242/1,810, b 0,256/0,683, c 0,256/0,894, d 0,279/1,112. Clusters +50, raw +437, kept +365 — xấu cả ba, chuỗi cải thiện 1 → 0 là đề xuất, parent phán (tải cao suốt driver, loadPreClick 2,14–3,85, không đo lại chọn lọc).

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **25/36**, mọi pha **37/57**. Pool: 475 file (+5); cold n=457 med 2.235 mean 3.234; rebuild n=2.993 med 5.788 mean 5.738; re-decode n=451 med 1.762 mean 2.508; Pearson flush~load1 +0,167, flush~cpu +0,107 (n=5.047). Demux >900: **0 mới, pool GIỮ 96**. Clamp **(i)=1 đề xuất** (4 clamp: long 1 MEP, a 2 MEP, b 0, c 1 **KHAC** ph1 idx 228 ph=298,433, d 0, smoke 0; replay ph≤270,6 = 13; chuỗi 0-(i) 1 → 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **2/5 nhanh hơn** (a −2.928, c −1.576, long +204, b +7.357, d +880 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.680, a 3.344, b 3.557, c 3.365, d 3.293, smoke 2.415. ph1: long 3.493, a 2.111, b 2.256, c 2.152, d 2.140, smoke 1.124. playOk ph1 Δ driver 899 (long 263, a 162, b 159, c 154, d 161), smoke 57.

## §11. Đối chiếu / nợ cũ

- (q)-307 giao P3-308 "(A) chuỗi 0/clamp (i)=0/drift tốt/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi tám, chuỗi GIỮ 0 (§10.1, smoke chuỗi ≥3, playFalse Δ ph1 long 2/smoke 1); clamp (i)=1 đề xuất (1 KHAC c), chuỗi 0-(i) 1 → 0 đề xuất (§10.6); drift 124/1.068/862 xấu cả 3, chuỗi cải thiện 1 → 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T2 (S1) + T56 (G1) + T9 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo bc0490d0 mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot trước smoke:** 796822de → bc0490d0 lúc 17:43:11Z, trước mọi đo của lane; không reboot giữa driver, không resume.

## §12. Smoke

Marker 18:01:45Z, JSON 18:05:09Z, exit 18:06:07Z (attempt 1). First decode 8.093 ms (flush 7.421/8.093, path partial) dưới loadPreClick 5,26. Records 2.415, ph1 1.124, first-sound idx 386, (A) smoke 9 RMS=0 sau tiếng đầu gồm chuỗi 457–463.

## §13. DECODE — ứng viên T2 (S1) + T56 (G1) + T9 (D1); đề xuất GIỮ 304

- **Cửa:** S1 [18:01:45Z, 18:05:09Z] theo marker, G1 [18:05:09Z, 18:07:20Z] 2m11s, D1 [18:07:20Z, 19:06:36Z], GO 19:06:36Z. Không D2. Scan 19:33:59Z, 375.733 file; stderr trống.
- **S1: 4 file** = 3 P3 (smoke log birth 18:01:45Z, smoke JSON, quota-test mtime biên 18:01:45Z — ghi trước smoke cùng giây đặt marker) + **1 T2 birth 18:02:06Z trong S1**: `repo-1/docs/PHASE9_ROUND308_T2_LIMITS.md` (mtime 19:07:48Z; parent/T2 đối chiếu). **G1: 7 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **2 T56 birth 18:06:59Z trong G1**: `round308-t56/POSTBOOT_FINAL-796822de-T56-308.txt` + `round308-t56/POSTBOOT_FINAL-9d3ee1eb-T56-308.txt` (khe smoke→driver, trước marker driver 18:07:20Z; parent/T56 đối chiếu). **D1: 19 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER308-ON, conc b/c/d) + **3 T9 birth trong D1**: `round308-t9/marker-watch.log` birth 18:09:27Z + `round308-t9/early-rate308.log` birth 18:09:27Z mtime 18:32:29Z + `round308-t9/lan-guard.log` birth 18:09:30Z (daemon relaunch sau reboot 17:43:11Z, process mở trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **1 file (T2 LIMITS, S1)**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** 796822de (uptime -s 15:41:19Z) đầu đợt → reboot 17:43:11Z → bc0490d0 (btime 1797356591) smoke/driver/phân tích/scan; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot bc0490d0.
- **Quota:** không EDQUOT; 19 thư mục profile P3 ~7,4G; quota-test OK 17:54:40Z + recheck trước smoke 18:01:45Z. Không prune đợt này.
- **Incidents:** reboot 17:43:11Z trước smoke (không giết đo nào của lane); tải cao suốt đợt (loadPreClick 2,14–5,26) làm decode/flush/drift xấu đi; nộp sau FREEZE.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có.** Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round308-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND308_P3_LIMITS.md`, `benchmarks/reverse308/audio-probe-308.mjs`, `apps/web/src/lib/reverseAudio308P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round308-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND308_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
