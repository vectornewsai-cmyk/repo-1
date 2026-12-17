# PHASE9_ROUND316_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 316.**
Đợt mở sched 20:35:51Z 16/12/2026 (FREEZE 22:35Z, hạn cứng 23:35Z). GO 21:35:39Z, phân tích xong 21:52:06Z, scan 21:53:21–21:54:40Z.
Boot đo: smoke/long/a/b trên `740a2fac-081b-453c-b4db-f4429f5b23aa` (uptime -s 20:34:29Z, btime 1797453269 trong JSON); **reboot giữa pass c** (boot mới 21:22:40Z `8374009b-73c9-40d2-94d0-f78325967aee`, btime 1797456160), c/d đo lại trên boot mới qua resume.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round316-p3/`.
Neo: aggregate 315 §14.2(q) + P3-315 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 35 lần), clamp (i)=4 chuỗi 0-(i) **0**, drift S2 315 = 67/465/407 (lẫn, chuỗi cải thiện 0), sampler BẬT 49, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-316-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate316.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round316-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver/resume đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ) và lần resume sau reboot (marker stale của chính lane còn ở hidden_files + repo-1, /tmp đã sạch do reboot; kiểm W1 10 đường CLEAR `|| exit 1` trước khi sửa script resume + phóng resume 21:24:38Z — tự khai §13). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-316-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 20:55:53Z ngay trước smoke (gate CLEAR trước ghi, cùng giây với marker smoke 20:55:53Z — tự khai §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-315): KHÔNG EDQUOT đợt này.** 27 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test316 **20:51:01Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **20:55:53Z OK** (gate CLEAR ngay trước; marker smoke đặt cùng giây 20:55:53Z).
- **Kit:** copy script `round315-p3` → `round316-p3`, đổi token 315→316 rồi sửa tay: (1) `flush-pool316.py` tuple thêm 315, 316 (giữ …313, 314); (2) `r2p316.py` glob thêm `round315-p3` + `round316-p3` (giữ `round314-p3`); (3) `final316.py` base N11b n=154 qua đợt 315 (+2 điểm c 3,238, d 3,320; median 2,479, mean 3,216, ĐẠT 140/154); (4) gate/has_w1 20/10 đường (round316-t4); (5) `decode-scan316.py` cửa 316 (§13, epoch từ ISO bằng `datetime`); (6) `run-resume316.sh` sửa b/c/d → c/d sau reboot (§13). Kiểm diff ngược token: chỉ 3 file sửa tay khác bản 315. `node --check` + py_compile + bash -n OK 20:51:02Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse316/audio-probe-316.mjs` (W1 guard 10 đường, W1_BASES gồm `round316-t4`), `apps/web/src/lib/reverseAudio316P3.test.ts`.
- **Build:** exit=0 20:53:06Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 315). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio316P3` 9/9), xong 20:55:32Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 20:55:48Z.
- **Smoke att1 exit=0 (không cần att2):** marker 20:55:53Z, JSON done 20:57:56Z, exit 20:58:55Z. First decode **3.601 ms** (flush 3.106, path partial, framesFed 1387) dưới loadPreClick 2,75; records 2.061.
  **S1 = [20:55:53Z, 20:57:56Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 20:59:08Z (`setsid nohup`, boot 740a2fac), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 21:04:26Z; a OK att1 21:12:03Z; b OK att1 21:17:22Z; c att1 bị **reboot 21:22:40Z** giết giữa pha 2 (log c tới 21:22:30Z, không JSON); resume c/d 21:24:38Z (boot 8374009b, marker đặt lại cả 4 đường): c OK resume-att1 21:29:47Z; d OK resume-att1 21:35:39Z, **GO 21:35:39Z**, gỡ cả 4 marker. Không supersede/ghi đè JSON nào (c att1 không có JSON). Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [20:57:56Z, 20:59:08Z] (1m12s). D1 = [20:59:08Z, 21:22:40Z] (tới reboot). G2 = [21:22:40Z, 21:24:38Z]. D2 = [21:24:38Z, 21:35:39Z].**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **16/20 = 80,0% → SAMPLER316-ON 21:12:14Z** (log T9 `round316-t9/early-rate316.log`, đối chiếu trực tiếp; long 10/13, a 6/7); sampler bao b/c/d (conc n=49/50/49 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 21:39:59–21:52:06Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước.
- **DECODE scan:** 21:53:21–21:54:40Z, 396.453 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 315 | Đợt 316 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 8, b 9, c 6, d 6, smoke 2); chuỗi ≥3: 0; playFalse Δ=0 mọi pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 5, c 7, d 9, smoke 3); chuỗi ≥3: 0; playFalse Δ=2 ở c ph2 (0 mọi pha còn lại)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 80,0%; 1 watcher T9; bao b/c/d) | ON 49 → **50 đề xuất** |
| Drift S2 (clusters/raw/kept) | 67/465/407 | **59/473/363 — lẫn (clusters −8 tốt, raw +8 xấu, kept −44 tốt)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 154 (+2 điểm c 3,238, d 3,320; median 2,479, mean 3,216, ĐẠT 140/154) | **n 155 (+1 điểm d 2,628; median 2,480, mean 3,212, ĐẠT 141/155)** | — |
| J live ph1 | 35 rebuild, 0 trượt | **37 rebuild, 0 trượt** | — |
| J15 | 1.930, phân-biệt-thật 64 | **J15>15 s: 1.961, phân-biệt-thật 64**; J12 2.163/375 | — |
| Clamp (i) | (i)=4 (27 clamp: 23 MEP-TREN-300 + 4 KHAC; replay ph≤270,6 = 18) | **(i)=0 đề xuất** (14 clamp: **14 MEP-TREN-300 + 0 KHAC**; replay ph≤270,6 = 20) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **3/5 nhanh hơn** (long −1.712, a −770, b +974, c −1.586, d +963 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 316) | — |
| Flush ≥6 s ph1 / mọi pha | 24/40 / 38/60 | **29/42 / 37/60** | — |
| DECODE | ứng viên T9×1 (D1, daemon early-rate), GIỮ 304 (parent) | **ứng viên T9×2 (D1 early-rate + D2 lan-guard, daemon) — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 20:51:01Z + recheck 20:55:53Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 21:35:39Z, scan xong 21:54:40Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi sáu liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=2 ở c ph2

- **RMS=0 sau tiếng đầu: long 12, a 7, b 5, c 7, d 9, smoke 3** (extract + final + analyze khớp; tổng driver 40 mẫu driver, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 160, a 172, b 96, c 166, d 115, smoke 191. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 690–691, 1213–1214, 2031–2032; a 437–438; b 399–400; c 673–674, 945–946; d 1256–1257, 1804–1805; smoke 958–959). `playFalse` Δ: **c ph2 = 2** (hits idx 257/258 ph2, ph 300,3/300,2, rms 0,314 — tại mép trên 300, cùng họ clamp MEP-TREN-300; ghi nguyên, parent phán), **0 mọi pha còn lại mọi pass**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 4.691, a 2.652, b 2.016, c 3.154, d 2.628 ms (smoke 3.601); rebuild max ph1: long 12.619, a 13.699, b 11.668, c 12.706, d 12.267 ms. loadPreClick long 3,69, a 2,82, b 3,54, c 1,75, d 0,38, smoke 2,75. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 49 → 50 đề xuất

Early-rate 16/20 = 80,0% (long 10/13, a 6/7), cờ 21:12:14Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 21:12:03Z); conc b/c/d n=49/50/49, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,392 (n=33)** (315: +0,432 n=33); flush~busy +0,018, flush~steal −0,087, flush~iowait −0,171, flush~dstate −0,189, flush~disk-await −0,115 (n=33).

## §10.3 N11b — n 155 (+1 điểm d)

a KHÔNG (2,82; 2.652), b KHÔNG (3,54; 2.016), c KHÔNG (1,75; 3.154), **d TÍNH (0,38; 2.628)**; long không eligible (3,69; 4.691). **n=155, median 2,480, mean 3,212, ĐẠT 141/155.**

## §10.4 J live / J15

J live ph1 **37 rebuild, 0 trượt**; biên hẹp nhất: long 7,851 s, a 7,981 s, c 8,255 s, d 8,477 s, b 8,651 s. Max decode ph1 (gồm first): long 12.619, a 13.699, b 11.668, c 12.706, d 12.267 ms. **J15>15 s: 1.961 (từ 1.930), phân-biệt-thật 64 (giữ); J12>12 s: 2.163, phân-biệt-thật 375.** Vọt >2×: 480 cặp (5 mới đợt 316: a#1, b#1, c#1, d#1/#6).

## §10.5 Drift S2 — 59/473/363 (315: 67/465/407) — LẪN

Raw ph1 (FROZEN+MOVING vượt bar): long 136 (127+9), a 41 (38+3), b 90 (88+2), c 103 (101+2), d 103 (97+6). Kept (overBar S2): long 91, a 32, b 88, c 72, d 80. Clusters: long 14, a 7, b 9, c 18, d 11. Raw−kept = 110 mẫu bị lọc lag/stale khỏi over-bar (315: 58). Drift med/max ph1: long 0,161/1,244, a 0,142/0,640, b 0,154/1,117, c 0,188/0,640, d 0,164/0,999. Clusters −8 (tốt), raw +8 (xấu), kept −44 (tốt) — lẫn, chuỗi cải thiện GIỮ 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **29/42**, mọi pha **37/60**. Pool: 515 file (giữ — flush-pool đếm 515, +0 so với 315 vì cửa sổ tuple trượt); cold n=497 med 2.258 mean 3.226; rebuild n=3.278 med 5.924 mean 5.890; re-decode n=491 med 1.762 mean 2.537; Pearson flush~load1 +0,162, flush~cpu +0,083 (n=5.524). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=0 đề xuất** (14 clamp: a 5, b 0, c 1, d 3, long 0, smoke 5 — **14 MEP-TREN-300 + 0 KHAC**; replay ph≤270,6 = 20; chuỗi 0-(i) 0 → 1 đề xuất, parent phán). Re-decode **3/5 nhanh hơn** (long −1.712, a −770, c −1.586 ms; b +974, d +963 ms chậm hơn). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.540, a 3.254, b 3.247, c 3.334, d 3.372, smoke 2.061. ph1: long 3.405, a 2.083, b 2.149, c 2.118, d 2.148, smoke 976. playOk ph1 Δ driver 1.040 (long 325, a 178, b 181, c 177, d 179), smoke 77.

## §11. Đối chiếu / nợ cũ

- (q)-315 giao P3-316 "(A) chuỗi 0/clamp (i)=4/drift lẫn/DECODE thẩm quyền (S1/G1/D1/GO + scan), quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/G2/D2/GO theo marker (không S0, smoke att1 sạch, reboot giữa c + resume c/d); (A) KHÔNG ĐẠT lần ba mươi sáu, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=2 ở c ph2 ghi nguyên); clamp (i)=0 đề xuất (0 KHAC), chuỗi 0-(i) 0 → 1 đề xuất (§10.6); drift 59/473/363 lẫn, chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9×2 (D1/D2); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định (resume: kiểm W1 CLEAR trước, marker stale của chính lane tự khai). Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo từng pass) — parent phán số thứ tự boot/reboot.
- **Reboot giữa đợt:** 21:22:40Z giữa pass c att1 (boot 740a2fac → 8374009b); c/d đo lại resume-att1 trên boot mới, long/a/b/smoke trên boot cũ.

## §12. Smoke

Att1: marker 20:55:53Z, JSON 20:57:56Z, exit=0 20:58:55Z. First decode 3.601 ms (flush 3.106/3.601, path partial) dưới loadPreClick 2,75. Records 2.061, ph1 976, first-sound idx 191, (A) smoke 3 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9×2 (D1 early-rate + D2 lan-guard, daemon); đề xuất GIỮ 304

- **Cửa:** S1 [20:55:53Z, 20:57:56Z] theo marker, G1 [20:57:56Z, 20:59:08Z] 1m12s, D1 [20:59:08Z, 21:22:40Z] tới reboot, G2 [21:22:40Z, 21:24:38Z], D2 [21:24:38Z, 21:35:39Z], GO 21:35:39Z. Không S0. Scan 21:53:21Z, 396.453 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 3 file, toàn P3** (smoke log birth 20:55:53Z, quota-recheck birth=mtime 20:55:53Z cùng giây marker — ghi sau gate CLEAR ngay trước smoke, tự khai §0; smoke JSON birth=mtime 20:57:56Z). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 12 file** = 11 P3 (driver log/nohup, long/a/b/c log, long/a/b JSON, SAMPLER316-ON, conc b) + **1 ứng viên ngoài P3**: `round316-t9/early-rate316.log` birth 20:52:27Z mtime 21:12:14Z (daemon watcher T9 ghi cờ sampler trong cửa — họ daemon-append, parent/T9 đối chiếu). **G2: 1 file P3** (`run-resume316.sh` birth=mtime 21:24:38Z — sed sửa b/c/d→c/d sau kiểm W1 CLEAR, cùng giây phóng resume, tự khai §0). **D2: 8 file** = 7 P3 (run-resume316.sh biên, c/d JSON, conc c/d, d log, c log mtime) + **1 ứng viên ngoài P3**: `round316-t9/lan-guard.log` birth 20:52:27Z mtime 21:24:54Z (daemon T9 append sau resume — họ daemon-append, parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** smoke/long/a/b trên 740a2fac (uptime -s 20:34:29Z), c/d trên 8374009b (uptime -s 21:22:40Z); parent/T01 phán số thứ tự. Mọi số đo probe nộp trên hai boot này.
- **Quota:** không EDQUOT; 27 thư mục profile P3; quota-test OK 20:51:01Z + recheck trước smoke 20:55:53Z. Không prune đợt này.
- **Incidents:** reboot 21:22:40Z giết pass c att1 (không JSON, không supersede), resume c/d att1 sạch; bundle giữ Y0EnfW16; phân tích attempt 1 mọi bước; playFalse Δ=2 ở c ph2 tại mép 300 (§10.1) — ghi nguyên, không loại.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1; sửa run-resume316.sh trong G2 sau kiểm W1 CLEAR, tự khai §13). **Ứng viên tự báo: không có** (quota recheck cùng giây marker + sửa resume script đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round316-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND316_P3_LIMITS.md`, `benchmarks/reverse316/audio-probe-316.mjs`, `apps/web/src/lib/reverseAudio316P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round316-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND316_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
