# PHASE9_ROUND310_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 310.**
Đợt mở sched 02:35:51Z 16/12/2026 (FREEZE 04:35Z, hạn cứng 05:35Z). GO 03:37:31Z, phân tích xong 03:56:39Z, scan 03:56:52–03:57:02Z.
Boot: `11f004e3-7921-444b-8888-b805e0310888` (uptime -s 01:53:24Z) suốt smoke/driver/phân tích/scan, kiểm lại 03:57:59Z vẫn boot này; btime 1797386004 trong cả 6 JSON probe. Không reboot trong đợt (theo kiểm của lane; parent/T01 phán số thứ tự).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round310-p3/`.
Neo: aggregate 309 §14.2(k)(n)(q) + §9; P3-309 LIMITS. DECODE neo **304** (parent §14.2-309 GIỮ 304), (A) chuỗi **0** (không đạt 29 lần, c chuỗi 89 mẫu), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 309 = 79/681/607 (tốt cả 3, chuỗi cải thiện 1), sampler BẬT 43.
Tất cả giờ UTC. F tự báo dạng `F-310-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate310.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round310-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-310-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Không ghi tự khai nào khác trong cửa (quota recheck §0 ghi ngay trước marker smoke, cùng giây 02:41:41Z — xem §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-309): KHÔNG EDQUOT đợt này.** 21 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test310 **02:37:36Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **02:41:41Z OK** (gate CLEAR ngay trước; marker smoke cũng đặt 02:41:41Z).
- **Kit:** copy 28 script `round309-p3` → `round310-p3`, đổi token 309→310 rồi sửa tay: (1) `flush-pool310.py` tuple thêm 309, 310; (2) `r2p310.py` thêm glob `round309-p3` (giữ cả 310); (3) `final310.py` base N11b n=146 qua đợt 309 (0 điểm mới 307+308+309; median 2,470, mean 3,181, ĐẠT 133/146 — giữ nguyên); (4) gate/has_w1 20/10 đường (round310-t4); (5) `decode-scan310.py` cửa 310 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 02:37:36Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse310/audio-probe-310.mjs` (W1 guard 10 đường, W1_BASES gồm `round310-t4`), `apps/web/src/lib/reverseAudio310P3.test.ts`.
- **Build:** exit=0 02:38:50Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–309). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio310P3` 9/9), 02:38:52–02:41:21Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 02:41:38Z.
- **Smoke exit=0 (attempt 1):** marker 02:41:41Z, JSON done 02:44:29Z, exit 02:45:29Z. First decode **3.497 ms** (flush 3.086, path partial, framesFed 1387) dưới loadPreClick 4,96; records 2.464.
  **S1 = [02:41:41Z, 02:44:29Z] — THEO MARKER.**
