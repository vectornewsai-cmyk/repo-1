# PHASE9_ROUND304_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 304.**
Đợt mở 02:35:51Z 15/12/2026 (FREEZE 04:35Z, hạn cứng 05:35Z). Boot lúc P3 bắt đầu và suốt lúc đo: boot_id `9657dc45-e658-4513-a30d-6e7c653c7850`, btime 1797293548 = **00:12:28Z 15/12** — khác boot #313 `b1fccf62` của §14.2-303 (reboot khả năng #133, khả năng boot #314; P3 đặt `boot.num=314` cho cả 6 JSON, parent phán số thứ tự). Không reboot nào trong lúc P3 đo (boot_id giữ nguyên từ clone kit tới scan, kiểm lại 03:31:23Z).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round304-p3/`.
Neo: aggregate 303 §14.2(k)(n)(q); P3-303 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 23 lần), clamp (i)=2 chuỗi **0**, drift S2 303 = 76/644/579 (lẫn, chuỗi cải thiện 0), sampler BẬT 37.
Tất cả giờ UTC. F tự báo dạng `F-304-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate304.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round304-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-304-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-303, EDQUOT đợt 303):** ghi thử `quota-test304.txt` **02:37:06Z OK** và kiểm lại ngay trước smoke (append 02:41:02Z OK) — không EDQUOT đợt này.
- **Kit:** copy 27 script `round303-p3` → `round304-p3`, đổi token 303→304 (300 vật lý — giây/Hz/mép 300.x/cửa sổ [270,300]/gop300 — giữ nguyên) rồi sửa tay: (1) `flush-pool304.py` tuple thêm 303, 304 (…302, 303, 304); (2) `r2p304.py` thêm glob `round303-p3`; (3) `final304.py` base N11b n=142 qua đợt 303 (+1 điểm b 2,337; median 2,456, mean 3,130, ĐẠT 130/142 — kiểm lại bằng script trước khi chạy, khớp); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan304.py` cửa 304 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse304/audio-probe-304.mjs` (W1 guard mở rộng, W1_BASES gồm `round304-t4`), `apps/web/src/lib/reverseAudio304P3.test.ts`.
- **Build:** 02:37:26–02:38:42Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–303). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio304P3` 9/9), 02:38:44–02:40:52Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke exit=0 (attempt 1):** marker 02:41:02Z, JSON done 02:43:11Z, exit 02:44:11Z. First decode **2.599 ms** (flush 2.113, path partial, framesFed 1387) dưới loadPreClick 3,08; records 2.103, `boot.num=314`.
  **S1 = [02:41:02Z, 02:43:11Z] — THEO MARKER.**
