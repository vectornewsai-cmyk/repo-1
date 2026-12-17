# PHASE9_ROUND312_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 312.**
Đợt mở sched 08:35:51Z 16/12/2026 (FREEZE 10:35Z, hạn cứng 11:35Z). GO 09:36:07Z, phân tích xong 09:50:14Z (resume sau reboot), scan 09:53:03–09:56:09Z.
Boot đo: `8be502ea-dd30-44e9-9f03-391b3f9988a2` (uptime -s 08:35:01Z) suốt smoke/driver; btime 1797410101 trong cả 6 JSON probe. **Reboot trong lúc phân tích:** boot mới `fa341ec0-d60d-4487-aa79-e5616dd9c125` uptime -s 09:37:57Z — analysis chết sau analyze312, resume các bước còn lại trên boot mới (số đo probe không đổi, parent/T01 phán số thứ tự boot/reboot).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round312-p3/`.
Neo: aggregate 311 §14.2(k)(n)(q) (40.211 B / ca666ad5) + P3-311 LIMITS. DECODE neo **304** (parent §14.2-311 GIỮ 304), (A) chuỗi **0** (không đạt 31 lần), clamp (i)=0 chuỗi 0-(i) **1**, drift S2 311 = 69/585/463 (tốt cả 3, chuỗi cải thiện 3), sampler BẬT 45 (theo neo brief; §14.2-311 đề xuất 44→45), suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-312-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate312.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round312-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-312-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Không ghi tự khai nào khác trong cửa (quota recheck §0 ghi ngay trước marker smoke, cùng giây 08:44:26Z — xem §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-311): KHÔNG EDQUOT đợt này.** 23 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test312 **08:39:15Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **08:44:26Z OK** (gate CLEAR ngay trước; marker smoke cũng đặt cùng giây).
- **Kit:** copy script `round311-p3` → `round312-p3`, đổi token 311→312 rồi sửa tay: (1) `flush-pool312.py` tuple thêm 311, 312 (giữ …309, 310); (2) `r2p312.py` glob thêm `round311-p3` (giữ `round312-p3`); (3) `final312.py` base N11b n=149 qua đợt 311 (+2 điểm b 2,601 + d 10,552; median 2,475, mean 3,224, ĐẠT 135/149); (4) gate/has_w1 20/10 đường (round312-t4); (5) `decode-scan312.py` cửa 312 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 08:39:06Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse312/audio-probe-312.mjs` (W1 guard 10 đường, W1_BASES gồm `round312-t4`), `apps/web/src/lib/reverseAudio312P3.test.ts`.
- **Build:** exit=0 08:41:55Z, bundle **ĐỔI `index-DsQD9ZZ3.js`** (311: `index-Dv4FYc5Y.js`), md5 `6e67c686b99102953c6ba441754b7104`, 1.863.699 B (311: 1.863.604 B, +95 B). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio312P3` 9/9), 08:42:00–08:44:16Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 08:44:21Z.
- **Smoke att1 exit=0 (không cần att2):** marker 08:44:26Z, JSON done 08:46:47Z, exit 08:47:46Z. First decode **11.499 ms** (flush 10.915, path partial, framesFed 1387) dưới loadPreClick 6,07; records 2.201.
  **S1 = [08:44:26Z, 08:46:47Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 08:48:05Z (`setsid nohup`, boot 8be502ea), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 08:53:49Z; a OK att1 09:12:48Z (chờ load trip 09:07:20Z); b OK att1 09:20:15Z; c OK att1 09:28:09Z; d OK att1 09:36:07Z, **GO 09:36:07Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume driver. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [08:46:47Z, 08:48:05Z] (1m18s). D1 = [08:48:05Z, 09:36:07Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **13/17 = 76,5% → SAMPLER312-ON 09:12:55Z** (log T9 `round312-t9/early-rate312.log`, đối chiếu trực tiếp; a 4/6, long 9/11); sampler bao b/c/d (conc n=53/53/53). P3 không chạy watcher riêng.
- **Phân tích:** 09:37:08–09:37:11Z jlive/pf/extract/analyze exit=0 attempt 1; **reboot 09:37:57Z** (boot fa341ec0) giết analysis giữa drule312; resume gated drule/r2p/final/clamp-scan/flush-pool/dive 09:39:28–09:50:14Z exit=0 mọi bước (log resume có ký tự `\` thừa trong tên bước do echo của lane — tên file output đúng).
- **DECODE scan:** 09:53:03–09:56:09Z, 385.745 file, epoch từ ISO bằng `datetime`; stderr scan trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 311 | Đợt 312 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 5, b 12, c 6, d 5, smoke 3); chuỗi ≥3: 0; playFalse Δ=0 mọi pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6, b 6, c 7, d 8, smoke 4); chuỗi ≥3: 0; playFalse ph1 Δ=0 mọi pass, ph2 a Δ=3 (2 hits), còn lại 0** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 75,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 76,5%; 1 watcher T9; bao b/c/d) | ON 45 → **46 đề xuất** |
| Drift S2 (clusters/raw/kept) | 69/585/463 | **100/881/653 — xấu cả 3 (clusters +31, raw +296, kept +190)** | cải thiện 3 → **0 đề xuất** |
| N11b | n 149 (+2 điểm b, d) | **n 149 GIỮ (0 điểm mới — loadPreClick mọi pass ≥2,12)** | — |
| J live ph1 | 34 rebuild, 0 trượt | **34 rebuild, 0 trượt** | — |
| J15 | 1.823, phân-biệt-thật 54 | **J15>15 s: 1.851, phân-biệt-thật 64**; J12 2.051/350 | — |
| Clamp (i) | (i)=0 (15 clamp toàn MEP-TREN-300, 0 KHAC; replay ph≤270,6 = 24) | **(i)=1 đề xuất** (10 clamp: 9 MEP-TREN-300 + **1 KHAC long ph2**; replay ph≤270,6 = 13) | 1 → **0 đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **4/5 nhanh hơn** (a −1.623, b −94, c −84, d −1.705; long +1.207 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 312) | — |
| Flush ≥6 s ph1 / mọi pha | 21/39 / 34/58 | **31/39 / 44/61** | — |
| DECODE | ứng viên T9 (D1), GIỮ 304 (parent) | **ứng viên T9 mtime trong D1 + T4 log trong G1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 08:39:15Z + recheck 08:44:26Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 09:36:07Z, scan xong 09:56:09Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi hai liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse ph1 Δ=0 / ph2 a Δ=3

- **RMS=0 sau tiếng đầu: long 12, a 6, b 6, c 7, d 8, smoke 4** (extract + final + analyze khớp; tổng driver 39 mẫu). First-sound idx: long 177, a 218, b 170, c 175, d 179, smoke 231. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 1816–1817; c 426–427; d 2146–2147; smoke 468–469). `playFalse` Δ: **ph1 0 mọi pass + smoke; ph2 a Δ=3 (hits tại 2 record), b/c/d/long/smoke ph2 Δ=0**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 4.291, a 4.949, b 4.178, c 3.582, d 4.684 ms (smoke 11.499); rebuild max ph1: long 16.437, a 14.654, b 14.709, c 16.835, d 15.895 ms. loadPreClick long 1,56, a 3,44, b 3,49, c 2,38, d 2,12, smoke 6,07 (tải cao suốt đợt — pass a phải chờ load trip tới 09:07:20Z, loadPreClick lúc click vẫn 3,44). **Bundle đổi** DsQD9ZZ3 (md5 `6e67c686…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 45 → 46 đề xuất

