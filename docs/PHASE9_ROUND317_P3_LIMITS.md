# PHASE9_ROUND317_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 317.**
Đợt mở sched 23:35:51Z 16/12/2026 (FREEZE 01:35Z, hạn cứng 02:35Z 17/12). GO 00:22:08Z, phân tích 00:23:54–00:41:48Z, scan 00:43:35–00:49:56Z.
Boot đo: mọi pass trên `0fda70d7-4802-487c-bba8-96b691f10c86` (uptime -s 23:34:48Z, btime 1797464088 trong JSON); không reboot trong đợt theo quan sát P3.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round317-p3/`.
Neo: aggregate 316 §14.2(q) + P3-316 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 36 lần), clamp (i)=0 chuỗi 0-(i) **1**, drift S2 316 = 59/473/363 (lẫn, chuỗi cải thiện 0), sampler BẬT 50, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-317-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round317-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-317-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 23:44:27Z ngay trước smoke (gate CLEAR trước ghi, cùng giây với marker smoke 23:44:27Z — tự khai §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-316): KHÔNG EDQUOT đợt này.** 28 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test317 **23:39:47Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **23:44:27Z OK** (gate CLEAR ngay trước; marker smoke đặt cùng giây 23:44:27Z).
- **Kit:** copy script `round316-p3` → `round317-p3`, đổi token 316→317 bằng regex không chạm số thập phân (2.316 giữ nguyên) rồi sửa tay: (1) `flush-pool317.py` tuple thêm 317 (giữ …315, 316); (2) `r2p317.py` glob thêm `round317-p3` (giữ `round316-p3`); (3) `final317.py` base N11b n=155 qua đợt 316 (+1 điểm d 2,628; median 2,480, mean 3,212, ĐẠT 141/155); (4) gate/has_w1 20/10 đường (round317-t4); (5) `decode-scan317.py` cửa 317 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 23:39:47Z.
- **Repo file trước S1** (gate CLEAR, 23:39:37Z): `benchmarks/reverse317/audio-probe-317.mjs` (W1 guard 10 đường, W1_BASES gồm `round317-t4`), `apps/web/src/lib/reverseAudio317P3.test.ts`.
- **Build:** exit=0 23:41:39Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 316). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio317P3` 9/9), xong 23:44:05Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 23:44:21Z.
- **Smoke att1 exit=0 (không cần att2):** marker 23:44:27Z, JSON done 23:47:23Z, exit 23:48:22Z. First decode **28.610 ms** (flush 27.783, path partial, framesFed 1395) dưới loadPreClick 9,38; records 1.999.
  **S1 = [23:44:27Z, 23:47:23Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 23:48:44Z (`setsid nohup`, boot 0fda70d7), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 23:55:05Z; a OK att1 00:02:30Z; b OK att1 00:08:29Z; c OK att1 00:13:57Z; d OK att1 00:22:08Z, **GO 00:22:08Z**, gỡ cả 4 marker. Không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false + wroteDuringW1=false cả 6 JSON; a/d chỉ chờ tải xuống theo poll load).
  **G1 = [23:47:23Z, 23:48:44Z] (1m21s). D1 = [23:48:44Z, 00:22:08Z].**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **6/16 = 37,5% → SAMPLER317-ON 00:02:44Z** (log T9 `round317-t9/early-rate317.log`, đối chiếu trực tiếp; long 2/10, a 4/6); sampler bao b/c/d (conc n=54/54/53 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 00:23:54–00:41:48Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước.
- **DECODE scan:** 00:43:35–00:49:56Z, 398.683 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 316 | Đợt 317 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 5, c 7, d 9, smoke 3); chuỗi ≥3: 0; playFalse Δ=2 ở c ph2 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 7, b 6, c 7, d 7, smoke 2); chuỗi ≥3: 0; playFalse Δ ph2: a 2, b 2, d 2, long 1 (ph1 0 mọi pass)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 80,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 37,5%; 1 watcher T9; bao b/c/d) | ON 50 → **51 đề xuất** |
| Drift S2 (clusters/raw/kept) | 59/473/363 | **130/1.179/929 — xấu cả 3 (clusters +71, raw +706, kept +566)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 155 (+1 điểm d 2,628; median 2,480, mean 3,212, ĐẠT 141/155) | **n 156 (+1 điểm a 5,885; median 2,484, mean 3,230, ĐẠT 141/156)** | — |
| J live ph1 | 37 rebuild, 0 trượt | **32 rebuild, 2 trượt (long #1/#2)** | — |
| J15 | 1.961, phân-biệt-thật 64 | **J15>15 s: 1.985, phân-biệt-thật 68**; J12 2.188/390 | — |
| Clamp (i) | (i)=0 (14 clamp: 14 MEP-TREN-300 + 0 KHAC; replay ph≤270,6 = 20) | **(i)=1 đề xuất** (4 clamp: **3 MEP-TREN-300 + 1 KHAC**; replay ph≤270,6 = 21) | 1 → **0 đề xuất** |
| Re-decode [270,300] | 3/5 nhanh hơn | **5/5 nhanh hơn** (long −25.060, a −2.690, b −1.055, c −293, d −7.513 ms) | — |
| partialFail Δ | 0 mọi pass | **1 ở long** (flush timeout 30 s), 0 mọi pass còn lại | — |
| Demux >900 ms (pool) | 97 | **101** (4 mới đợt 317) | — |
| Flush ≥6 s ph1 / mọi pha | 29/42 / 37/60 | **21/37 / 33/55** | — |
| DECODE | ứng viên T9×2 (D1/D2 daemon), GIỮ 304 (parent) | **ứng viên T9×1 (D1 early-rate daemon) + T56×17 birth trong G1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 23:39:47Z + recheck 23:44:27Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 00:22:08Z, scan xong 00:49:56Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi bảy liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ ph2 ở a/b/d/long

- **RMS=0 sau tiếng đầu: long 10, a 7, b 6, c 7, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 37 mẫu, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 401, a 214, b 226, c 173, d 266, smoke 408. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: a 1397–1398, d 518–519, smoke 792–793). `playFalse` Δ: **ph1 = 0 mọi pass + smoke; ph2: a = 2, b = 2, d = 2, long = 1** (hits ph 300,1–300,47, tại mép trên 300, cùng họ clamp MEP-TREN-300; ghi nguyên, parent phán), c/smoke ph2 = 0; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **long = 1** (pfr "partial fail: AudioDecoder flush timeout 30 s", firstIdx 1151 — cùng vùng clamp KHAC §10.6), 0 mọi pass còn lại.
- Decode đầu ph1: long 29.603, a 5.885, b 4.996, c 3.709, d 14.081 ms (smoke 28.610); rebuild max ph1: long 45.690, a 14.966, b 17.037, c 15.715, d 14.533 ms. loadPreClick long 3,74, a 0,99, b 2,48, c 4,11, d 1,80, smoke 9,38. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 50 → 51 đề xuất