- **Driver:** bắt đầu 02:46:06Z (`setsid nohup`, boot 11f004e3), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 02:51:21Z; a OK att1 03:04:35Z; b OK att1 03:15:29Z; c OK att1 03:27:25Z; d OK att1 03:37:31Z, **GO 03:37:31Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [02:44:29Z, 02:46:06Z] (1m37s). D1 = [02:46:06Z, 03:37:31Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **13/20 = 65,0% → SAMPLER310-ON 03:04:45Z** (log T9 `round310-t9/early-rate310.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=50/53/49). P3 không chạy watcher riêng.
- **Phân tích:** 03:38:44–03:56:39Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 03:56:52–03:57:02Z, 380.983 file, epoch từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 309 | Đợt 310 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 8, b 6, c 96, d 7, smoke 2); chuỗi ≥3: c 1 (89 mẫu); playFalse Δ=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6.166, b 6, c 5, d 5, smoke 3); chuỗi ≥3: a 1 (idx 3448–9605, 6.158 mẫu); playFalse Δ=0 mọi pha** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 33,3%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 65,0%; 1 watcher T9; bao b/c/d) | ON 43 → **44 đề xuất** |
| Drift S2 (clusters/raw/kept) | 79/681/607 | **77/648/505 — tốt cả 3 (clusters −2, raw −33, kept −102)** | cải thiện 1 → **2 đề xuất** |
| N11b | n 146 GIỮ (0 điểm mới) | **n 147 (+1 điểm b 2,804, loadPreClick 1,18)** | — |
| J live ph1 | 35 rebuild, 1 trượt (c #6) | **36 rebuild, 0 trượt** | — |
| J15 | 1.771, phân-biệt-thật 54 | **J15>15 s: 1.799, phân-biệt-thật 54**; J12 1.996/325 | — |
| Clamp (i) | (i)=1 (1 KHAC long ph1; replay ph≤270,6 = 24) | **(i)=2 đề xuất** (8 clamp: 6 MEP-TREN-300 + **2 KHAC: d ph1 + long ph2**; replay ph≤270,6 = 26) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **2/5 nhanh hơn** (a −7.144, b −902; long +524, c +365, d +6.543 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 310) | — |
| Flush ≥6 s ph1 / mọi pha | 19/40 / 25/58 | **26/41 / 40/58** | — |
| DECODE | ứng viên P1 (S1) + T4 (G1) + T9 (D1), GIỮ 304 (parent) | **ứng viên T9 mtime trong D1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 02:37:36Z + recheck 02:41:41Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 03:37:31Z, scan 03:57:02Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, a có chuỗi 6.158 mẫu, playFalse Δ=0

- **RMS=0 sau tiếng đầu: long 12, a 6.166, b 6, c 5, d 5, smoke 3** (extract + final + analyze khớp; tổng driver 6.194 mẫu, 309: 126 — riêng a chiếm 6.166). First-sound idx: long 138, a 145, b 155, c 152, d 168, smoke 188. (B) chuỗi ≥3: **a 1 chuỗi idx 3448–9605 (6.158 mẫu liên tiếp, ph 240,167 đóng băng, tick 2870 đóng băng, a.rb=6, t 138.157→200.359 ms trong bản ghi, ctxT 102,931→164,882 — tick/rAF đứng yên ~62 s trong khi recorder vẫn lấy mẫu; playOk a ph1 chỉ Δ=154)**; các pass còn lại 0 chuỗi (cặp đôi ở long 682–683, a 638–639 ngoài chuỗi chính). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 2.102, a 15.313, b 2.804, c 2.699, d 2.960 ms (smoke 3.497); rebuild max ph1: long 12.726, a 12.854, b 12.666, c 8.427, d 9.368 ms. loadPreClick long 8,12, a 5,73, b 1,18, c 1,76, d 2,28, smoke 4,96. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 còn ở mọi pass và a có chuỗi 6.158 mẫu nên (A) không đạt theo thước hiện hành; nguyên nhân chuỗi a gắn với tick đóng băng (không phải demux — demux>900 đợt này 0), parent phán có tính cơ học hay không — lane không tự loại.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 43 → 44 đề xuất

Early-rate 13/20 = 65,0% (a 4/7, long 9/13), cờ 03:04:45Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 03:04:35Z); conc b/c/d n=50/53/49, decode có sampler n=31. Tương quan flush~chromeCpu **r=+0,151 (n=31)** (309: +0,288 n=33); flush~busy −0,353, flush~steal −0,097, flush~iowait −0,317, flush~dstate −0,370, flush~disk-await −0,207 (n=31).

## §10.3 N11b — n 146 → 147 (+1 điểm b)

a KHÔNG (5,73; 15.313), **b TÍNH (1,18; 2.804)**, c KHÔNG (1,76; 2.699), d KHÔNG (2,28; 2.960); long không eligible (8,12; 2.102). **n=147, median 2,473, mean 3,178, ĐẠT 134/147.**

## §10.4 J live / J15

J live ph1 **36 rebuild, 0 trượt**; biên hẹp nhất: a 6,020 s, c 7,903 s, d 7,937 s, long 8,297 s, b 8,622 s. Max decode ph1 (gồm first): long 12.726, a 15.313, b 12.666, c 8.427, d 9.368 ms. **J15>15 s: 1.799 (từ 1.771), phân-biệt-thật 54; J12>12 s: 1.996, phân-biệt-thật 325.** Vọt >2×: 434 cặp (7 mới đợt 310: a#3, b#1, c#1/#4, d#3, long#1/#6).

## §10.5 Drift S2 — 77/648/505 (309: 79/681/607) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 179 (169+10), a 128 (124+4), b 87 (82+5), c 134 (131+3), d 120 (114+6). Kept (overBar S2): long 129, a 85, b 76, c 107, d 108. Clusters: long 24, a 13, b 14, c 13, d 13. Raw−kept = 143 mẫu bị lọc lag/stale khỏi over-bar (309: 74). Drift med/max ph1: long 0,167/0,974, a 0,141/0,604, b 0,185/0,744, c 0,207/0,859, d 0,181/1,626. Clusters −2, raw −33, kept −102 — tốt cả ba, chuỗi cải thiện 1 → 2 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **26/41**, mọi pha **40/58**. Pool: 485 file (+5); cold n=467 med 2.235 mean 3.250; rebuild n=3.064 med 5.822 mean 5.760; re-decode n=461 med 1.779 mean 2.552; Pearson flush~load1 +0,162, flush~cpu +0,101 (n=5.163). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=2 đề xuất** (8 clamp: b 2 MEP ph2, c 4 MEP ph1, d 1 **KHAC** ph1 idx 168 ph=299,033, long 1 **KHAC** ph2 idx 3752 ph=299,133, a 0, smoke 0; replay ph≤270,6 = 26; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **2/5 nhanh hơn** (a −7.144, b −902, long +524, c +365, d +6.543 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.693, a 10.985, b 3.330, c 3.430, d 3.993, smoke 2.464. ph1: long 3.517, a 9.829, b 2.234, c 2.239, d 2.908, smoke 1.276. playOk ph1 Δ driver 945 (long 290, a 154, b 173, c 173, d 155), smoke 83.

## §11. Đối chiếu / nợ cũ

- (q)-309 giao P3-310 "(A) chuỗi 0/clamp (i)=1/drift tốt/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần ba mươi, chuỗi GIỮ 0 (§10.1, a chuỗi 6.158 mẫu, playFalse Δ=0); clamp (i)=2 đề xuất (2 KHAC d+long), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 77/648/505 tốt cả 3, chuỗi cải thiện 1 → 2 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo 11f004e3 mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot quanh đợt:** không reboot theo kiểm của lane — boot 11f004e3 uptime -s 01:53:24Z từ trước sched tới scan; không resume.

## §12. Smoke

Marker 02:41:41Z, JSON 02:44:29Z, exit 02:45:29Z (attempt 1). First decode 3.497 ms (flush 3.086/3.497, path partial) dưới loadPreClick 4,96. Records 2.464, ph1 1.276, first-sound idx 188, (A) smoke 3 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9 (D1); đề xuất GIỮ 304

- **Cửa:** S1 [02:41:41Z, 02:44:29Z] theo marker, G1 [02:44:29Z, 02:46:06Z] 1m37s, D1 [02:46:06Z, 03:37:31Z], GO 03:37:31Z. Không D2. Scan 03:56:52Z, 380.983 file; stderr trống.
- **S1: 3 file, toàn P3** (smoke log birth 02:41:41Z, smoke JSON, quota-test310.txt mtime 02:41:41Z — recheck quota của chính lane ghi ngay trước marker, gate CLEAR trước ghi, cùng giây với marker; tự khai). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER310-ON, conc b/c/d) + **1 T9 mtime trong D1**: `round310-t9/early-rate310.log` birth 02:37:59Z mtime 03:04:45Z (daemon watcher T9 ghi cờ sampler trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** 11f004e3 (uptime -s 01:53:24Z) suốt đợt; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot này.
- **Quota:** không EDQUOT; 21 thư mục profile P3; quota-test OK 02:37:36Z + recheck trước smoke 02:41:41Z. Không prune đợt này.
- **Incidents:** tick/rAF đóng băng ~62 s ở pass a (chuỗi RMS=0 6.158 mẫu, records a 10.985 bất thường); tải cao đầu đợt (loadPreClick long 8,12, a 5,73, smoke 4,96) nhưng b trip ở load 1,18 cho điểm N11b mới; flush-pool phân tích chậm (03:49:02–03:56:02Z) do tải, vẫn trước FREEZE.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round310-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND310_P3_LIMITS.md`, `benchmarks/reverse310/audio-probe-310.mjs`, `apps/web/src/lib/reverseAudio310P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round310-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND310_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
