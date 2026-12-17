# PHASE9_ROUND302_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 302.**
Đợt mở 20:35:51Z 14/12/2026 (FREEZE 22:35Z, hạn cứng 23:35Z). Boot lúc P3 bắt đầu: boot_id `5077fc1e-67ed-435b-a25a-80dbc626946a`, btime 1797274774 = **18:59:34Z** — khác boot #310 `22840421` (btime 18:28:09Z) mà §14.2-301 ghi là boot hiện tại lúc parent đóng 301, và btime 18:59:34Z nằm trong khoảng cửa W1 attempt1 của 301 theo §14.2(o)-301; P3 chỉ báo cáo sự kiện kiểm trực tiếp, đặt `boot.num=311` (khả năng #311) cho cả 6 JSON, parent/T01 phán số thứ tự boot/reboot và đối chiếu nghịch lý thời gian này. Không reboot nào trong lúc P3 đo (boot_id giữ nguyên từ smoke tới scan).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round302-p3/`.
Neo: aggregate 301 §14.2 (k)(n)(q); P3-301 LIMITS. DECODE neo **304** (giữ sau caveat P1-S1 đợt 301), (A) chuỗi **0** (không đạt 21 lần), clamp (i)=1 chuỗi **0**, drift S2 301 = 89/709/562 (xấu 3/3, chuỗi cải thiện 0), sampler BẬT 35.
Tất cả giờ UTC. F tự báo dạng `F-302-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate302.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round302-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-302-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round301-p3` → `round302-p3`, đổi token 301→302 (300 vật lý — giây/Hz/mép 300.x/cửa sổ [270,300]/gop300 — giữ nguyên; diff test/probe kiểm tay chỉ đổi token đợt) rồi sửa tay: (1) `flush-pool302.py` tuple thêm 301, 302 (…300, 301, 302); (2) `r2p302.py` thêm glob `round301-p3`; (3) `final302.py` base N11b n=138 qua đợt 301 (+3 điểm b 2,571, c 2,361, d 2,337; median 2,470, mean 3,150, ĐẠT 126/138 — kiểm lại bằng script trước khi chạy, khớp); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan302.py` cửa 302 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse302/audio-probe-302.mjs` (W1 guard mở rộng, W1_BASES gồm `round302-t4`), `apps/web/src/lib/reverseAudio302P3.test.ts`.
- **Build:** 20:38:00–20:38:59Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–301). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio302P3` 9/9), 20:39:05–20:41:12Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke exit=0:** marker 20:41:21Z, JSON done 20:43:25Z, exit 20:44:25Z. First decode **3.879 ms** (flush 3.402, path partial, framesFed 1387) dưới loadPreClick 1,65; records 2.180, `boot.num=311`.
  **S1 = [20:41:21Z, 20:43:25Z] — THEO MARKER.**
- **Driver:** bắt đầu 20:44:31Z (`setsid nohup`, BOOT_NUM=311), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 20:49:42Z; a OK att1 20:55:19Z; b OK att1 21:00:24Z; c OK att1 21:06:42Z; d OK att1 21:13:31Z, **GO 21:13:31Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [20:43:25Z, 20:44:31Z] (1m06s). D = [20:44:31Z, 21:13:31Z] (29m00s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 20:37:43Z): early-rate long 8/12 + a 5/7 = **13/19 = 68,4% → SAMPLER302-ON 20:55:29Z** (log T9 `round302-t9/early-rate302.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 21:14:09–21:25:23Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 21:25:54Z–~21:29Z, 359.870 file, epoch tính từ ISO bằng `datetime`; stderr file trống (statx lỗi file P1 đã biến mất ghi trong out, §13).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 301 | Đợt 302 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 8, b 6, c 7, d 5, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 8, c 5, d 7, smoke 5); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 68,4%; 1 watcher T9; bao b/c/d) | ON 35 → **36 đề xuất** |
| Drift S2 (clusters/raw/kept) | 89/709/562 | **82/644/532 — tốt 3/3 (clusters −7, raw −65, kept −30)** | cải thiện 0 → **1 đề xuất** |
| N11b | n 138 (median 2,470, mean 3,150, ĐẠT 126/138) | **n 141** (+3 điểm a 1,861, c 3,015, d 2,445; median 2,467, mean 3,135, ĐẠT 129/141) | — |
| J live ph1 | 37/37, 0 trượt | **36/36, 0 trượt** (biên hẹp nhất long 7,880 s) | — |
| J15 | 1.567, phân-biệt-thật 37 | **J15>15 s: 1.594, phân-biệt-thật 37**; J12 1.786/252 | — |
| Clamp (i) | (i)=1 (31 clamp: 30 MEP-TREN-300 + 1 KHAC smoke ph2; replay ph≤270,6 = 20) | **(i)=1 đề xuất** (37 clamp: 36 MEP-TREN-300 + **1 KHAC** smoke ph2; replay ph≤270,6 = 21) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **4/5 nhanh hơn** (long −1.103, a **+347 chậm hơn**, b −598, c −536, d −32 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 29/42 / 40/61 | **27/41 / 39/60** | — |
| DECODE | ứng viên P1-S1 caveat, GIỮ 304 | **ứng viên T56 trong S1 (§13) — parent phán; GIỮ 304 nếu caveat, tăng nếu tính F** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi hai liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 12, a 7, b 8, c 5, d 7, smoke 5** (extract + final + analyze khớp; tổng driver 39 mẫu, 301: 36). First-sound idx: long 143, a 104, b 157, c 173, d 136, smoke 170. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 3188–3189; b 449–450, 1807–1808; d 386–387; smoke 184–185, 493–494). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke**. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 301).
- Decode đầu ph1: long 2.389, a 1.861, b 2.777, c 3.015, d 2.445 ms (smoke 3.879); rebuild max ph1: long 12.319, a 12.691, b 13.421, c 12.479, d 8.089 ms. loadPreClick long 1,68, a 0,72, b 2,42, c 0,84, d 0,66, smoke 1,65. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`) như 291–301; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 35 → 36 đề xuất

Early-rate 13/19 = 68,4% (long 8/12, a 5/7), cờ 20:55:29Z bởi watcher T9 duy nhất (restart 20:37:43Z); conc b/c/d n=49/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,462 (n=33)** (301: +0,491 n=33); flush~busy +0,218, flush~steal −0,114, flush~iowait +0,185, flush~dstate −0,083, flush~disk-await −0,304 (n=33).

## §10.3 N11b — n 138 → 141 (+3 điểm)

**a TÍNH (0,72; 1,861)**, b KHÔNG (2,42; 2,777), **c TÍNH (0,84; 3,015), d TÍNH (0,66; 2,445)**; long không eligible (1,68; 2,389). **n=141, median 2,467, mean 3,135, ĐẠT 129/141** (301: 126/138).

## §10.4 J live / J15

J live ph1 **36/36, 0 trượt**; biên hẹp nhất: long 7,880 s, d 8,110 s, a 8,115 s, c 8,165 s, b 8,474 s. Max decode ph1: long 12.319, a 12.691, b 13.421, c 12.479, d 8.089 ms. **J15>15 s: 1.594 (từ 1.567), phân-biệt-thật 37 (giữ); J12>12 s: 1.786, phân-biệt-thật 252.** Vọt >2×: 375 cặp (9 mới đợt 302: a#1, b#1, c#1/#6, d#1/#4, long#1/#5/#10 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 82/644/532 (301: 89/709/562) — TỐT 3/3

Raw ph1 (FROZEN+MOVING vượt bar): long 242 (233+9), a 142 (139+3), b 80 (73+7), c 77 (71+6), d 103 (96+7). Kept (overBar S2): long 188, a 115, b 70, c 69, d 90. Clusters: long 29, a 15, b 13, c 11, d 14. Raw−kept = 112 mẫu bị lọc lag/stale khỏi over-bar (301: 147). Drift med/p90/max FROZEN: long 0,282/0,513/0,799, a 0,256/0,521/0,640, b 0,209/0,482/0,640, c 0,301/0,480/0,639, d 0,315/0,496/0,640. Clusters −7, raw −65, kept −30 — tốt cả ba số sau xấu 3/3 đợt 301; chuỗi cải thiện 0 → 1 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **27/41**, mọi pha **39/60**. Pool: 445 file (+5); cold n=427 med 2.216 mean 3.097; rebuild n=2.791 med 5.696 mean 5.580; re-decode n=421 med 1.743 mean 2.369; Pearson flush~load1 +0,127, flush~cpu +0,114 (n=4.700). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=1 đề xuất** (37 clamp: long 6, a 5, b 10, c 8, d 3, smoke 5 — 36 MEP-TREN-300.x(iii) + **1 KHAC: smoke ph2 idx 1273 ph=299,3667 dpc=+1 dpo=+2 dpf=0**; replay ph≤270,6 = 21; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán — KHAC đợt này lại ở smoke ph2 như 301). Re-decode **4/5 nhanh hơn** (long −1.103, a **+347 chậm hơn**, b −598, c −536, d −32 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.728, a 3.354, b 3.284, c 3.228, d 3.356, smoke 2.180. ph1: 3.600/2.188/2.149/2.084/2.211/1.038. Sample interval med/max/n>100ms: long 24,8/1.380,5/543; a 20,5/1.709,6/330; b 26,0/1.498,2/327; c 26,8/1.601,6/354; d 18,6/1.431,9/315; smoke 17,8/1.414,6/151. playOk ph1 Δ driver 1.008 (long 299, a 176, b 176, c 178, d 179), smoke 75.

## §11. Đối chiếu / nợ cũ

- (q)-301 giao P3-302 "(A) chuỗi 0/clamp (i)=1/drift xấu 3/3/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi hai, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=1 đề xuất (1 KHAC smoke ph2), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 82/644/532 tốt 3/3 (đảo chiều sau xấu 3/3 đợt 301), chuỗi cải thiện 0 → 1 đề xuất (§10.5); DECODE §13 (ứng viên T56 trong S1, parent phán); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=311 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo (`5077fc1e…`, btime 1797274774); nghịch lý boot so với §14.2-301 ghi ở đầu file, parent/T01 phán.

## §12. Smoke

Marker 20:41:21Z, JSON 20:43:25Z, exit 20:44:25Z. First decode 3.879 ms (flush 3.402/3.879, path partial) dưới loadPreClick 1,65. Records 2.180, ph1 1.038, first-sound idx 170, (A) smoke 5 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên T56 trong S1; parent phán GIỮ 304 hay tính F

- **Cửa:** S1 [20:41:21Z, 20:43:25Z] theo marker, G1 [20:43:25Z, 20:44:31Z] 1m06s, D [20:44:31Z, 21:13:31Z] 29m00s, GO 21:13:31Z. Scan 21:25:54Z, 359.870 file; stderr trống, out ghi statx lỗi file `round302-p1/dist302-runAQ-rep1/__c5-headed-47c5-controller.mjs` đã biến mất giữa find và stat.
- **S1: 3 file** = 2 P3 (smoke log + smoke JSON) + **1 ứng viên T56**: `round302-t56/test-waiter-glob.log` birth 20:40:33Z (trước S1) mtime **20:41:34Z trong S1** — file birth trước cửa, mtime trong cửa (13 s sau marker); P3 không rõ ghi tay hay script/daemon/test của T56 — **báo ứng viên, parent/T56 đối chiếu tự khai và phán F/caveat; DECODE GIỮ 304 chỉ nếu caveat** (họ ứng viên P1-S1 đợt 301: birth trước cửa, mtime trong cửa). **G1: 5 file, toàn P3.** **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER302-ON, conc b/c/d) + **1 daemon-append ứng viên** (`round302-t9/early-rate302.log` birth 20:37:43Z mtime 20:55:29Z — birth trước S1, họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T56 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** khả năng #311 (`5077fc1e…`, btime 18:59:34Z) suốt lúc P3 đo; khác boot #310 `22840421` của §14.2-301 và btime nằm trong cửa W1-301 theo §14.2(o)-301 — P3 không tự phán, parent/T01 đối chiếu (reboot #130? hay btime/boot_id không cùng hệ quy chiếu). Mọi số đo nộp trên boot này.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch 20:44:31Z; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round302-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND302_P3_LIMITS.md`, `benchmarks/reverse302/audio-probe-302.mjs`, `apps/web/src/lib/reverseAudio302P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round302-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND302_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
