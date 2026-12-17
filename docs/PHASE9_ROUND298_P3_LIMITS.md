# PHASE9_ROUND298_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 298.**
Đợt mở 08:35:51Z 14/12/2026 (FREEZE 10:35Z, hạn cứng 11:35Z). Boot mở đợt khả năng **#304** (uptime -s 08:35:08Z, boot_id `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883`, btime 1797237308 — reboot 43 s trước khi đợt mở, sau boot khả năng #303 `ae1de9bb` của aggregate 297; parent/T01 phán số thứ tự). Không reboot nào khác tới lúc nộp (kiểm trực tiếp 09:31Z, boot_id không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round298-p3/`.
Neo: aggregate 297 §14.2 (a)(k)(n)(q); P3-297 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 17 lần), clamp (i)=0 chuỗi **2**, drift S2 297 = 65/558/416 (tốt 2/3, raw bằng).
Tất cả giờ UTC. F tự báo dạng `F-298-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate298.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round298-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-298-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round297-p3` → `round298-p3`, sed 297→298 rồi sửa tay: (1) `flush-pool298.py` tuple thêm lại 297 (…296, 297, 298); (2) `r2p298.py` thêm lại glob `round297-p3`; (3) `final298.py` base N11b n=131 qua đợt 297 (+1 điểm a 2,480; median 2,475, mean 3,190, ĐẠT 119/131 — kiểm lại bằng script: n=131, median 2,475, mean 3,190, ĐẠT 119); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan298.py` cửa 298 (§13; lần sửa regex đầu hỏng cú pháp, đã sửa tay từng dòng + py_compile OK trước khi chạy — scan chạy 1 lần thành công). Kiểm số học diff kit 297↔298: chỉ các thay đổi chủ đích trên.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse298/audio-probe-298.mjs` (W1 guard mở rộng, W1_BASES gồm `round298-t4`), `apps/web/src/lib/reverseAudio298P3.test.ts`. `node --check` + py_compile + bash -n OK.
- **Build:** 08:37:50–08:39:05Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–297). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio298P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 08:41:25Z, JSON done 08:43:27Z, exit 08:44:26Z. First decode **1.906 ms** (flush 1.593, path partial, framesFed 1387) dưới loadPreClick 5,96; records 2.096, `boot.num=304`.
  **S1 = [08:41:25Z, 08:43:27Z] — THEO MARKER.**
- **Driver:** bắt đầu 08:44:33Z trên khả năng #304 (`setsid nohup`, BOOT_NUM=304), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 08:49:46Z; a OK att1 08:57:33Z; b OK att1 09:03:50Z; c OK att1 09:08:53Z; d OK att1 09:15:26Z, **GO 09:15:27Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ (một số pass chạy best-effort sau chờ, loadPreClick ghi trong JSON).
  **G1 = [08:43:27Z, 08:44:33Z] (66 s). D = [08:44:33Z, 09:15:27Z] (30m54s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 8/12 + a 5/7 = **13/19 = 68,4% → SAMPLER298-ON 08:57:41Z** (log T9 `round298-t9/early-rate298.log`); sampler bao b/c/d (conc n=48/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 09:17:24–09:27:54Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1. Mọi output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 09:29:44–09:31:47Z, 347.230 file, epoch tính từ ISO bằng `datetime`; stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 297 | Đợt 298 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 7, c 8, d 7, smoke 3); 1 chuỗi ≥3 ở a; playFalse=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 5, b 4, c 5, d 9, smoke 2); 0 chuỗi ≥3; playFalse ph1=0 mọi pass, b ph2 Δ=6** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 60,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 68,4%; 1 watcher T9; bao b/c/d) | ON 31 → **32 đề xuất** |
