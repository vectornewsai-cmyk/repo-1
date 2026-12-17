# PHASE9_ROUND318_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 318.**
Đợt mở sched 02:35:51Z 17/12/2026 (FREEZE 04:35Z, hạn cứng 05:35Z). GO 03:12:44Z, phân tích 03:14:57–03:23:59Z, scan 03:26:38–03:30:22Z (lần scan đầu bị reboot cắt ~03:25Z, chạy lại).
Boot đo: mọi pass trên `96442d6f-563f-4777-9c6f-134b5e2c1318` (uptime -s 02:30:51Z, btime 1797474651 trong JSON); **reboot sau GO/phân tích sang `06009125-8309-4163-aca1-a1bde15ff1ed` uptime -s 03:25:24Z** — không đổi số đo (mọi pass xong trước 03:12:44Z), parent/T01 phán số thứ tự.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round318-p3/`.
Neo: aggregate 317 §14.2(q) + P3-317 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 37 lần), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 317 = 130/1.179/929 (xấu cả 3, chuỗi cải thiện 0), sampler BẬT 51, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-318-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round318-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-318-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 02:41:39Z ngay trước smoke (gate CLEAR trước ghi, cùng giây với marker smoke 02:41:39Z — tự khai §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-317): KHÔNG EDQUOT đợt này.** 29 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test318 **02:38:25Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **02:41:39Z OK** (gate CLEAR ngay trước; marker smoke đặt cùng giây 02:41:39Z).
- **Kit:** copy script `round317-p3` → `round318-p3`, đổi token 317→318 bằng regex không chạm số thập phân rồi sửa tay: (1) `flush-pool318.py` tuple thêm 318 (giữ …316, 317); (2) `r2p318.py` glob thêm `round318-p3` (giữ `round317-p3`); (3) `final318.py` base N11b n=156 qua đợt 317 (+1 điểm a 5,885; median 2,484, mean 3,230, ĐẠT 141/156); (4) gate/has_w1 20/10 đường (round318-t4); (5) `decode-scan318.py` cửa 318 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 02:38:25Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse318/audio-probe-318.mjs` (W1 guard 10 đường, W1_BASES gồm `round318-t4`), `apps/web/src/lib/reverseAudio318P3.test.ts`.
- **Build:** exit=0 02:39:18Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 317). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio318P3` 9/9), xong 02:41:29Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 02:41:34Z.
- **Smoke att1 exit=0 (không cần att2):** marker 02:41:39Z, JSON done 02:43:52Z, exit 02:44:52Z. First decode **3.527 ms** (flush 2.983, path partial, framesFed 1389) dưới loadPreClick 0,75; records 2.029.
  **S1 = [02:41:39Z, 02:43:52Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 02:45:02Z (`setsid nohup`, boot 96442d6f), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 02:50:16Z; a OK att1 02:55:21Z; b OK att1 03:01:53Z; c OK att1 03:07:44Z; d OK att1 03:12:44Z, **GO 03:12:44Z**, gỡ cả 4 marker. Không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false + wroteDuringW1=false cả 6 JSON).
  **G1 = [02:43:52Z, 02:45:02Z] (1m10s). D1 = [02:45:02Z, 03:12:44Z].**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **10/20 = 50,0% → SAMPLER318-ON 02:55:25Z** (log T9 `round318-t9/early-rate318.log`, đối chiếu trực tiếp; long 5/12, a 5/8); sampler bao b/c/d (conc n=49/49/48 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 03:14:57–03:23:59Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước.
- **DECODE scan:** lần đầu bị reboot ~03:25:24Z cắt (stdout/stderr 0 byte, cửa đã cập nhật trước reboot); chạy lại 03:26:38–03:30:22Z, 401.299 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 317 | Đợt 318 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 7, b 6, c 7, d 7, smoke 2); chuỗi ≥3: 0; playFalse Δ ph2: a 2, b 2, d 2, long 1 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6, b 4, c 9, d 5, smoke 8); chuỗi ≥3: smoke 1 (idx 158–162), driver 0; playFalse Δ = 0 mọi pass mọi pha** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 37,5%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 50,0%; 1 watcher T9; bao b/c/d) | ON 51 → **52 đề xuất** |
| Drift S2 (clusters/raw/kept) | 130/1.179/929 | **74/551/475 — tốt cả 3 (clusters −56, raw −628, kept −454)** | cải thiện 0 → **1 đề xuất** |
| N11b | n 156 (+1 điểm a 5,885; median 2,484, mean 3,230, ĐẠT 141/156) | **n 158 (+2 điểm a 2,323/b 2,534; median 2,484, mean 3,219, ĐẠT 143/158)** | — |
| J live ph1 | 32 rebuild, 2 trượt | **37 rebuild, 0 trượt** | — |
| J15 | 1.985, phân-biệt-thật 68 | **J15>15 s: 2.014, phân-biệt-thật 68**; J12 2.217/395 | — |
| Clamp (i) | (i)=1 (4 clamp: 3 MEP-TREN-300 + 1 KHAC; replay ph≤270,6 = 21) | **(i)=0 đề xuất** (27 clamp: **27 MEP-TREN-300 + 0 KHAC**; replay ph≤270,6 = 20) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **4/5 nhanh hơn** (long −510, a −161, b −807, c −1.539, d +324 ms) | — |
| partialFail Δ | 1 ở long | **0 mọi pass** | — |
| Demux >900 ms (pool) | 101 | **101** (0 mới đợt 318) | — |
| Flush ≥6 s ph1 / mọi pha | 21/37 / 33/55 | **25/42 / 33/59** | — |
| DECODE | ứng viên T9×1 (D1) + T56×17 birth G1, GIỮ 304 (parent) | **ứng viên P1×1 (S1 proto mtime) + T9×1 (D1 early-rate daemon) — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 02:38:25Z + recheck 02:41:39Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 03:12:44Z, scan xong 03:30:22Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi tám liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, chuỗi ≥3 ở smoke, playFalse Δ = 0

- **RMS=0 sau tiếng đầu: long 12, a 6, b 4, c 9, d 5, smoke 8** (extract + final + analyze khớp; tổng driver 36 mẫu, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 185, a 170, b 171, c 154, d 117, smoke 134. (B) chuỗi ≥3: **driver 0 chuỗi mọi pass** (cặp đôi: long 761–762/3196–3197, b 441–442, c 1846–1847); **smoke 1 chuỗi** idx 158–162 (5 mẫu, ph 299,63) + cặp 702–703 — ghi nguyên, parent phán. `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 2.392, a 2.323, b 2.534, c 2.863, d 2.455 ms (smoke 3.527); rebuild max ph1: long 11.974, a 12.634, b 12.357, c 8.810, d 12.706 ms. loadPreClick long 3,05, a 0,65, b 0,37, c 1,87, d 2,46, smoke 0,75. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù driver không có chuỗi ≥3 và playFalse sạch.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 51 → 52 đề xuất