- **Driver:** bắt đầu 02:44:15Z (`setsid nohup`, BOOT_NUM=314), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 02:49:25Z; a OK att1 02:56:49Z; b OK att1 03:02:08Z; c OK att1 03:08:09Z; d OK att1 03:13:11Z, **GO 03:13:11Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [02:43:11Z, 02:44:15Z] (1m04s). D = [02:44:15Z, 03:13:11Z] (28m56s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 02:37:46Z): early-rate long 6/12 + a 6/8 = **12/20 = 60,0% → SAMPLER304-ON 02:57:02Z** (log T9 `round304-t9/early-rate304.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=49/48/49). P3 không chạy watcher riêng.
- **Phân tích:** 03:15:56–03:29:31Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 03:29:45–03:31:14Z, 366.063 file, epoch tính từ ISO bằng `datetime`; stderr file trống (statx lỗi file P1 headed-parity đã biến mất ghi trong out, §13).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 303 | Đợt 304 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 8, b 7, c 4, d 5, smoke 3); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 7, b 5, c 4, d 7, smoke 1); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 44,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 60,0%; 1 watcher T9; bao b/c/d) | ON 37 → **38 đề xuất** |
| Drift S2 (clusters/raw/kept) | 76/644/579 | **77/620/529 — lẫn (clusters +1 xấu, raw −24 tốt, kept −50 tốt)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 142 (median 2,456, mean 3,130, ĐẠT 130/142) | **n 144** (+2 điểm b 2,981, c 1,946; median 2,456, mean 3,120, ĐẠT 132/144) | — |
| J live ph1 | 34/34, 0 trượt | **36/36, 0 trượt** (biên hẹp nhất long 7,171 s) | — |
| J15 | 1.620, phân-biệt-thật 37 | **J15>15 s: 1.646, phân-biệt-thật 37**; J12 1.838/264 | — |
| Clamp (i) | (i)=2 (23 clamp: 21 MEP-TREN-300 + 2 KHAC c ph1 + long ph2; replay ph≤270,6 = 21) | **(i)=0 đề xuất** (36 clamp: **36 MEP-TREN-300 + 0 KHAC**; replay ph≤270,6 = 18) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **4/5 nhanh hơn** (long −995, a **+719 chậm hơn**, b −955, c −444, d −578 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 23/39 / 34/60 | **27/41 / 39/59** | — |
| DECODE | 0 ứng viên mọi cửa, GIỮ 304 | **ứng viên P1 trong S1 (§13) — parent quyết GIỮ 304 hay +1** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi bốn liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 6, a 7, b 5, c 4, d 7, smoke 1** (extract + final + analyze khớp; tổng driver 29 mẫu, 303: 33). First-sound idx: long 124, a 104, b 157, c 122, d 143, smoke 161. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 2217–2218, a 347–348, d 461–462). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke**. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 303).
- Decode đầu ph1: long 2.851, a 1.779, b 2.981, c 1.946, d 2.177 ms (smoke 2.599); rebuild max ph1: long 11.233, a 12.937, b 12.393, c 12.517, d 13.136 ms. loadPreClick long 2,66, a 1,32, b 0,48, c 0,68, d 1,47, smoke 3,08. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`) như 291–303; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 37 → 38 đề xuất

Early-rate 12/20 = 60,0% (long 6/12, a 6/8), cờ 02:57:02Z bởi watcher T9 duy nhất (restart 02:37:46Z, log đối chiếu trực tiếp khớp driver P3: pass a OK 02:56:49Z); conc b/c/d n=49/48/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,403 (n=33)** (303: +0,508 n=34); flush~busy +0,262, flush~steal −0,125, flush~iowait +0,183, flush~dstate +0,223, flush~disk-await −0,204 (n=33).

## §10.3 N11b — n 142 → 144 (+2 điểm)

a KHÔNG (1,32; 1,779), **b TÍNH (0,48; 2,981)**, **c TÍNH (0,68; 1,946)**, d KHÔNG (1,47; 2,177); long không eligible (2,66; 2,851). **n=144, median 2,456, mean 3,120, ĐẠT 132/144** (303: 130/142).

## §10.4 J live / J15

