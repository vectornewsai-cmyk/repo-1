# PHASE9_ROUND309_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 309.**
Đợt mở sched 20:35:51Z 15/12/2026 (FREEZE 22:35Z, hạn cứng 23:35Z). GO 21:56:16Z, phân tích xong 22:14:11Z, scan 22:18:40Z.
Boot: đầu đợt kiểm 20:42Z `4c389910-0d7c-46a3-9169-79290fef5c4e` (uptime -s 20:34:59Z — reboot ngay trước sched; aggregate 308 §14.2(b) ghi boot sau T10 là fb8d0a5b uptime -s 19:55:15Z, nên có ít nhất một reboot nữa trước 20:34:59Z, parent/T01 phán số thứ tự) → smoke/driver trên 4c389910 (btime 1797366899 trong JSON) → **reboot sau GO**: boot hiện tại `045ef44a-4982-4e85-897f-82c21b6484ce` (uptime -s 21:57:00Z, kiểm 21:59Z + 22:20Z); phân tích/scan trên 045ef44a.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round309-p3/`.
Neo: aggregate 308 §14.2(a)(q) + §9; P3-308 LIMITS. DECODE neo **304** (parent §14.2-308 GIỮ 304), (A) chuỗi **0** (không đạt 28 lần), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 308 = 124/1.068/862 (xấu cả 3, chuỗi cải thiện 0), sampler BẬT 42.
Tất cả giờ UTC. F tự báo dạng `F-309-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate309.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round309-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-309-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Không ghi tự khai nào khác trong cửa.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-308): KHÔNG EDQUOT đợt này.** 21 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test309 **20:45:57Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **20:50:48Z OK** (trước marker smoke 20:50:50Z).
- **Kit:** copy 28 script `round308-p3` → `round309-p3`, đổi token 308→309 rồi sửa tay: (1) `flush-pool309.py` tuple thêm 308, 309; (2) `r2p309.py` thêm glob `round308-p3` (giữ cả 309); (3) `final309.py` base N11b n=146 qua đợt 308 (0 điểm mới 307+308; median 2,470, mean 3,181, ĐẠT 133/146 — giữ nguyên; khôi phục giá trị 5.308 bị sed đổi thành 5.309); (4) gate/has_w1 20/10 đường (round309-t4); (5) `decode-scan309.py` cửa 309 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 20:46:00Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse309/audio-probe-309.mjs` (W1 guard 10 đường, W1_BASES gồm `round309-t4`), `apps/web/src/lib/reverseAudio309P3.test.ts`.
- **Build:** exit=0 20:47:10Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–308). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio309P3` 9/9), 20:47:26–20:49:50Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 20:50:39Z.
- **Smoke exit=0 (attempt 1):** marker 20:50:50Z, JSON done 20:53:35Z, exit 20:54:22Z. First decode **2.214 ms** (flush 2.003, path partial, framesFed 1387) dưới loadPreClick 5,16; records 2.197.
  **S1 = [20:50:50Z, 20:53:35Z] — THEO MARKER.**
