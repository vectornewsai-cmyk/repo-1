# PHASE9_ROUND315_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 315.**
Đợt mở sched 17:35:51Z 16/12/2026 (FREEZE 19:35Z, hạn cứng 20:35Z). GO 18:18:12Z, phân tích xong 18:35:11Z, scan 18:36:02–18:39:19Z.
Boot đo: toàn bộ smoke/long/a/b/c/d trên `54ee29a0-2f49-45cc-993f-fd5ec29f3704` (uptime -s 17:34:16Z, btime 1797442456 trong JSON); không reboot giữa đợt theo lane này (boot_id không đổi smoke→driver→phân tích).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round315-p3/`.
Neo: aggregate 314 §14.2(k)/(n)/(q) + P3-314 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 34 lần), clamp (i)=2 chuỗi 0-(i) **0**, drift S2 314 = 65/575/361 (lẫn, chuỗi cải thiện 0), sampler BẬT 48, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-315-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate315.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round315-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-315-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 17:42:02Z ngay trước smoke (gate CLEAR trước ghi, cùng giây với marker smoke 17:42:02Z — tự khai §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-314): KHÔNG EDQUOT đợt này.** 26 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test315 **17:38:05Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **17:42:02Z OK** (gate CLEAR ngay trước; marker smoke đặt cùng giây 17:42:02Z).
- **Kit:** copy script `round314-p3` → `round315-p3`, đổi token 314→315 rồi sửa tay: (1) `flush-pool315.py` tuple thêm 314, 315 (giữ …312, 313); (2) `r2p315.py` glob thêm `round314-p3` + `round315-p3` (giữ `round313-p3`); (3) `final315.py` base N11b n=152 qua đợt 314 (+2 điểm a 3,301, c 2,288; median 2,477, mean 3,215, ĐẠT 138/152); (4) gate/has_w1 20/10 đường (round315-t4); (5) `decode-scan315.py` cửa 315 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 17:37:58Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse315/audio-probe-315.mjs` (W1 guard 10 đường, W1_BASES gồm `round315-t4`), `apps/web/src/lib/reverseAudio315P3.test.ts`.
- **Build:** exit=0 17:39:33Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 314). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio315P3` 9/9), 17:39:35–17:41:49Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 17:41:59Z.
- **Smoke att1 exit=0 (không cần att2):** marker 17:42:02Z, JSON done 17:44:20Z, exit 17:45:20Z. First decode **10.289 ms** (flush 9.680, path partial, framesFed 1390) dưới loadPreClick 1,57; records 2.079.
  **S1 = [17:42:02Z, 17:44:20Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 17:45:25Z (`setsid nohup`, boot 54ee29a0), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 17:50:41Z; a OK att1 17:56:59Z; b OK att1 18:04:16Z; c OK att1 18:12:08Z; d OK att1 18:18:12Z, **GO 18:18:12Z**, gỡ cả 4 marker. Tổng long/a/b/c/d att1, không supersede/ghi đè JSON nào, không reboot. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [17:44:20Z, 17:45:25Z] (1m05s). D1 = [17:45:25Z, 18:18:12Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **14/20 = 70,0% → SAMPLER315-ON 17:57:10Z** (log T9 `round315-t9/early-rate315.log`, đối chiếu trực tiếp; long 9/12); sampler bao b/c/d (conc n=49/49/49 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 18:21:50–18:35:11Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước (chậm do tải máy, load1 tới 12,00 lúc 18:28:09Z).
- **DECODE scan:** 18:36:02–18:39:19Z, 394.431 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 314 | Đợt 315 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 4, c 6, d 7, smoke 2); chuỗi ≥3: 0; playFalse Δ=0 mọi pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 8, b 9, c 6, d 6, smoke 2); chuỗi ≥3: 0; playFalse Δ=0 mọi pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 71,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 48 → **49 đề xuất** |
| Drift S2 (clusters/raw/kept) | 65/575/361 | **67/465/407 — lẫn (clusters +2 xấu, raw −110 tốt, kept +46 xấu)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 152 (+2 điểm a 3,301, c 2,288; median 2,477, mean 3,215, ĐẠT 138/152) | **n 154 (+2 điểm c 3,238, d 3,320; median 2,479, mean 3,216, ĐẠT 140/154)** | — |
| J live ph1 | 37 rebuild, 0 trượt | **35 rebuild, 0 trượt** | — |
| J15 | 1.906, phân-biệt-thật 64 | **J15>15 s: 1.930, phân-biệt-thật 64**; J12 2.131/367 | — |
| Clamp (i) | (i)=2 (22 clamp: 20 MEP-TREN-300 + 2 KHAC b ph2 + c ph1; replay ph≤270,6 = 19) | **(i)=4 đề xuất** (27 clamp: 23 MEP-TREN-300 + **4 KHAC b ph2 + c ph1 + d ph2 + smoke ph2**; replay ph≤270,6 = 18) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 2/5 nhanh hơn | **5/5 nhanh hơn** (long −1.567, a −687, b −603, c −1.380, d −1.126 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 315) | — |
| Flush ≥6 s ph1 / mọi pha | 29/42 / 39/61 | **24/40 / 38/60** | — |
| DECODE | ứng viên T9×2 + T4 (D1), GIỮ 304 (parent) | **ứng viên T9×1 (D1, daemon early-rate) — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 17:38:05Z + recheck 17:42:02Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 18:18:12Z, scan xong 18:39:19Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi lăm liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 mọi pha

- **RMS=0 sau tiếng đầu: long 11, a 8, b 9, c 6, d 6, smoke 2** (extract + final + analyze khớp; tổng driver 40 mẫu driver, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 169, a 183, b 167, c 139, d 143, smoke 255. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 754–755; a 457–458, 1888–1889; b 1490–1491, 1998–1999; d 375–376). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 3.497, a 2.805, b 2.271, c 3.238, d 3.320 ms (smoke 10.289); rebuild max ph1: long 12.828, a 10.475, b 12.265, c 11.956, d 6.898 ms. loadPreClick long 3,05, a 2,07, b 2,51, c 0,25, d 1,09, smoke 1,57. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3 và playFalse sạch hoàn toàn.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 48 → 49 đề xuất

Early-rate 14/20 = 70,0% (long 9/12), cờ 17:57:10Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 17:56:59Z); conc b/c/d n=49/49/49, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,432 (n=33)** (314: +0,459 n=34); flush~busy +0,122, flush~steal +0,008, flush~iowait +0,028, flush~dstate −0,212, flush~disk-await −0,364 (n=33).

## §10.3 N11b — n 154 (+2 điểm c, d)

a KHÔNG (2,07; 2.805), b KHÔNG (2,51; 2.271), **c TÍNH (0,25; 3.238)**, **d TÍNH (1,09; 3.320)**; long không eligible (3,05; 3.497). **n=154, median 2,479, mean 3,216, ĐẠT 140/154.**

## §10.4 J live / J15

J live ph1 **35 rebuild, 0 trượt**; biên hẹp nhất: a 8,002 s, d 8,102 s, long 8,211 s, c 8,215 s, b 8,511 s. Max decode ph1 (gồm first): long 12.828, a 10.475, b 12.265, c 11.956, d 6.898 ms. **J15>15 s: 1.930 (từ 1.906), phân-biệt-thật 64 (giữ); J12>12 s: 2.131, phân-biệt-thật 367.** Vọt >2×: 475 cặp (9 mới đợt 315: a#1/#5, b#1/#6, c#1/#4, d#5, long#6/#10).

## §10.5 Drift S2 — 67/465/407 (314: 65/575/361) — LẪN

Raw ph1 (FROZEN+MOVING vượt bar): long 138 (131+7), a 91 (87+4), b 66 (65+1), c 48 (45+3), d 122 (118+4). Kept (overBar S2): long 120, a 76, b 61, c 43, d 107. Clusters: long 19, a 12, b 10, c 7, d 19. Raw−kept = 58 mẫu bị lọc lag/stale khỏi over-bar (314: 214). Drift med/max ph1: long 0,150/0,866, a 0,145/0,654, b 0,162/0,607, c 0,165/1,477, d 0,175/0,966. Clusters +2 (xấu), raw −110 (tốt), kept +46 (xấu) — lẫn, chuỗi cải thiện GIỮ 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **24/40**, mọi pha **38/60**. Pool: 515 file (+10); cold n=492 med 2.262 mean 3.233; rebuild n=3.241 med 5.912 mean 5.863; re-decode n=486 med 1.758 mean 2.541; Pearson flush~load1 +0,163, flush~cpu +0,086 (n=5.464). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=4 đề xuất** (27 clamp: a 7, b 3, c 4, d 1, long 10, smoke 2 — 23 MEP-TREN-300 + **4 KHAC: b ph2 idx 2242 ph=299,567 dpc/dhlr/dpo +1/0/+2; c ph1 idx 940 ph=270,467 dpc/dhlr/dpo +1/+1/+1; d ph2 idx 2452 ph=299,700 dpc/dhlr/dpo +1/0/+2; smoke ph2 idx 1086 ph=299,467 dpc/dhlr/dpo +1/0/+2**; replay ph≤270,6 = 18; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **5/5 nhanh hơn** (long −1.567, a −687, b −603, c −1.380, d −1.126 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.716, a 3.331, b 3.215, c 3.321, d 3.354, smoke 2.079. ph1: long 3.585, a 2.216, b 2.059, c 2.122, d 2.140, smoke 889. playOk ph1 Δ driver 1.010 (long 296, a 177, b 181, c 176, d 180), smoke 72.

## §11. Đối chiếu / nợ cũ

- (q)-314 giao P3-315 "(A) chuỗi 0/clamp (i)=2/drift lẫn/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch, không reboot); (A) KHÔNG ĐẠT lần ba mươi lăm, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 mọi pha); clamp (i)=4 đề xuất (4 KHAC b ph2 + c ph1 + d ph2 + smoke ph2), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 67/465/407 lẫn, chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9×1 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo) — parent phán số thứ tự boot/reboot.
- **Không reboot giữa đợt** theo lane này: boot 54ee29a0 suốt smoke→driver→phân tích.

## §12. Smoke

Att1: marker 17:42:02Z, JSON 17:44:20Z, exit=0 17:45:20Z. First decode 10.289 ms (flush 9.680/10.289, path partial) dưới loadPreClick 1,57. Records 2.079, ph1 889, first-sound idx 255, (A) smoke 2 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9×1 (D1, daemon early-rate); đề xuất GIỮ 304

- **Cửa:** S1 [17:42:02Z, 17:44:20Z] theo marker, G1 [17:44:20Z, 17:45:25Z] 1m05s, D1 [17:45:25Z, 18:18:12Z], GO 18:18:12Z. Không S0/D2. Scan 18:36:02Z, 394.431 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 3 file, toàn P3** (smoke log birth 17:42:02Z, quota-recheck birth=mtime 17:42:02Z cùng giây marker — ghi sau gate CLEAR ngay trước smoke, tự khai §0; smoke JSON birth=mtime 17:44:20Z). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER315-ON, conc b/c/d) + **1 ứng viên ngoài P3**: `round315-t9/early-rate315.log` birth 17:39:09Z mtime 17:57:10Z (daemon watcher T9 ghi cờ sampler trong cửa — họ daemon-append, parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** toàn bộ pass trên 54ee29a0 (uptime -s 17:34:16Z); parent/T01 phán số thứ tự. Mọi số đo probe nộp trên boot này.
- **Quota:** không EDQUOT; 26 thư mục profile P3; quota-test OK 17:38:05Z + recheck trước smoke 17:42:02Z. Không prune đợt này.
- **Incidents:** không reboot, không supersede; bundle giữ Y0EnfW16; phân tích chậm do tải (load1 12,00) nhưng attempt 1 mọi bước; playFalse sạch hoàn toàn; smoke first decode 10.289 ms cao bất thường dưới loadPreClick 1,57 (flush 9.680) — ghi nguyên, không loại.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round315-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND315_P3_LIMITS.md`, `benchmarks/reverse315/audio-probe-315.mjs`, `apps/web/src/lib/reverseAudio315P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round315-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND315_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