| Drift S2 (clusters/raw/kept) | 65/558/416 | **67/548/442 — tốt 1/3 (raw −10; clusters +2, kept +26)** | parent phán |
| N11b | n 131 (median 2,475, mean 3,190, ĐẠT 119/131) | **n 132** (+1 điểm d 2,840; median 2,477, mean 3,188, ĐẠT 120/132) | — |
| J live ph1 | 37/37, 0 trượt | **35/35, 0 trượt** (biên hẹp nhất b 5,899 s) | — |
| J15 | 1.462, phân-biệt-thật 37 | **J15>15 s: 1.488, phân-biệt-thật 37**; J12 1.679/233 | — |
| Clamp (i) | 0 (21 clamp, cả 21 MEP-TREN-300) | **(i)=0 đề xuất** (21 clamp, cả 21 MEP-TREN-300; replay ph≤270,6 = 24) | 2 → **3 đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **5/5 nhanh hơn** (long −869, a −518, b −555, c −866, d −37 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file; PFR records 0 theo probe log) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 28/42 / 38/62 | **26/40 / 35/59** | — |
| DECODE | GIỮ 303 (0 F, ứng viên daemon T9 caveat) | **0 ứng viên ngoài P3/daemon T9 — GIỮ 303 đề xuất** (§13) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 09:31Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười tám liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse ph1=0 (b ph2 Δ=6)

- **RMS=0 sau tiếng đầu: long 9, a 5, b 4, c 5, d 9, smoke 2** (extract + final + analyze khớp; tổng driver 32 mẫu, 297: 41). First-sound idx: long 159, a 139, b 130, c 144, d 112, smoke 104. (B) chuỗi ≥3: **0 chuỗi** (297: 1 ở a; cặp đôi ở long 1195–1196, b 688–689, d 1577–1578). `playFalse` Δ ph1: **0 ở mọi pass**; ph2: **b Δ=6** (hits pf ghi 3 mốc idx 295–297 trong pf298-out, ph 300,4→300,2 — họ mép trên 300), còn lại 0. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 297).
- Decode đầu ph1: long 2.617, a 2.223, b 2.582, c 2.274, d 2.840 ms (smoke 1.906); rebuild max ph1: long 12.308, a 11.608, b 12.251, c 12.356, d 13.100 ms. loadPreClick long 2,68, a 1,84, b 2,30, c 2,49, d 0,26, smoke 5,96. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–297; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse ph1 vẫn về 0; playFalse b ph2 Δ=6 là điểm mới so với 297 (0 cả hai pha), ghi rõ để parent phán.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 31 → 32 đề xuất

Early-rate 13/19 = 68,4% (long 8/12, a 5/7), cờ 08:57:41Z bởi watcher T9 duy nhất; conc b/c/d n=48/49/49, decode có sampler n=32 (tương quan). Tương quan flush~chromeCpu **r=+0,328 (n=32)** (297: +0,387 n=35); flush~dstate +0,218, flush~busy +0,215, flush~iowait +0,239, flush~steal +0,032, flush~disk-await +0,217 (n=32).

## §10.3 N11b — n 131 → 132 (+1 điểm)

