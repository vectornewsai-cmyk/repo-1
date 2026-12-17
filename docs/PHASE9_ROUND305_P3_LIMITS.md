# PHASE9_ROUND305_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 305.**
Đợt mở sched 05:35:51Z 15/12/2026 (FREEZE 07:35Z, hạn cứng 08:35Z). Boot lúc P3 bắt đầu và suốt lúc đo: boot_id `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7`, btime 1797312466 = **05:27:46Z 15/12** — boot mới sau #314 `9657dc45` của §14.2-304 (khả năng boot #315/reboot #134; P3 đặt `boot.num=315` cho cả 6 JSON, parent phán số thứ tự). Không reboot trong lúc P3 đo (boot_id giữ nguyên clone kit→scan, kiểm lại 07:31:13Z).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round305-p3/`.
Neo: aggregate 304 §14.2(k)(n)(q); P3-304 LIMITS. DECODE neo **305** (304 GIỮ, ứng viên P1-S1 caveat), (A) chuỗi **0** (không đạt 24 lần), clamp (i)=0 chuỗi **1**, drift S2 304 = 77/620/529 (lẫn, chuỗi cải thiện 0), sampler BẬT 38.
Tất cả giờ UTC. F tự báo dạng `F-305-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate305.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round305-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-305-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-304):** ghi thử `quota-test305.txt` **05:39:18Z OK** và kiểm lại ngay trước smoke (append 05:44:29Z OK) — không EDQUOT đợt này.
- **Kit:** copy 27 script `round304-p3` → `round305-p3`, đổi token 304→305 (300 vật lý giữ nguyên) rồi sửa tay: (1) `flush-pool305.py` tuple thêm 304, 305; (2) `r2p305.py` thêm glob `round304-p3`; (3) `final305.py` base N11b n=144 qua đợt 304 (+2 điểm b 2,981, c 1,946; median 2,456, mean 3,120 — kiểm lại bằng script, khớp); (4) gate/has_w1 20/10 đường; (5) `decode-scan305.py` cửa 305 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse305/audio-probe-305.mjs` (W1 guard 10 đường, W1_BASES gồm `round305-t4`), `apps/web/src/lib/reverseAudio305P3.test.ts`.
- **Build:** exit=0 05:41:44Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–304). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio305P3` 9/9), 05:41:51–05:44:17Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke exit=0 (attempt 1):** marker 05:44:29Z, JSON done 05:47:23Z, exit 05:48:22Z. First decode **4.113 ms** (flush 3.597, path partial, framesFed 1387) dưới loadPreClick 3,79; records 2.168, `boot.num=315`.
  **S1 = [05:44:29Z, 05:47:23Z] — THEO MARKER.**
- **Driver:** bắt đầu 05:48:26Z (`setsid nohup`, BOOT_NUM=315), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 05:54:07Z; a OK att1 06:29:06Z (chờ load 900 s + GOOD2, best-effort); b OK att1 06:41:51Z; c OK att1 06:54:29Z; d OK att1 07:04:33Z, **GO 07:04:34Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [05:47:23Z, 05:48:26Z] (1m03s). D = [05:48:26Z, 07:04:34Z] (1h16m08s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 05:40:05Z): early-rate long 8/11 + a 5/6 = **13/17 = 76,5% → SAMPLER305-ON 06:29:08Z** (log T9 `round305-t9/early-rate305.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=60/62/64). P3 không chạy watcher riêng.
- **Phân tích:** 07:05:15–07:28:00Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 07:28:27–07:30:58Z, 368.850 file, epoch từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 304 | Đợt 305 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 7, b 5, c 4, d 7, smoke 1); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 5, c 4, d 7, smoke 3); 0 chuỗi ≥3; playFalse Δ≠0 (long ph1 Δ=2, a ph2 Δ=3)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 60,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 76,5%; 1 watcher T9; bao b/c/d) | ON 38 → **39 đề xuất** |
| Drift S2 (clusters/raw/kept) | 77/620/529 | **120/1.102/829 — xấu cả 3 (clusters +43, raw +482, kept +300)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 144 (median 2,456, mean 3,120, ĐẠT 132/144) | **n 146** (+2 điểm b 10,165, d 4,932; median 2,470, mean 3,181, ĐẠT 133/146) | — |
| J live ph1 | 36/36, 0 trượt | **32 rebuild, 1 trượt** (d rebuild#2 decode 63,399 s, demux 51,215 s) | — |
| J15 | 1.646, phân-biệt-thật 37 | **J15>15 s: 1.673, phân-biệt-thật 41**; J12 1.866/282 | — |
| Clamp (i) | (i)=0 (36 clamp toàn MEP-TREN-300; replay ph≤270,6 = 18) | **(i)=1 đề xuất** (5 clamp: 4 MEP-TREN-300 + **1 KHAC c ph2**; replay ph≤270,6 = 13) | 1 → **0 đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −40, a −15.171, b −438, c −6.827, d −2.312 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file) | — |
| Demux >900 ms (pool) | 93 | **95** (+2 mới: a rebuild 1.190, d rebuild 51.215) | — |
| Flush ≥6 s ph1 / mọi pha | 27/41 / 39/59 | **30/37 / 44/58** | — |
| DECODE | ứng viên P1-S1 caveat, GIỮ 304 | **0 ứng viên lane khác mọi cửa trừ daemon/biên (§13) — đề xuất GIỮ 305** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi lăm liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ≠0