Early-rate 6/16 = 37,5% (long 2/10, a 4/6), cờ 00:02:44Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 00:02:30Z); conc b/c/d n=54/54/53, decode có sampler n=32 cho tương quan. Tương quan flush~chromeCpu **r=+0,078 (n=32)** (316: +0,392 n=33); flush~busy +0,143, flush~steal +0,087, flush~iowait +0,129, flush~dstate −0,160, flush~disk-await +0,211 (n=32).

## §10.3 N11b — n 156 (+1 điểm a)

**a TÍNH (0,99; 5.885)**, b KHÔNG (2,48; 4.996), c KHÔNG (4,11; 3.709), d KHÔNG (1,80; 14.081); long không eligible (3,74; 29.603). **n=156, median 2,484, mean 3,230, ĐẠT 141/156** (điểm mới >5 s nên số ĐẠT không đổi).

## §10.4 J live / J15

J live ph1 **32 rebuild, 2 trượt** (long rebuild #1 decode 31,077 s + #2 45,690 s, preload trần 25 s — cùng pass có partialFail flush timeout); biên hẹp nhất còn lại: d 4,991 s, b 6,585 s, c 6,594 s, a 6,717 s. Max decode ph1 (gồm first): long 45.690, a 14.966, b 17.037, c 15.715, d 14.533 ms. **J15>15 s: 1.985 (từ 1.961), phân-biệt-thật 68 (từ 64); J12>12 s: 2.188, phân-biệt-thật 390.** Vọt >2×: 484 cặp (4 mới đợt 317: a#1, a#4, c#1, d#4).

## §10.5 Drift S2 — 130/1.179/929 (316: 59/473/363) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 365 (347+18), a 118 (111+7), b 133 (124+9), c 374 (361+13), d 189 (178+11). Kept (overBar S2): long 260, a 95, b 109, c 306, d 159. Clusters: long 34, a 17, b 22, c 36, d 21. Raw−kept = 250 mẫu bị lọc lag/stale khỏi over-bar (316: 110). Drift med/max ph1: long 0,217/1,601, a 0,267/0,737, b 0,181/1,496, c 0,334/0,944, d 0,175/1,037. Clusters +71, raw +706, kept +566 — xấu cả 3, chuỗi cải thiện GIỮ 0 là đề xuất, parent phán. (Decode đợt này chậm bất thường dưới tải cao — first long 29,6 s/smoke 28,6 s — ghi nguyên số đo, không loại.)

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **21/37**, mọi pha **33/55**. Pool: 520 file; cold n=502 med 2.274 mean 3.302; rebuild n=3.310 med 5.932 mean 5.915; re-decode n=496 med 1.785 mean 2.548; Pearson flush~load1 +0,158, flush~cpu +0,086 (n=5.579). Demux >900: **4 mới** (a rebuild 919, b rebuild 999, long first 1.128, long rebuild 1.081), **pool 97 → 101**. Clamp **(i)=1 đề xuất** (4 clamp: long 2, a 1, d 1, b 0, c 0, smoke 0 — **3 MEP-TREN-300 + 1 KHAC** ở long ph1 idx 1152 ph 269,1 drb=+1; replay ph≤270,6 = 21; chuỗi 0-(i) 1 → 0 đề xuất, parent phán). Re-decode **5/5 nhanh hơn** (long −25.060, a −2.690, b −1.055, c −293, d −7.513 ms). partialFail Δ tổng **1** (long, §10.1).

## §10.9 Records / intervals

Records: long 4.400, a 3.287, b 3.305, c 3.273, d 3.338, smoke 1.999. ph1: long 3.213, a 2.049, b 2.118, c 2.143, d 2.118, smoke 839. playOk ph1 Δ driver 871 (long 228, a 163, b 165, c 163, d 152), smoke 37.

## §11. Đối chiếu / nợ cũ

- (q)-316 giao P3-317 "(A) chuỗi 0/clamp (i)=0/drift lẫn/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch, 5/5 pass att1, không reboot); (A) KHÔNG ĐẠT lần ba mươi bảy, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ ph2 + partialFail long ghi nguyên); clamp (i)=1 đề xuất (1 KHAC), chuỗi 0-(i) 1 → 0 đề xuất (§10.6); drift 130/1.179/929 xấu cả 3, chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9×1 (D1) + T56×17 birth G1; mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo) — parent phán số thứ tự boot/reboot.

## §12. Smoke

Att1: marker 23:44:27Z, JSON 23:47:23Z, exit=0 23:48:22Z. First decode 28.610 ms (flush 27.783/28.610, path partial) dưới loadPreClick 9,38. Records 1.999, ph1 839, first-sound idx 408, (A) smoke 2 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9×1 (D1 early-rate daemon) + T56×17 birth G1; đề xuất GIỮ 304

- **Cửa:** S1 [23:44:27Z, 23:47:23Z] theo marker, G1 [23:47:23Z, 23:48:44Z] 1m21s, D1 [23:48:44Z, 00:22:08Z], GO 00:22:08Z. Không S0. Scan 00:43:35Z, 398.683 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 3 file, toàn P3** (smoke log birth 23:44:27Z, quota-recheck birth=mtime 23:44:27Z cùng giây marker — ghi sau gate CLEAR ngay trước smoke, tự khai §0; smoke JSON birth=mtime 23:47:23Z). **G1: 22 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **17 ứng viên ngoài P3**: `round317-t56/o8-webkit/*` birth 23:48:36Z mtime 00:23:44Z (sinh trong G1, mtime sau GO — scan birth/mtime không thấy ghi giữa D1 nếu có; parent/T56 đối chiếu tự khai). **D1: 17 file** = 16 trong thư mục P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER317-ON do watcher T9 tạo 00:02:44Z, conc b/c/d) + **1 ứng viên ngoài P3**: `round317-t9/early-rate317.log` birth 23:39:41Z mtime 00:02:44Z (daemon watcher T9 ghi cờ sampler trong cửa — họ daemon-append, parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** mọi pass trên 0fda70d7 (uptime -s 23:34:48Z); parent/T01 phán số thứ tự. Mọi số đo probe nộp trên boot này.
- **Quota:** không EDQUOT; 28 thư mục profile P3; quota-test OK 23:39:47Z + recheck trước smoke 23:44:27Z. Không prune đợt này.
- **Incidents:** decode chậm bất thường dưới tải cao (smoke first 28,6 s loadPreClick 9,38; long first 29,6 s + rebuild 31,1/45,7 s trượt J + partialFail flush timeout 30 s); bundle giữ Y0EnfW16; phân tích attempt 1 mọi bước; playFalse Δ ph2 ở a/b/d/long tại mép 300 (§10.1) — ghi nguyên, không loại.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round317-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND317_P3_LIMITS.md`, `benchmarks/reverse317/audio-probe-317.mjs`, `apps/web/src/lib/reverseAudio317P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round317-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND317_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