- **Driver:** bắt đầu 20:55:50Z (`setsid nohup`, boot 4c389910), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 21:01:07Z; a OK att1 21:23:16Z; b OK att1 21:33:01Z; c OK att1 21:45:35Z; d OK att1 21:56:16Z, **GO 21:56:16Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [20:53:35Z, 20:55:50Z] (2m15s). D1 = [20:55:50Z, 21:56:16Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **6/18 = 33,3% → SAMPLER309-ON 21:23:23Z** (log T9 `round309-t9/early-rate309.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=48/70/50). P3 không chạy watcher riêng.
- **Phân tích:** 21:59:54–22:14:11Z (boot 045ef44a sau reboot sau GO), jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 22:18:40–22:19:20Z, 378.015 file, epoch từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 308 | Đợt 309 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 8, b 8, c 6, d 7, smoke 9); chuỗi ≥3: smoke 1; playFalse Δ ph1 long 2 + smoke 1 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 8, b 6, c 96, d 7, smoke 2); chuỗi ≥3: c 1 (idx 2181–2269, 89 mẫu); playFalse Δ=0 mọi pha** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,6%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 33,3%; 1 watcher T9; bao b/c/d) | ON 42 → **43 đề xuất** |
| Drift S2 (clusters/raw/kept) | 124/1.068/862 | **79/681/607 — tốt cả 3 (clusters −45, raw −387, kept −255)** | cải thiện 0 → **1 đề xuất** |
| N11b | n 146 GIỮ (0 điểm mới) | **n 146 GIỮ** (0 điểm mới — loadPreClick a 1,89/b 1,39/c 1,74/d 1,96 đều ≥1,2) | — |
| J live ph1 | 31 rebuild, 0 trượt | **35 rebuild, 1 trượt (c #6 decode 95.657 ms, biên −80,657 s)** | — |
| J15 | 1.746, phân-biệt-thật 54 | **J15>15 s: 1.771, phân-biệt-thật 54**; J12 1.968/319 | — |
| Clamp (i) | (i)=1 (1 KHAC c ph1; replay ph≤270,6 = 13) | **(i)=1 đề xuất** (10 clamp: 9 MEP-TREN-300 + **1 KHAC long ph1**; replay ph≤270,6 = 24) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 2/5 nhanh hơn | **4/5 nhanh hơn** (long −366, a −1.229, b −1.297, d −15; c +8.910 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 96 | **97** (1 mới đợt 309: c rebuild #6 demux 92.264 ms) | — |
| Flush ≥6 s ph1 / mọi pha | 25/36 / 37/57 | **19/40 / 25/58** | — |
| DECODE | ứng viên T2 (S1) + T56 (G1) + T9 (D1), GIỮ 304 (parent) | **ứng viên P1 birth trong S1 + T4 birth trong G1 + T9 mtime trong D1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 1 file (T2 LIMITS, S1) | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 20:45:57Z + recheck 20:50:48Z, không EDQUOT, không prune** | — |
| Nộp | sau FREEZE, trước hạn cứng | **trước FREEZE** (GO 21:56:16Z, scan 22:19:20Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi chín liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, c có chuỗi 89 mẫu, playFalse Δ=0

- **RMS=0 sau tiếng đầu: long 9, a 8, b 6, c 96, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 126 mẫu, 308: 41 — riêng c chiếm 96). First-sound idx: long 361, a 128, b 193, c 106, d 106, smoke 150. (B) chuỗi ≥3: **c 1 chuỗi idx 2181–2269 (89 mẫu liên tiếp, ph 230,433 đóng băng, c.rb=6, t 209.977→211.014 ms trong bản ghi — đi kèm rebuild c #6 decode 95.657 ms, demux 92.264 ms, J live trượt −80,657 s)**; các pass còn lại 0 chuỗi (cặp đôi ở long 378–379, a 731–732, b 1290–1291, d 1133–1134). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 9.099, a 2.792, b 2.734, c 2.332, d 2.210 ms (smoke 2.214); rebuild max ph1: long 12.259, a 12.093, b 12.378, c 95.657, d 12.021 ms. loadPreClick long 8,11, a 1,89, b 1,39, c 1,74, d 1,96, smoke 5,16. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 còn ở mọi pass và c có chuỗi 89 mẫu nên (A) không đạt theo thước hiện hành; nguyên nhân chuỗi c gắn với stall demux 92 s (load1 14,16 lúc rebuild #6), parent phán có tính cơ học hay không — lane không tự loại.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 42 → 43 đề xuất

Early-rate 6/18 = 33,3%, cờ 21:23:23Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 21:23:16Z); conc b/c/d n=48/70/50, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,288 (n=33)** (308: −0,244 n=31); flush~busy −0,015, flush~steal +0,217, flush~iowait −0,098, flush~dstate −0,064, flush~disk-await +0,111 (n=33).

## §10.3 N11b — n 146 GIỮ (0 điểm mới)

a KHÔNG (1,89; 2.792), b KHÔNG (1,39; 2.734), c KHÔNG (1,74; 2.332), d KHÔNG (1,96; 2.210); long không eligible (8,11; 9.099). **n=146, median 2,470, mean 3,181, ĐẠT 133/146** (giống hệt 308).

## §10.4 J live / J15

J live ph1 **35 rebuild, 1 trượt** — c #6 decode 95.657 ms preload 15 s, biên −80,657 s; biên hẹp nhất còn lại: long 5,634 s, d 8,266 s, b 8,420 s, a 8,606 s. Max decode ph1: long 12.259, a 12.093, b 12.378, c 95.657, d 12.021 ms. **J15>15 s: 1.771 (từ 1.746), phân-biệt-thật 54; J12>12 s: 1.968, phân-biệt-thật 319.** Vọt >2×: 427 cặp (10 mới đợt 309: a#1/#6, b#1/#6, c#1/#6, d#1, long#3/#7/#9; c#6 vọt 42,5×).

## §10.5 Drift S2 — 79/681/607 (308: 124/1.068/862) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 214 (206+8), a 102 (102+0), b 85 (84+1), c 163 (158+5), d 117 (112+5). Kept (overBar S2): long 200, a 65, b 84, c 154, d 104. Clusters: long 25, a 11, b 9, c 21, d 13. Raw−kept = 74 mẫu bị lọc lag/stale khỏi over-bar (308: 206). Drift med/max ph1: long 0,164/1,210, a 0,164/0,595, b 0,166/0,721, c 0,175/1,895, d 0,176/1,018. Clusters −45, raw −387, kept −255 — tốt cả ba, chuỗi cải thiện 0 → 1 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **19/40**, mọi pha **25/58**. Pool: 480 file (+5); cold n=462 med 2.234 mean 3.235; rebuild n=3.028 med 5.802 mean 5.746; re-decode n=456 med 1.758 mean 2.529; Pearson flush~load1 +0,157, flush~cpu +0,106 (n=5.105). Demux >900: **1 mới (c rebuild #6 demux 92.264 ms), pool 96 → 97**. Clamp **(i)=1 đề xuất** (10 clamp: long 1 **KHAC** ph1 idx 668 ph=280,433, a 1 MEP, b 5 MEP, c 1 MEP, d 0, smoke 2 MEP; replay ph≤270,6 = 24; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **4/5 nhanh hơn** (long −366, a −1.229, b −1.297, d −15, c +8.910 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 5.036, a 3.392, b 3.301, c 3.795, d 3.532, smoke 2.197. ph1: long 3.820, a 2.255, b 2.188, c 2.565, d 2.366, smoke 1.067. playOk ph1 Δ driver 979 (long 274, a 173, b 174, c 177, d 181), smoke 82.

## §11. Đối chiếu / nợ cũ

- (q)-308 giao P3-309 "(A) chuỗi 0/clamp (i)=1/drift xấu/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi chín, chuỗi GIỮ 0 (§10.1, c chuỗi 89 mẫu, playFalse Δ=0); clamp (i)=1 đề xuất (1 KHAC long), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 79/681/607 tốt cả 3, chuỗi cải thiện 0 → 1 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên P1 (S1) + T4 (G1) + T9 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo 4c389910 mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot quanh đợt:** boot đo 4c389910 uptime -s 20:34:59Z (trước sched 20:35:51Z; aggregate 308 ghi fb8d0a5b 19:55:15Z sau T10 — có reboot trung gian chưa phán); reboot tiếp sau GO 21:56:16Z → 045ef44a uptime -s 21:57:00Z, trước phân tích; không reboot giữa driver, không resume.

## §12. Smoke

Marker 20:50:50Z, JSON 20:53:35Z, exit 20:54:22Z (attempt 1). First decode 2.214 ms (flush 2.003/2.214, path partial) dưới loadPreClick 5,16. Records 2.197, ph1 1.067, first-sound idx 150, (A) smoke 2 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên P1 (S1) + T4 (G1) + T9 (D1); đề xuất GIỮ 304

- **Cửa:** S1 [20:50:50Z, 20:53:35Z] theo marker, G1 [20:53:35Z, 20:55:50Z] 2m15s, D1 [20:55:50Z, 21:56:16Z], GO 21:56:16Z. Không D2. Scan 22:18:40Z, 378.015 file; stderr trống.
- **S1: 3 file** = 2 P3 (smoke log birth 20:50:50Z, smoke JSON) + **1 P1 birth 20:52:35Z trong S1**: `round309-p1/proto309b.mjs` (birth=mtime 20:52:35Z; parent/P1 đối chiếu). **G1: 6 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **1 T4 birth 20:54:26Z trong G1**: `round309-t4/postboot-t4-309-gate0wait-i1-13.log` (mtime 20:55:06Z; khe smoke→driver, trước marker driver 20:55:50Z; parent/T4 đối chiếu). **D1: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER309-ON, conc b/c/d) + **1 T9 mtime trong D1**: `round309-t9/early-rate309.log` birth 20:46:37Z mtime 21:23:23Z (daemon watcher T9 ghi cờ sampler trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** 4c389910 (uptime -s 20:34:59Z) smoke/driver → reboot sau GO → 045ef44a (uptime -s 21:57:00Z) phân tích/scan; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot 4c389910.
- **Quota:** không EDQUOT; 21 thư mục profile P3; quota-test OK 20:45:57Z + recheck trước smoke 20:50:48Z. Không prune đợt này.
- **Incidents:** reboot ngay trước sched và reboot sau GO (không giết đo nào của lane); stall demux 92.264 ms ở rebuild c #6 dưới load1 14,16 làm (A) c chuỗi 89 mẫu + J live trượt 1 + demux pool +1; tải cao đầu đợt (loadPreClick long 8,11, smoke 5,16) nhưng a/b/c/d trip ở load thấp rồi load vọt trong pass.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có.** Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round309-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND309_P3_LIMITS.md`, `benchmarks/reverse309/audio-probe-309.mjs`, `apps/web/src/lib/reverseAudio309P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round309-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND309_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