Early-rate 13/17 = 76,5% (a 4/6, long 9/11), cờ 09:12:55Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 09:12:48Z); conc b/c/d n=53/53/53, decode có sampler n=35. Tương quan flush~chromeCpu **r=+0,177 (n=35)** (311: +0,074 n=31); flush~busy −0,033, flush~steal −0,121, flush~iowait +0,059, flush~dstate +0,226, flush~disk-await +0,174 (n=35).

## §10.3 N11b — n 149 GIỮ (0 điểm mới)

a KHÔNG (3,44; 4.949), b KHÔNG (3,49; 4.178), c KHÔNG (2,38; 3.582), d KHÔNG (2,12; 4.684); long không eligible (1,56; 4.291). **n=149, median 2,475, mean 3,224, ĐẠT 135/149 — giữ nguyên 311** (tải cao, không pass nào loadPreClick <1,2).

## §10.4 J live / J15

J live ph1 **34 rebuild, 0 trượt**; biên hẹp nhất: c 6,395 s, d 6,568 s, long 6,649 s, b 6,602 s, a 7,093 s. Max decode ph1 (gồm first): long 16.437, a 14.654, b 14.709, c 16.835, d 15.895 ms. **J15>15 s: 1.851 (từ 1.823), phân-biệt-thật 64 (từ 54); J12>12 s: 2.051, phân-biệt-thật 350.** Vọt >2×: 448 cặp (5 mới đợt 312: a#4, b#1, c#1/#5, long#10).

## §10.5 Drift S2 — 100/881/653 (311: 69/585/463) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 225 (210+15), a 186 (179+7), b 114 (100+14), c 205 (191+14), d 151 (143+8). Kept (overBar S2): long 129, a 162, b 106, c 156, d 100. Clusters: long 19, a 24, b 18, c 23, d 16. Raw−kept = 228 mẫu bị lọc lag/stale khỏi over-bar (311: 122). Drift med/max ph1: long 0,234/0,850, a 0,290/0,704, b 0,234/2,266, c 0,242/1,860, d 0,223/1,063. Clusters +31, raw +296, kept +190 — xấu cả ba dưới tải cao, chuỗi cải thiện 3 → 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **31/39**, mọi pha **44/61**. Pool: 495 file (+5); cold n=477 med 2.258 mean 3.258; rebuild n=3.132 med 5.874 mean 5.825; re-decode n=471 med 1.793 mean 2.569; Pearson flush~load1 +0,168, flush~cpu +0,096 (n=5.282). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=1 đề xuất** (10 clamp: a 1 ph2, b 2 ph2, c 5 ph2, long 1 ph1 MEP-TREN-300 + **1 ph2 KHAC** (ph=270,367, dpc/dhlr/dpo +1/+1/+1), d 0, smoke 0; replay ph≤270,6 = 13; chuỗi 0-(i) 1 → 0 đề xuất, parent phán). Re-decode **4/5 nhanh hơn** (a −1.623, b −94, c −84, d −1.705, long +1.207 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.571, a 3.216, b 3.366, c 3.366, d 3.296, smoke 2.201. ph1: long 3.397, a 2.063, b 2.172, c 2.110, d 2.169, smoke 1.047. playOk ph1 Δ driver 940 (long 292, a 159, b 156, c 172, d 161), smoke 59.

## §11. Đối chiếu / nợ cũ

- (q)-311 giao P3-312 "mở cửa DECODE theo khuôn (S0/S1/G1/D1/GO, marker round312), quét ứng viên ghi-trong-cửa toàn đợt; đo (A)/clamp/drift; theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch); (A) KHÔNG ĐẠT lần ba mươi hai, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse ph1 Δ=0, ph2 a Δ=3); clamp (i)=1 đề xuất (1 KHAC long ph2), chuỗi 0-(i) 1 → 0 đề xuất (§10.6); drift 100/881/653 xấu cả 3, chuỗi cải thiện 3 → 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9 (D1) + T4 (G1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo 8be502ea mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot quanh đợt:** một reboot **sau GO, trong phân tích** 09:37:57Z (boot 8be502ea → fa341ec0); smoke/driver trọn trên 8be502ea, không resume driver; analysis resume gated trên boot mới, không mất số đo.

## §12. Smoke

Att1: marker 08:44:26Z, JSON 08:46:47Z, exit=0 08:47:46Z. First decode 11.499 ms (flush 10.915/11.499, path partial) dưới loadPreClick 6,07. Records 2.201, ph1 1.047, first-sound idx 231, (A) smoke 4 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9 (D1) + T4 (G1); đề xuất GIỮ 304

- **Cửa:** S1 [08:44:26Z, 08:46:47Z] theo marker, G1 [08:46:47Z, 08:48:05Z] 1m18s, D1 [08:48:05Z, 09:36:07Z], GO 09:36:07Z. Không S0/D2. Scan 09:53:03Z, 385.745 file; stderr scan trống.
- **S1: 3 file, toàn P3** (smoke log birth 08:44:26Z, smoke JSON birth=mtime 08:46:47Z, quota-test312.txt mtime 08:44:26Z — recheck quota của chính lane ghi ngay trước marker, gate CLEAR trước ghi, cùng giây với marker; tự khai). **G1: 6 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log biên) + **1 T4**: `round312-t4/postboot-t4-312-gate0wait-i1-12.log` birth=mtime 08:47:59Z trong G1 (parent/T4 đối chiếu). **D1: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER312-ON, conc b/c/d) + **1 T9 mtime trong D1**: `round312-t9/early-rate312.log` birth 08:40:07Z mtime 09:12:55Z (daemon watcher T9 ghi cờ sampler trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** đo 8be502ea (uptime -s 08:35:01Z) suốt smoke/driver; reboot 09:37:57Z sang fa341ec0 trong phân tích; parent/T01 phán số thứ tự. Mọi số đo probe nộp trên 8be502ea.
- **Quota:** không EDQUOT; 23 thư mục profile P3; quota-test OK 08:39:15Z + recheck trước smoke 08:44:26Z. Không prune đợt này.
- **Incidents:** tải cao suốt đợt (loadPreClick 1,56–6,07; pass a chờ load trip ~13 phút, N11b 0 điểm mới, drift xấu cả 3, flush ≥6 s 31/39 ph1); bundle đổi DsQD9ZZ3 (+95 B so 311); reboot giữa analysis (resume gated, không mất bước); playFalse ph2 a Δ=3 (hits 2 record — số đo, không phải F của lane).
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước (resume sau reboot vẫn gate từng bước). Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round312-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND312_P3_LIMITS.md`, `benchmarks/reverse312/audio-probe-312.mjs`, `apps/web/src/lib/reverseAudio312P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round312-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND312_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
