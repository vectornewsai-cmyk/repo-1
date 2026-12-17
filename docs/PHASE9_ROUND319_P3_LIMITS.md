# PHASE9_ROUND319_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 319.**
Đợt mở sched 05:35:51Z 17/12/2026 (FREEZE 07:35Z, hạn cứng 08:35Z). GO 06:17:40Z, phân tích 06:19:00–06:34:41Z, scan 06:35:58–06:38:55Z.
Boot đo: mọi pass trên `19478f6c-c7d4-4865-a21f-6e2bf09584f2` (uptime -s 05:09:51Z, btime 1797484191 trong JSON); không reboot trong lúc P3 đo (kiểm 06:39:05Z vẫn boot này) — parent/T01 phán số thứ tự.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round319-p3/`.
Neo: aggregate 318 §14.2 + P3-318 LIMITS. DECODE neo **304**, (A) không đạt lần 38 chuỗi **0**, clamp (i)=0 chuỗi 0-(i) **1**, drift S2 318 = 74/551/475 (tốt cả 3, chuỗi cải thiện 1), sampler BẬT 52, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-319-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round319-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-319-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 05:43:45Z ngay trước smoke (gate CLEAR trước ghi, cùng giây với marker smoke 05:43:45Z — tự khai §13).

## §0. Nền

- **Quota trước smoke: KHÔNG EDQUOT đợt này.** 30 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test319 **05:39:39Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **05:43:45Z OK** (gate CLEAR ngay trước; marker smoke đặt cùng giây 05:43:45Z).
- **Kit:** copy script `round318-p3` → `round319-p3`, đổi token 318→319 bằng regex không chạm số thập phân rồi sửa tay: (1) `flush-pool319.py` tuple thêm 319 (giữ …317, 318); (2) `r2p319.py` glob thêm `round319-p3` (giữ `round318-p3`); (3) `final319.py` base N11b n=158 qua đợt 318 (+2 điểm a 2,323/b 2,534; median 2,484, mean 3,219, ĐẠT 143/158); (4) gate/has_w1 20/10 đường (round319-t4); (5) `decode-scan319.py` cửa 319 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 05:39:39Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse319/audio-probe-319.mjs` (W1 guard 10 đường, W1_BASES gồm `round319-t4`), `apps/web/src/lib/reverseAudio319P3.test.ts`.
- **Build:** exit=0 05:41:09Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 318). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio319P3` 9/9), xong 05:43:28Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 05:43:37Z.
- **Smoke att1 exit=0 (không cần att2):** marker 05:43:45Z, JSON done 05:46:30Z, exit 05:47:29Z. First decode **29.677 ms** (flush 28.321, path partial, framesFed 1393) dưới loadPreClick 10,07; records 1.866.
  **S1 = [05:43:45Z, 05:46:30Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 05:47:43Z (`setsid nohup`, boot 19478f6c), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 05:53:02Z; a OK att1 06:01:09Z; b OK att1 06:06:58Z; c OK att1 06:12:06Z; d OK att1 06:17:40Z, **GO 06:17:40Z**, gỡ cả 4 marker. Không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false + wroteDuringW1=false cả 6 JSON).
  **G1 = [05:46:30Z, 05:47:43Z] (1m13s). D1 = [05:47:43Z, 06:17:40Z].**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **14/20 = 70,0% → SAMPLER319-ON 06:01:13Z** (log T9 `round319-t9/early-rate319.log`, đối chiếu trực tiếp; long 9/12, a 5/8); sampler bao b/c/d (conc n=49/50/49 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 06:19:00–06:34:41Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước.
- **DECODE scan:** 06:35:58–06:38:55Z, 404.154 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 318 | Đợt 319 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6, b 4, c 9, d 5, smoke 8); chuỗi ≥3: smoke 1; playFalse Δ = 0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 10, b 5, c 11, d 9, smoke 3); chuỗi ≥3: 0 mọi pass + smoke; playFalse Δ = 0 mọi pass mọi pha** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 50,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 52 → **53 đề xuất** |
| Drift S2 (clusters/raw/kept) | 74/551/475 | **67/598/479 — lẫn (clusters −7 tốt, raw +47 xấu, kept +4 xấu)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 158 (+2 điểm a 2,323/b 2,534; median 2,484, mean 3,219, ĐẠT 143/158) | **n 160 (+2 điểm a 2,420/d 2,974; median 2,484, mean 3,213, ĐẠT 145/160)** | — |
| J live ph1 | 37 rebuild, 0 trượt | **37 rebuild, 0 trượt** | — |
| J15 | 2.014, phân-biệt-thật 68 | **J15>15 s: 2.043, phân-biệt-thật 68**; J12 2.247/402 | — |
| Clamp (i) | (i)=0 (27 clamp: 27 MEP-TREN-300 + 0 KHAC; replay ph≤270,6 = 20) | **(i)=1 đề xuất** (19 clamp: **18 MEP-TREN-300 + 1 KHAC** b ph2 ph=299,6; replay ph≤270,6 = 17) | 0-(i) 1 → **0 đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −1.045, a −26, b −543, c −699, d −486 ms) | — |
| partialFail Δ | 0 mọi pass | **0 mọi pass** | — |
| Demux >900 ms (pool) | 101 | **101** (0 mới đợt 319) | — |
| Flush ≥6 s ph1 / mọi pha | 25/42 / 33/59 | **28/42 / 38/61** | — |
| DECODE | ứng viên P1/T9 caveat, GIỮ 304 (parent) | **ứng viên P1×1 (S1) + T56×3 + T4×3 (G1) + T9×1 (D1) — đề xuất GIỮ 304, parent quyết, không tự kết luận FINAL** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 05:39:39Z + recheck 05:43:45Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 06:17:40Z, scan xong 06:38:55Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi chín liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, chuỗi ≥3 = 0, playFalse Δ = 0

- **RMS=0 sau tiếng đầu: long 11, a 10, b 5, c 11, d 9, smoke 3** (extract + final + analyze khớp; tổng driver 46 mẫu, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 165, a 175, b 164, c 105, d 134, smoke 434. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 204–205/690–691, a 443–444/2167–2168, c 468–469/1858–1859/2169–2170, d 667–668/1702–1703, smoke 512–513). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 3.839, a 2.420, b 2.432, c 2.483, d 2.974 ms (smoke 29.677 dưới load 10,07); rebuild max ph1: long 12.451, a 12.132, b 12.775, c 10.224, d 12.861 ms. loadPreClick long 2,82, a 0,28, b 1,66, c 1,21, d 0,42, smoke 10,07. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3 và playFalse sạch.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 52 → 53 đề xuất

Early-rate 14/20 = 70,0% (long 9/12, a 5/8), cờ 06:01:13Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 06:01:09Z); conc b/c/d n=49/50/49, decode có sampler n=33 cho tương quan. Tương quan flush~chromeCpu **r=+0,440 (n=33)** (318: +0,567 n=33); flush~busy −0,032, flush~steal −0,070, flush~iowait −0,077, flush~dstate +0,001, flush~disk-await −0,189 (n=33).

## §10.3 N11b — n 160 (+2 điểm a/d)

**a TÍNH (0,28; 2,420), d TÍNH (0,42; 2,974)**, b KHÔNG (1,66; 2,432), c KHÔNG (1,21; 2,483); long không eligible (2,82; 3,839). **n=160, median 2,484, mean 3,213, ĐẠT 145/160**.

## §10.4 J live / J15

J live ph1 **37 rebuild, 0 trượt**; biên hẹp nhất: long 6,754 s, b 7,901 s, a 8,107 s, c 8,266 s, d 8,356 s. Max decode ph1 (gồm first): long 12.451, a 12.132, b 12.775, c 10.224, d 12.861 ms. **J15>15 s: 2.043 (từ 2.014), phân-biệt-thật 68 (giữ); J12>12 s: 2.247, phân-biệt-thật 402.** Vọt >2×: 500 cặp (8 mới đợt 319: a#1, a#4, b#1, c#1, c#5, d#1, long#1, long#8).

## §10.5 Drift S2 — 67/598/479 (318: 74/551/475) — LẪN

Raw ph1 (FROZEN+MOVING vượt bar): long 125 (116+9), a 113 (110+3), b 84 (80+4), c 186 (178+8), d 90 (88+2). Kept (overBar S2): long 96, a 70, b 77, c 163, d 73. Clusters: long 17, a 10, b 12, c 16, d 12. Raw−kept = 119 mẫu bị lọc lag/stale khỏi over-bar (318: 76). Drift med/max ph1: long 0,148/0,845, a 0,190/0,847, b 0,131/0,783, c 0,201/2,085, d 0,144/0,599. Clusters −7 tốt, raw +47 xấu, kept +4 xấu — lẫn, chuỗi cải thiện 1 → 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **28/42**, mọi pha **38/61**. Pool: 530 file; cold n=512 med 2.248 mean 3.280; rebuild n=3.384 med 5.980 mean 5.947; re-decode n=506 med 1.774 mean 2.530; Pearson flush~load1 +0,152, flush~cpu +0,080 (n=5.699). Demux >900: **0 mới**, **pool GIỮ 101**. Clamp **(i)=1 đề xuất** (19 clamp: long 0, a 6, b 4, c 6, d 2, smoke 1 — **18 MEP-TREN-300 + 1 KHAC** (b ph2 idx 2433 ph=299,6); replay ph≤270,6 = 17; chuỗi 0-(i) 1 → 0 đề xuất, parent phán). Re-decode **5/5 nhanh hơn** (long −1.045, a −26, b −543, c −699, d −486 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.779, a 3.419, b 3.430, c 3.481, d 3.216, smoke 1.866. ph1: long 3.567, a 2.246, b 2.237, c 2.258, d 2.071, smoke 809. playOk ph1 Δ driver 1.021 (long 309, a 175, b 180, c 184, d 173), smoke 35.

## §11. Đối chiếu / nợ cũ

- (q)-318 giao P3-319 "(A) chuỗi 0/clamp (i)=0/drift tốt/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch, 5/5 pass att1); (A) KHÔNG ĐẠT lần ba mươi chín, chuỗi GIỮ 0 (§10.1, chuỗi ≥3 = 0, playFalse/partialFail sạch); clamp (i)=1 đề xuất (1 KHAC), chuỗi 0-(i) 1 → 0 đề xuất (§10.6); drift 67/598/479 lẫn, chuỗi cải thiện 1 → 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên P1×1 (S1) + T56×3 + T4×3 (G1) + T9×1 (D1), không tự kết luận FINAL; mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo) — parent phán số thứ tự boot/reboot.

## §12. Smoke

Att1: marker 05:43:45Z, JSON 05:46:30Z, exit=0 05:47:29Z. First decode 29.677 ms (flush 28.321/29.677, path partial) dưới loadPreClick 10,07. Records 1.866, ph1 809, first-sound idx 434, (A) smoke 3 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên P1×1 (S1) + T56×3 + T4×3 (G1) + T9×1 (D1); đề xuất GIỮ 304, parent quyết

- **Cửa:** S1 [05:43:45Z, 05:46:30Z] theo marker, G1 [05:46:30Z, 05:47:43Z] 1m13s, D1 [05:47:43Z, 06:17:40Z], GO 06:17:40Z. Không S0. Scan 06:35:58–06:38:55Z, 404.154 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 4 file** = 3 P3 (smoke log birth 05:43:45Z, quota-recheck birth=mtime 05:43:45Z cùng giây marker — ghi sau gate CLEAR ngay trước smoke, tự khai §0; smoke JSON birth=mtime 05:46:30Z) + **1 ứng viên ngoài P3**: `round319-p1/run-BG-rep1-stdout-blocked-decode.log` birth 05:43:10Z mtime 05:45:17Z (mtime trong S1 — parent/P1 đối chiếu tự khai). **G1: 11 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **6 ứng viên ngoài P3**: `round319-t56/o8-webkit/o8w-clicktest-report-2026-12-17T05-43-39-19478f6c-pid12795.json`, `o8w-clicktest-report-attempt2.json`, `o8w-vite-2026-12-17T05-43-39-attempt1.log` (cả 3 birth 05:47:29Z trong G1, mtime 06:17:44Z sau GO 4 s — parent/T56 đối chiếu) + `round319-t4/blockers-list-11.txt`, `blockers-ps-11.txt`, `postboot-t4-319-gate0wait-i1-11.log` (cả 3 birth=mtime 05:47:41Z trong G1 — parent/T4 đối chiếu). **D1: 17 file** = 16 trong thư mục P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER319-ON do watcher T9 tạo 06:01:13Z, conc b/c/d) + **1 ứng viên ngoài P3**: `round319-t9/early-rate319.log` birth 05:39:42Z mtime 06:01:13Z (daemon watcher T9 ghi cờ sampler trong cửa — họ daemon-append, parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên — P3 không tự kết luận FINAL.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** mọi pass trên 19478f6c (uptime -s 05:09:51Z); không reboot trong lúc đo; parent/T01 phán số thứ tự.
- **Quota:** không EDQUOT; 30 thư mục profile P3; quota-test OK 05:39:39Z + recheck trước smoke 05:43:45Z. Không prune đợt này.
- **Incidents:** smoke first decode 29.677 ms dưới load 10,07 (ghi nguyên); clamp KHAC 1 (b ph2 ph=299,6); drift lẫn; bundle giữ Y0EnfW16; phân tích attempt 1 mọi bước; playFalse/partialFail sạch mọi pass.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round319-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND319_P3_LIMITS.md`, `benchmarks/reverse319/audio-probe-319.mjs`, `apps/web/src/lib/reverseAudio319P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round319-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND319_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