Early-rate 10/20 = 50,0% (long 5/12, a 5/8), cờ 02:55:25Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 02:55:21Z); conc b/c/d n=49/49/48, decode có sampler n=33 cho tương quan. Tương quan flush~chromeCpu **r=+0,567 (n=33)** (317: +0,078 n=32); flush~busy −0,117, flush~steal −0,231, flush~iowait −0,358, flush~dstate −0,092, flush~disk-await +0,022 (n=33).

## §10.3 N11b — n 158 (+2 điểm a/b)

**a TÍNH (0,65; 2,323), b TÍNH (0,37; 2,534)**, c KHÔNG (1,87; 2,863), d KHÔNG (2,46; 2,455); long không eligible (3,05; 2,392). **n=158, median 2,484, mean 3,219, ĐẠT 143/158**.

## §10.4 J live / J15

J live ph1 **37 rebuild, 0 trượt**; biên hẹp nhất: long 6,273 s, b 8,277 s, c 8,406 s, a 8,468 s, d 8,583 s. Max decode ph1 (gồm first): long 11.974, a 12.634, b 12.357, c 8.810, d 12.706 ms. **J15>15 s: 2.014 (từ 1.985), phân-biệt-thật 68 (giữ); J12>12 s: 2.217, phân-biệt-thật 395.** Vọt >2×: 492 cặp (8 mới đợt 318: a#1, b#1, c#1, c#5, d#1, long#1, long#5, long#9).

## §10.5 Drift S2 — 74/551/475 (317: 130/1.179/929) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 222 (218+4), a 103 (102+1), b 59 (56+3), c 106 (102+4), d 61 (58+3). Kept (overBar S2): long 184, a 97, b 51, c 85, d 58. Clusters: long 23, a 16, b 12, c 12, d 11. Raw−kept = 76 mẫu bị lọc lag/stale khỏi over-bar (317: 250). Drift med/max ph1: long 0,146/2,247, a 0,158/0,607, b 0,158/0,674, c 0,175/0,595, d 0,142/1,102. Clusters −56, raw −628, kept −454 — tốt cả 3, chuỗi cải thiện 0 → 1 là đề xuất, parent phán. (Decode đợt này nhanh dưới tải thấp — first 2,3–2,9 s — ghi nguyên số đo, không loại.)

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **25/42**, mọi pha **33/59**. Pool: 525 file; cold n=507 med 2.265 mean 3.289; rebuild n=3.347 med 5.966 mean 5.930; re-decode n=501 med 1.768 mean 2.537; Pearson flush~load1 +0,156, flush~cpu +0,083 (n=5.638). Demux >900: **0 mới**, **pool GIỮ 101**. Clamp **(i)=0 đề xuất** (27 clamp: long 7, a 7, b 9, c 3, d 1, smoke 0 — **27 MEP-TREN-300 + 0 KHAC**; replay ph≤270,6 = 20; chuỗi 0-(i) 0 → 1 đề xuất, parent phán). Re-decode **4/5 nhanh hơn** (long −510, a −161, b −807, c −1.539, d +324 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.856, a 3.246, b 3.227, c 3.342, d 3.317, smoke 2.029. ph1: long 3.663, a 2.121, b 2.097, c 2.209, d 2.111, smoke 906. playOk ph1 Δ driver 1.030 (long 301, a 182, b 187, c 178, d 182), smoke 78.

## §11. Đối chiếu / nợ cũ

- (q)-317 giao P3-318 "(A) chuỗi 0/clamp (i)=1/drift xấu/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch, 5/5 pass att1); (A) KHÔNG ĐẠT lần ba mươi tám, chuỗi GIỮ 0 (§10.1, chuỗi ≥3 smoke ghi nguyên, playFalse/partialFail sạch); clamp (i)=0 đề xuất (0 KHAC), chuỗi 0-(i) 0 → 1 đề xuất (§10.6); drift 74/551/475 tốt cả 3, chuỗi cải thiện 0 → 1 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên P1×1 (S1) + T9×1 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo) — parent phán số thứ tự boot/reboot. Reboot 03:25:24Z sau GO/phân tích, cắt lần scan đầu — scan chạy lại trọn, số đo không đổi.

## §12. Smoke

Att1: marker 02:41:39Z, JSON 02:43:52Z, exit=0 02:44:52Z. First decode 3.527 ms (flush 2.983/3.527, path partial) dưới loadPreClick 0,75. Records 2.029, ph1 906, first-sound idx 134, (A) smoke 8 RMS=0 sau tiếng đầu, 1 chuỗi ≥3 (idx 158–162).

## §13. DECODE — ứng viên P1×1 (S1 proto) + T9×1 (D1 early-rate daemon); đề xuất GIỮ 304

- **Cửa:** S1 [02:41:39Z, 02:43:52Z] theo marker, G1 [02:43:52Z, 02:45:02Z] 1m10s, D1 [02:45:02Z, 03:12:44Z], GO 03:12:44Z. Không S0. Scan chạy lại 03:26:38Z sau reboot, 401.299 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 4 file** = 3 P3 (smoke log birth 02:41:39Z, quota-recheck birth=mtime 02:41:39Z cùng giây marker — ghi sau gate CLEAR ngay trước smoke, tự khai §0; smoke JSON birth=mtime 02:43:52Z) + **1 ứng viên ngoài P3**: `round318-p1/proto318-out.txt` birth 02:40:47Z mtime 02:43:03Z (mtime trong S1 — parent/P1 đối chiếu tự khai proto/gate). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 17 file** = 16 trong thư mục P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER318-ON do watcher T9 tạo 02:55:25Z, conc b/c/d) + **1 ứng viên ngoài P3**: `round318-t9/early-rate318.log` birth 02:39:09Z mtime 02:55:25Z (daemon watcher T9 ghi cờ sampler trong cửa — họ daemon-append, parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** mọi pass trên 96442d6f (uptime -s 02:30:51Z); reboot sang 06009125 uptime -s 03:25:24Z sau GO/phân tích; parent/T01 phán số thứ tự. Mọi số đo probe nộp trên boot 96442d6f.
- **Quota:** không EDQUOT; 29 thư mục profile P3; quota-test OK 02:38:25Z + recheck trước smoke 02:41:39Z. Không prune đợt này.
- **Incidents:** reboot 03:25:24Z cắt lần scan đầu (chạy lại trọn 03:26:38–03:30:22Z); chuỗi ≥3 ở smoke (idx 158–162) ghi nguyên; bundle giữ Y0EnfW16; phân tích attempt 1 mọi bước; playFalse/partialFail sạch mọi pass.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round318-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND318_P3_LIMITS.md`, `benchmarks/reverse318/audio-probe-318.mjs`, `apps/web/src/lib/reverseAudio318P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round318-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND318_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
