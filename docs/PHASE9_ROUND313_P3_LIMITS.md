# PHASE9_ROUND313_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 313.**
Đợt mở sched 11:35:51Z 16/12/2026 (FREEZE 13:35Z, hạn cứng 14:35Z). GO 12:21:34Z, phân tích xong 12:36:34Z, scan 12:39:49–12:41:35Z.
Boot đo: `186daf4c-3b63-4a1e-8c56-174db0c7865a` (uptime -s 11:23:24Z) suốt smoke/driver/phân tích; btime 1797420204 trong cả 6 JSON probe. Không reboot trong lúc lane đo (kiểm lại 12:42:03Z cùng boot).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round313-p3/`.
Neo: aggregate 312 §14.2(q) + P3-312 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 32 lần), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 312 = 100/881/653 (xấu cả 3, chuỗi cải thiện 0), sampler BẬT 46, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-313-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate313.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round313-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-313-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 11:44:07Z ngay trước marker smoke 11:44:08Z (gate CLEAR trước ghi).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-312): KHÔNG EDQUOT đợt này.** 24 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test313 **11:40:17Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **11:44:07Z OK** (gate CLEAR ngay trước; marker smoke đặt 11:44:08Z).
- **Kit:** copy script `round312-p3` → `round313-p3`, đổi token 312→313 rồi sửa tay: (1) `flush-pool313.py` tuple thêm 312, 313 (giữ …310, 311); (2) `r2p313.py` glob thêm `round312-p3` (giữ `round313-p3`); (3) `final313.py` base N11b n=149 qua đợt 312 (0 điểm mới đợt 312; median 2,475, mean 3,224, ĐẠT 135/149); (4) gate/has_w1 20/10 đường (round313-t4); (5) `decode-scan313.py` cửa 313 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 11:40:17Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse313/audio-probe-313.mjs` (W1 guard 10 đường, W1_BASES gồm `round313-t4`), `apps/web/src/lib/reverseAudio313P3.test.ts`.
- **Build:** exit=0 11:41:14Z, bundle **ĐỔI `index-Y0EnfW16.js`** (312: `index-DsQD9ZZ3.js`), md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (312: 1.863.699 B, +110 B). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio313P3` 9/9), 11:41:39–11:43:54Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 11:44:02Z.
- **Smoke att1 exit=0 (không cần att2):** marker 11:44:08Z, JSON done 11:46:30Z, exit 11:47:30Z. First decode **3.201 ms** (flush 2.409, path partial, framesFed 1393) dưới loadPreClick 0,47; records 2.101.
  **S1 = [11:44:08Z, 11:46:30Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 11:47:56Z (`setsid nohup`, boot 186daf4c), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 11:53:13Z; a OK att1 12:02:19Z (chờ load tới ~11:57Z); b OK att1 12:07:23Z; c OK att1 12:13:58Z; d OK att1 12:21:34Z, **GO 12:21:34Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume driver. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [11:46:30Z, 11:47:56Z] (1m26s). D1 = [11:47:56Z, 12:21:34Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **14/20 = 70,0% → SAMPLER313-ON 12:02:31Z** (log T9 `round313-t9/early-rate313.log`, đối chiếu trực tiếp; a 5/7, long 9/13); sampler bao b/c/d (conc n=49/49/49 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 12:24:05–12:36:34Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước.
- **DECODE scan:** 12:39:49–12:41:35Z, 388.940 file, epoch từ ISO bằng `datetime`; stderr scan trống (stderr của find/stat trong output có lỗi statx file chrome-userdata biến mất giữa quét của lane khác — ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 312 | Đợt 313 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6, b 6, c 7, d 8, smoke 4); chuỗi ≥3: 0; playFalse ph1 Δ=0, ph2 a Δ=3 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 7, c 9, d 10, smoke 3); chuỗi ≥3: 0; playFalse Δ=0 mọi pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 76,5%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 46 → **47 đề xuất** |
| Drift S2 (clusters/raw/kept) | 100/881/653 | **63/620/496 — tốt cả 3 (clusters −37, raw −261, kept −157)** | cải thiện 0 → **1 đề xuất** |
| N11b | n 149 GIỮ (0 điểm mới) | **n 150 (+1 điểm d 2,767; median 2,477, mean 3,221, ĐẠT 136/150)** | — |
| J live ph1 | 34 rebuild, 0 trượt | **37 rebuild, 0 trượt** | — |
| J15 | 1.851, phân-biệt-thật 64 | **J15>15 s: 1.878, phân-biệt-thật 64**; J12 2.079/355 | — |
| Clamp (i) | (i)=1 (10 clamp: 9 MEP-TREN-300 + 1 KHAC long ph2; replay ph≤270,6 = 13) | **(i)=2 đề xuất** (39 clamp: 37 MEP-TREN-300 + **2 KHAC c ph1 + long ph1**; replay ph≤270,6 = 23) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −2.643, a −538, b −600, c −1.271, d −963 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 313) | — |
| Flush ≥6 s ph1 / mọi pha | 31/39 / 44/61 | **29/42 / 41/61** | — |
| DECODE | ứng viên T9 (D1) + T4 (G1), GIỮ 304 (parent) | **ứng viên T56+T4 (G1) + T9 (D1) — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 11:40:17Z + recheck 11:44:07Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 12:21:34Z, scan xong 12:41:35Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi ba liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 mọi pha

- **RMS=0 sau tiếng đầu: long 10, a 9, b 7, c 9, d 10, smoke 3** (extract + final + analyze khớp; tổng driver 45 mẫu driver, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 211, a 97, b 126, c 174, d 159, smoke 171. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 778–779; a 155–156, 395–396; c 939–940, 1726–1727; d 426–427, 1468–1469; smoke 403–404). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 4.326, a 2.452, b 2.697, c 3.175, d 2.767 ms (smoke 3.201); rebuild max ph1: long 12.369, a 11.915, b 12.503, c 12.469, d 12.308 ms. loadPreClick long 6,54, a 2,31, b 2,07, c 2,16, d 0,37, smoke 0,47. **Bundle đổi** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3 và playFalse sạch hoàn toàn.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 46 → 47 đề xuất

Early-rate 14/20 = 70,0% (a 5/7, long 9/13), cờ 12:02:31Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 12:02:19Z); conc b/c/d n=49/49/49, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,526 (n=33)** (312: +0,177 n=35); flush~busy +0,022, flush~steal −0,128, flush~iowait −0,135, flush~dstate +0,243, flush~disk-await −0,080 (n=33).

## §10.3 N11b — n 150 (+1 điểm d)

a KHÔNG (2,31; 2.452), b KHÔNG (2,07; 2.697), c KHÔNG (2,16; 3.175), **d TÍNH (0,37; 2.767)**; long không eligible (6,54; 4.326). **n=150, median 2,477, mean 3,221, ĐẠT 136/150.**

## §10.4 J live / J15

J live ph1 **37 rebuild, 0 trượt**; biên hẹp nhất: long 7,007 s, a 7,774 s, d 8,070 s, c 8,297 s, b 8,453 s. Max decode ph1 (gồm first): long 12.369, a 11.915, b 12.503, c 12.469, d 12.308 ms. **J15>15 s: 1.878 (từ 1.851), phân-biệt-thật 64 (giữ); J12>12 s: 2.079, phân-biệt-thật 355.** Vọt >2×: 457 cặp (9 mới đợt 313: a#1/#6, b#1, c#1/#6, d#1/#5, long#4/#8).

## §10.5 Drift S2 — 63/620/496 (312: 100/881/653) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 205 (201+4), a 111 (102+9), b 157 (154+3), c 85 (77+8), d 62 (57+5). Kept (overBar S2): long 142, a 99, b 140, c 70, d 45. Clusters: long 20, a 7, b 17, c 11, d 8. Raw−kept = 124 mẫu bị lọc lag/stale khỏi over-bar (312: 228). Drift med/max ph1: long 0,174/0,738, a 0,128/2,230, b 0,201/0,861, c 0,156/1,033, d 0,142/0,643. Clusters −37, raw −261, kept −157 — tốt cả ba, chuỗi cải thiện 0 → 1 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **29/42**, mọi pha **41/61**. Pool: 500 file (+5); cold n=482 med 2.262 mean 3.251; rebuild n=3.169 med 5.889 mean 5.839; re-decode n=476 med 1.770 mean 2.557; Pearson flush~load1 +0,168, flush~cpu +0,093 (n=5.343). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=2 đề xuất** (39 clamp: a 8, b 8, c 5, d 6, long 6, smoke 6 — 37 MEP-TREN-300 + **2 KHAC: c ph1 idx 1479 ph=250,433 dpc/dhlr/dpo +1/+1/+1; long ph1 idx 211 ph=299,967 dpc/dhlr/dpo +1/0/+1**; replay ph≤270,6 = 23; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **5/5 nhanh hơn** (long −2.643, a −538, b −600, c −1.271, d −963 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.651, a 3.316, b 3.326, c 3.244, d 3.286, smoke 2.101. ph1: long 3.436, a 2.159, b 2.109, c 2.067, d 2.086, smoke 906. playOk ph1 Δ driver 1.038 (long 312, a 182, b 188, c 177, d 179), smoke 78.

## §11. Đối chiếu / nợ cũ

- (q)-312 giao P3-313 "(A) chuỗi 0/clamp (i)=1/drift xấu/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch); (A) KHÔNG ĐẠT lần ba mươi ba, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 mọi pha); clamp (i)=2 đề xuất (2 KHAC c+long ph1), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 63/620/496 tốt cả 3, chuỗi cải thiện 0 → 1 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T56/T4 (G1) + T9 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo 186daf4c mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot quanh đợt:** không reboot trong lúc lane đo/phân tích (boot 186daf4c suốt, kiểm lại 12:42:03Z).

## §12. Smoke

Att1: marker 11:44:08Z, JSON 11:46:30Z, exit=0 11:47:30Z. First decode 3.201 ms (flush 2.409/3.201, path partial) dưới loadPreClick 0,47. Records 2.101, ph1 906, first-sound idx 171, (A) smoke 3 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T56+T4 (G1) + T9 (D1); đề xuất GIỮ 304

- **Cửa:** S1 [11:44:08Z, 11:46:30Z] theo marker, G1 [11:46:30Z, 11:47:56Z] 1m26s, D1 [11:47:56Z, 12:21:34Z], GO 12:21:34Z. Không S0/D2. Scan 12:39:49Z, 388.940 file; stderr scan trống.
- **S1: 1 file, toàn P3** (smoke JSON birth=mtime 11:46:30Z; smoke log birth 11:44:07Z trước marker, quota recheck 11:44:07Z trước marker — tự khai §0). **G1: 11 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **3 T56** (`round313-t56/o8-webkit/` 2 report JSON + 1 vite log, birth 11:47:45Z trong G1) + **3 T4** (`round313-t4/blockers-list-11.txt`, `blockers-ps-11.txt`, `postboot-t4-313-gate0wait-i1-11.log`, birth=mtime 11:47:50–11:47:51Z trong G1; parent/T56/T4 đối chiếu). **D1: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER313-ON, conc b/c/d) + **1 T9 mtime trong D1**: `round313-t9/early-rate313.log` birth 11:39:45Z mtime 12:02:31Z (daemon watcher T9 ghi cờ sampler trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** đo 186daf4c (uptime -s 11:23:24Z) suốt smoke/driver/phân tích; parent/T01 phán số thứ tự. Mọi số đo probe nộp trên 186daf4c.
- **Quota:** không EDQUOT; 24 thư mục profile P3; quota-test OK 11:40:17Z + recheck trước smoke 11:44:07Z. Không prune đợt này.
- **Incidents:** bundle đổi Y0EnfW16 (+110 B so 312); loadPreClick long 6,54 (long không chờ tải) nhưng a/b/c/d đều chờ tải nên N11b có 1 điểm mới (d) và drift tốt cả 3; playFalse sạch hoàn toàn lần đầu sau đợt 312 có ph2 a Δ=3.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck trước marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round313-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND313_P3_LIMITS.md`, `benchmarks/reverse313/audio-probe-313.mjs`, `apps/web/src/lib/reverseAudio313P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round313-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND313_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