- **RMS=0 sau tiếng đầu: long 12, a 7, b 5, c 4, d 7, smoke 3** (extract + final + analyze khớp; tổng driver 35 mẫu, 304: 29). First-sound idx: long 244, a 460, b 363, c 278, d 237, smoke 233. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 1133–1134, a 1711–1712, d 860–861). `playFalse` Δ: **long ph1 Δ=2, a ph2 Δ=3**; còn lại 0 (b/c/d/smoke cả hai pha, long ph2, a ph1). `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 4.570, a 17.998, b 10.165, c 10.819, d 4.932 ms (smoke 4.113); rebuild max ph1: long 15.196, a 18.088, b 15.148, c 14.572, d **63.399** ms. loadPreClick long 6,93, a 4,17, b 1,00, c 1,58, d 1,18, smoke 3,79 (load cao bất thường đợt này — a chờ load hết 900 s + GOOD2 mới launch best-effort). **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 rời rạc vẫn còn ở mọi pass và playFalse Δ≠0 trở lại nên (A) không đạt theo thước hiện hành.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 38 → 39 đề xuất

Early-rate 13/17 = 76,5% (long 8/11, a 5/6), cờ 06:29:08Z bởi watcher T9 duy nhất (restart 05:40:05Z, log đối chiếu trực tiếp khớp driver P3: pass a OK 06:29:06Z); conc b/c/d n=60/62/64, decode có sampler n=32. Tương quan flush~chromeCpu **r=+0,063 (n=32)** (304: +0,403 n=33); flush~busy +0,207, flush~steal +0,350, flush~iowait +0,168, flush~dstate −0,005, flush~disk-await +0,366 (n=32).

## §10.3 N11b — n 144 → 146 (+2 điểm)

a KHÔNG (4,17; 17,998), **b TÍNH (1,00; 10,165)**, c KHÔNG (1,58; 10,819), **d TÍNH (1,18; 4,932)**; long không eligible (6,93; 4,570). **n=146, median 2,470, mean 3,181, ĐẠT 133/146** (304: 132/144).

## §10.4 J live / J15

J live ph1 **32 rebuild, 1 trượt** — d rebuild#2 decode 63,399 s preload 25 s (demux 51,215 s, kỷ lục pool; biên −38,399 s); biên hẹp nhất còn lại: a 5,985 s, long 6,616 s, b 8,881 s, c 10,428 s. Max decode ph1: long 15.196, a 18.088, b 15.148, c 14.572, d 63.399 ms. **J15>15 s: 1.673 (từ 1.646), phân-biệt-thật 41; J12>12 s: 1.866, phân-biệt-thật 282.** Vọt >2×: 398 cặp (4 mới đợt 305: a#5, d#2, long#5/#10).

## §10.5 Drift S2 — 120/1.102/829 (304: 77/620/529) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 212 (199+13), a 246 (239+7), b 270 (253+17), c 228 (210+18), d 146 (134+12). Kept (overBar S2): long 171, a 180, b 185, c 190, d 103. Clusters: long 28, a 24, b 24, c 24, d 20. Raw−kept = 273 mẫu bị lọc lag/stale khỏi over-bar (304: 91). Drift med/max trong khung dive: long 0,200/0,733, a 0,267/0,604, b 0,322/1,544, c 0,281/1,656, d 0,256/0,670. Clusters +43, raw +482, kept +300 — xấu cả ba, chuỗi cải thiện GIỮ 0 là đề xuất, parent phán (load cao đợt này ghi nhận ở §10.1, không đo lại chọn lọc).

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **30/37**, mọi pha **44/58**. Pool: 460 file (+5); cold n=442 med 2.225 mean 3.140; rebuild n=2.893 med 5.773 mean 5.673; re-decode n=436 med 1.744 mean 2.369; Pearson flush~load1 +0,139, flush~cpu +0,106 (n=4.877). Demux >900: **+2 mới (a rebuild 1.190, d rebuild 51.215), pool 93 → 95**. Clamp **(i)=1 đề xuất** (5 clamp: long 0, a 2, b 0, c 1, d 2, smoke 0 — 4 MEP-TREN-300.x(iii) + **1 KHAC c ph2 idx 2519 ph=298,433**; replay ph≤270,6 = 13; chuỗi 0-(i) 1 → 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **5/5 nhanh hơn** (long −40, a −15.171, b −438, c −6.827, d −2.312 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.658, a 3.332, b 3.762, c 3.410, d 3.761, smoke 2.168. ph1: long 3.512, a 2.091, b 2.602, c 2.220, d 2.614, smoke 967. playOk ph1 Δ driver 869 (long 276, a 147, b 151, c 147, d 148), smoke 67.

## §11. Đối chiếu / nợ cũ

- (q)-304 giao P3-305 "(A) chuỗi 0/clamp (i)=0/drift lẫn/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi lăm, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ≠0 long/a); clamp (i)=1 đề xuất (1 KHAC c ph2), chuỗi 0-(i) 1 → 0 đề xuất (§10.6); drift 120/1.102/829 xấu cả 3, chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 305; mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota kiểm trước smoke OK (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=315 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo (`ac2d010b…`, btime 1797312466); parent phán số thứ tự boot/reboot.

## §12. Smoke

Marker 05:44:29Z, JSON 05:47:23Z, exit 05:48:22Z (attempt 1). First decode 4.113 ms (flush 3.597/4.113, path partial) dưới loadPreClick 3,79. Records 2.168, ph1 967, first-sound idx 233, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên lane khác; đề xuất GIỮ 305

- **Cửa:** S1 [05:44:29Z, 05:47:23Z] theo marker, G1 [05:47:23Z, 05:48:26Z] 1m03s, D [05:48:26Z, 07:04:34Z] 1h16m08s, GO 07:04:34Z. Scan 07:28:27Z, 368.850 file; stderr trống.
- **S1: 3 file, toàn P3** (smoke log birth 05:44:29Z, smoke JSON, quota-test305.txt mtime 05:44:29Z do kiểm quota ngay trước smoke). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log). **D: 21 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER305-ON, conc b/c/d) + 3 daemon birefnet (`round265-t9/autotrigger-live/…/birefnet-fired-ac2d010b.flag` + `birefnet-trigger.log` birth 06:15:01Z, `birefnet-out.mov` birth 06:20:17Z — daemon tự kích, họ daemon-append, tiền lệ 0 F; parent quyết) + 1 daemon-append T9 `early-rate305.log` birth 05:40:05Z trước S1 mtime 06:29:08Z trong D (họ daemon-append, tiền lệ 0 F) + 1 file biên T4 `postboot-t4-305-gate0wait-i1-110.log` birth+mtime 07:04:34Z đúng giây GO (biên, parent/T4 đối chiếu). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0. **DECODE: đề xuất GIỮ 305.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** khả năng #315 (`ac2d010b…`, btime 05:27:46Z) suốt lúc P3 đo; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot này.
- **Quota:** kiểm trước smoke OK cả hai lần (§0), không EDQUOT.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch 05:48:26Z; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round305-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND305_P3_LIMITS.md`, `benchmarks/reverse305/audio-probe-305.mjs`, `apps/web/src/lib/reverseAudio305P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round305-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND305_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