J live ph1 **36/36, 0 trượt**; biên hẹp nhất: long 7,171 s, a 7,897 s, d 8,111 s, c 8,318 s, b 8,485 s. Max decode ph1: long 11.233, a 12.937, b 12.393, c 12.517, d 13.136 ms. **J15>15 s: 1.646 (từ 1.620), phân-biệt-thật 37 (giữ); J12>12 s: 1.838, phân-biệt-thật 264.** Vọt >2×: 394 cặp (10 mới đợt 304: a#1/#6, b#1/#6, c#1, d#1/#4, long#1/#4/#8 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 77/620/529 (303: 76/644/579) — LẪN, không tốt 3/3

Raw ph1 (FROZEN+MOVING vượt bar): long 136 (128+8), a 104 (97+7), b 83 (80+3), c 155 (147+8), d 142 (134+8). Kept (overBar S2): long 87, a 91, b 73, c 153, d 125. Clusters: long 10, a 20, b 13, c 15, d 19. Raw−kept = 91 mẫu bị lọc lag/stale khỏi over-bar (303: 65). Drift med/p90/max FROZEN: long 0,215/0,463/0,895, a 0,290/0,496/0,674, b 0,301/0,463/0,640, c 0,266/0,574/0,995, d 0,290/0,529/0,688. Clusters +1 (xấu), raw −24 (tốt), kept −50 (tốt) — chuỗi cải thiện GIỮ 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **27/41**, mọi pha **39/59**. Pool: 455 file (+5); cold n=437 med 2.203 mean 3.074; rebuild n=2.861 med 5.734 mean 5.622; re-decode n=431 med 1.716 mean 2.350; Pearson flush~load1 +0,121, flush~cpu +0,106 (n=4.819). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=0 đề xuất** (36 clamp: long 8, a 1, b 2, c 8, d 9, smoke 8 — **36 MEP-TREN-300.x(iii) + 0 KHAC**; replay ph≤270,6 = 18; chuỗi 0-(i) 0 → 1 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **4/5 nhanh hơn** (long −995, a +719 chậm hơn, b −955, c −444, d −578 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.739, a 3.309, b 3.257, c 3.249, d 3.337, smoke 2.103. ph1: 3.603/2.106/2.086/2.164/2.173/961. Sample interval med/max/n>100ms: long 25,5/1.115,6/541; a 27,6/2.350,4/349; b 29,7/1.364,7/348; c 25,1/1.250,4/354; d 21,6/1.639,4/332; smoke 15,0/1.454,6/156. playOk ph1 Δ driver 1.027 (long 302, a 177, b 178, c 187, d 183), smoke 82.

## §11. Đối chiếu / nợ cũ

- (q)-303 giao P3-304 "(A) chuỗi 0/clamp (i)=2/drift lẫn/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi bốn, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=0 đề xuất (0 KHAC), chuỗi 0-(i) 0 → 1 đề xuất (§10.6); drift 77/620/529 lẫn (clusters xấu/raw+kept tốt), chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 (ứng viên P1-S1, parent quyết); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota kiểm trước smoke OK (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=314 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo (`9657dc45…`, btime 1797293548); parent phán số thứ tự boot/reboot.

## §12. Smoke

Marker 02:41:02Z, JSON 02:43:11Z, exit 02:44:11Z (attempt 1). First decode 2.599 ms (flush 2.113/2.599, path partial) dưới loadPreClick 3,08. Records 2.103, ph1 961, first-sound idx 161, (A) smoke 1 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên P1 trong S1; parent quyết GIỮ 304 hay +1

- **Cửa:** S1 [02:41:02Z, 02:43:11Z] theo marker, G1 [02:43:11Z, 02:44:15Z] 1m04s, D [02:44:15Z, 03:13:11Z] 28m56s, GO 03:13:11Z. Scan 03:29:45Z, 366.063 file; stderr trống, out ghi statx lỗi file `round304-p1/headed-parity-main/shaky720__none.rgb` đã biến mất giữa find và stat.
- **S1: 22 file** = 3 P3 (smoke log birth 02:41:02Z, smoke JSON, quota-test304.txt mtime 02:41:02Z do kiểm quota ngay trước smoke) + **19 file P1 ứng viên ghi-trong-cửa**: `round304-p1/test-cjs/stabilizePreview304P1.test.cjs` **birth+mtime 02:41:08Z** (6 s sau marker), 15 file `stabilizePreview{287–303}P1.test.cjs` mtime 02:41:02–02:41:07Z (birth 02:37:22Z), `tests304.log` + `tests304-console.log` mtime 02:41:08Z (birth 02:40:52Z). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER304-ON, conc b/c/d) + **1 daemon-append ứng viên** (`round304-t9/early-rate304.log` birth 02:37:46Z mtime 02:57:02Z — birth trước S1, họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0. **DECODE: P3 không đề xuất GIỮ — ứng viên P1-S1 để parent/T10 đối chiếu tự khai P1 rồi quyết GIỮ 304 hay +1.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** khả năng #314 (`9657dc45…`, btime 00:12:28Z) suốt lúc P3 đo; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot này.
- **Quota:** kiểm trước smoke OK cả hai lần (§0), không EDQUOT.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch 02:44:15Z; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round304-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND304_P3_LIMITS.md`, `benchmarks/reverse304/audio-probe-304.mjs`, `apps/web/src/lib/reverseAudio304P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round304-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND304_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