**d TÍNH (0,26; 2,840)**, a KHÔNG (1,84; 2,223), b KHÔNG (2,30; 2,582), c KHÔNG (2,49; 2,274); long không eligible (2,68; 2,617). **n=132, median 2,477, mean 3,188, ĐẠT 120/132** (297: 119/131).

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất: b 5,899 s, long 7,926 s, a 8,112 s, d 8,382 s, c 8,462 s. Max decode ph1: long 12.308, a 11.608, b 12.251, c 12.356, d 13.100 ms. **J15>15 s: 1.488 (từ 1.462), phân-biệt-thật 37 (giữ); J12>12 s: 1.679, phân-biệt-thật 233.** Vọt >2×: 336 cặp (9 mới đợt 298: a#1/#4, b#1/#4, c#1, d#1, long#1/#4/#9 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 67/548/442 (297: 65/558/416) — TỐT 1/3

Raw ph1 (FROZEN+MOVING vượt bar): long 199 (193+6), a 58 (51+7), b 144 (139+5), c 78 (76+2), d 69 (66+3). Kept (overBar S2): long 131, a 43, b 137, c 69, d 62. Clusters: long 20, a 10, b 17, c 13, d 7. Raw−kept = 106 mẫu bị lọc lag/stale khỏi over-bar (297: 142). Drift med/p90/max FROZEN: long 0,234/0,496/0,639, a 0,256/0,448/0,640, b 0,267/0,530/0,655, c 0,290/0,463/0,655, d 0,213/0,480/0,607. Clusters +2, raw −10, kept +26 — chỉ tốt 1/3; chuỗi cải thiện là quyền parent phán, P3 chỉ báo số.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **26/40**, mọi pha **35/59**. Pool: 425 file (+5); cold n=407 med 2.227 mean 3.145; rebuild n=2.646 med 5.557 mean 5.501; re-decode n=401 med 1.746 mean 2.404; ph1 n=3.053 med 4.540 mean 5.187. Pearson flush~load1 +0,137, flush~cpu +0,130 (n=4.461). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=0 đề xuất** (21 clamp: long 2, a 2, b 1, c 4, d 3, smoke 9 — cả 21 MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 24; chuỗi 0-(i) 2 → 3 đề xuất, parent phán). Re-decode **5/5 nhanh hơn** (long −869, a −518, b −555, c −866, d −37 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.779, a 3.227, b 3.301, c 3.381, d 3.424, smoke 2.096. ph1: 3.618/2.094/2.180/2.150/2.230/963. Sample interval med/max/n>100ms: long 25,6/2.028,6/517; a 26,5/1.413,7/336; b 24,6/1.520,8/339; c 25,5/1.564,7/333; d 19,7/1.392,8/332; smoke 25,0/1.034,2/139. playOk ph1 Δ driver 1.032 (long 311, a 184, b 182, c 181, d 174), smoke 79.

## §11. Đối chiếu / nợ cũ

- (q)-297 giao P3-298 "(A) chuỗi 0/clamp (i)=0/drift/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười tám, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3 nhưng playFalse b ph2 Δ=6); clamp (i)=0 đề xuất (21 MEP, 0 KHAC), chuỗi 2 → 3 đề xuất (§10.6); drift 67/548/442 tốt 1/3 (§10.5); DECODE §13 (0 ứng viên ngoài P3/daemon T9); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=304 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot mở đợt; không reboot giữa đợt tới lúc nộp.

## §12. Smoke (S1, att1)

Marker 08:41:25Z, JSON 08:43:27Z, exit 08:44:26Z. First decode 1.906 ms (flush 1.593/1.906, path partial) dưới loadPreClick 5,96. Records 2.096, ph1 963, first-sound idx 104, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên ngoài P3/daemon T9; GIỮ 303 đề xuất

- **Cửa:** S1 [08:41:25Z, 08:43:27Z] theo marker, G1 [08:43:27Z, 08:44:33Z] 66 s, D [08:44:33Z, 09:15:27Z] 30m54s, GO 09:15:27Z. Scan 347.230 file lúc 09:29:44Z; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3** (driver log, long log, driver nohup, smoke JSON/log mtime). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER298-ON, conc b/c/d) + **1 daemon T9**: `round298-t9/early-rate298.log` birth 08:37:40Z (trước S1), mtime 08:57:41Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #123 (#303→#304) 08:35:08Z **trước khi đợt mở** 43 s; không reboot nào khác tới lúc nộp (boot_id kiểm trực tiếp 09:31Z không đổi). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 09:15:27Z; W1 chưa mở tới lúc phân tích (09:17:24–09:27:54Z) + scan (xong 09:31:47Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round298-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND298_P3_LIMITS.md`, `benchmarks/reverse298/audio-probe-298.mjs`, `apps/web/src/lib/reverseAudio298P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND298_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
