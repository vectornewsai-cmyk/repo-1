# PHASE9_ROUND311_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 311.**
Đợt mở sched 05:35:51Z 16/12/2026 (FREEZE 07:35Z, hạn cứng 08:35Z). GO 06:33:09Z, phân tích xong 06:49:40Z (resume sau reboot), scan 06:50:29–06:54:41Z.
Boot đo: `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020` (uptime -s 05:14:59Z) suốt smoke/driver; btime 1797398099 trong cả 6 JSON probe. **Reboot trong lúc phân tích:** boot mới `9fa6ae32-2ca3-4428-b39c-2253dab5e86a` uptime -s 06:41:02Z — analysis chết giữa final311, resume các bước còn lại trên boot mới (số đo probe không đổi, parent/T01 phán số thứ tự boot/reboot).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round311-p3/`.
Neo: aggregate 310 §14.2(k)(n)(q) + §9; P3-310 LIMITS. DECODE neo **304** (parent §14.2-310 GIỮ 304), (A) chuỗi **0** (không đạt 30 lần, a chuỗi 6.158 mẫu), clamp (i)=2 chuỗi 0-(i) **0**, drift S2 310 = 77/648/505 (tốt cả 3, chuỗi cải thiện 2), sampler BẬT 44.
Tất cả giờ UTC. F tự báo dạng `F-311-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate311.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round311-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-311-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Không ghi tự khai nào khác trong cửa (quota recheck §0 ghi ngay trước marker smoke, cùng giây 05:45:14Z và 05:46:24Z — xem §13).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-310): KHÔNG EDQUOT đợt này.** 22 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test311 **05:40:09Z OK** (ghi 1 MB), kiểm lại ngay trước smoke att1 **05:45:14Z OK** và att2 **05:46:24Z OK** (gate CLEAR ngay trước mỗi lần; marker smoke cũng đặt cùng giây).
- **Kit:** copy script `round310-p3` → `round311-p3`, đổi token 310→311 rồi sửa tay: (1) `flush-pool311.py` tuple thêm 311 (giữ 309, 310); (2) `r2p311.py` glob `round310-p3` + `round311-p3`; (3) `final311.py` base N11b n=147 qua đợt 310 (+1 điểm b 2,804; median 2,473, mean 3,178, ĐẠT 134/147); (4) gate/has_w1 20/10 đường (round311-t4); (5) `decode-scan311.py` cửa 311 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 05:40:11Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse311/audio-probe-311.mjs` (W1 guard 10 đường, W1_BASES gồm `round311-t4`), `apps/web/src/lib/reverseAudio311P3.test.ts`.
- **Build:** exit=0 05:41:52Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–310). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio311P3` 9/9), 05:41:56–05:44:22Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 05:44:28Z.
- **Smoke att1 FAIL CDP:** marker 05:45:14Z, probe exit=1 05:45:59Z ("không lấy được CDP targets" sau 45 s chờ, chrome mồ côi D-state — lane kill chrome profile của mình 05:46:19Z, gate CLEAR trước). **Smoke att2 exit=0:** marker 05:46:24Z, JSON done 05:49:24Z, exit 05:50:23Z. First decode **15.270 ms** (flush 10.372, path partial, framesFed 1387) dưới loadPreClick 4,17; records 2.527.
  **S0 = [05:45:14Z, 05:45:59Z] (aborted, theo marker). S1 = [05:46:24Z, 05:49:24Z] — THEO MARKER.**
- **Driver:** bắt đầu 05:50:39Z (`setsid nohup`, boot a3cc344b), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 05:56:08Z; a OK att1 06:05:55Z; b OK att1 06:16:08Z; c OK att1 06:23:58Z; d OK att1 06:33:09Z, **GO 06:33:09Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào, không resume driver. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [05:49:24Z, 05:50:39Z] (1m15s). D1 = [05:50:39Z, 06:33:09Z].** Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **15/20 = 75,0% → SAMPLER311-ON 06:06:02Z** (log T9 `round311-t9/early-rate311.log`, đối chiếu trực tiếp; a 5/8, long 10/12); sampler bao b/c/d (conc n=51/49/50). P3 không chạy watcher riêng.
- **Phân tích:** 06:34:37–06:40:53Z jlive/pf/extract/analyze/drule/r2p exit=0 attempt 1; **reboot 06:41:02Z** (boot 9fa6ae32) giết analysis giữa final311; resume gated final/clamp-scan/flush-pool/dive 06:44:30–06:49:40Z exit=0 mọi bước.
- **DECODE scan:** 06:50:29–06:54:41Z, 382.784 file, epoch từ ISO bằng `datetime`; stderr scan có stat race (file P1 bị xóa giữa scan, ghi ở §13).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 310 | Đợt 311 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 6.166, b 6, c 5, d 5, smoke 3); chuỗi ≥3: a 1 (6.158 mẫu); playFalse Δ=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 5, b 12, c 6, d 5, smoke 3); chuỗi ≥3: 0; playFalse Δ=0 mọi pha** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 65,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 75,0%; 1 watcher T9; bao b/c/d) | ON 44 → **45 đề xuất** |
| Drift S2 (clusters/raw/kept) | 77/648/505 | **69/585/463 — tốt cả 3 (clusters −8, raw −63, kept −42)** | cải thiện 2 → **3 đề xuất** |
| N11b | n 147 (+1 điểm b 2,804) | **n 149 (+2 điểm b 2,601 + d 10,552)** | — |
| J live ph1 | 36 rebuild, 0 trượt | **34 rebuild, 0 trượt** | — |
| J15 | 1.799, phân-biệt-thật 54 | **J15>15 s: 1.823, phân-biệt-thật 54**; J12 2.021/329 | — |
| Clamp (i) | (i)=2 (2 KHAC d+long; replay ph≤270,6 = 26) | **(i)=0 đề xuất** (15 clamp, **toàn MEP-TREN-300, 0 KHAC**; replay ph≤270,6 = 24) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 2/5 nhanh hơn | **4/5 nhanh hơn** (long −1.306, a −498, b −965, d −2.059; c +4.607 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 311) | — |
| Flush ≥6 s ph1 / mọi pha | 26/41 / 40/58 | **21/39 / 34/58** | — |
| DECODE | ứng viên T9 (D1), GIỮ 304 (parent) | **ứng viên T9 mtime trong D1 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 05:40:09Z + recheck 05:45:14Z/05:46:24Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 06:33:09Z, scan xong 06:54:41Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi mốt liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0

- **RMS=0 sau tiếng đầu: long 12, a 5, b 12, c 6, d 5, smoke 3** (extract + final + analyze khớp; tổng driver 40 mẫu, 310: 6.194 — chuỗi đóng băng 6.158 mẫu của a-310 không tái hiện). First-sound idx: long 136, a 169, b 149, c 184, d 414, smoke 389. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: long 2143–2144; b 468–469, 772–773, 1358–1359, 1626–1627, 2172–2173). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 3.105, a 2.423, b 2.601, c 1.653, d 10.552 ms (smoke 15.270); rebuild max ph1: long 12.731, a 10.315, b 12.876, c 8.716, d 7.977 ms. loadPreClick long 2,79, a 2,33, b 0,86, c 1,23, d 0,60, smoke 4,17. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không còn chuỗi ≥3.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 44 → 45 đề xuất

Early-rate 15/20 = 75,0% (a 5/8, long 10/12), cờ 06:06:02Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 06:05:55Z); conc b/c/d n=51/49/50, decode có sampler n=31. Tương quan flush~chromeCpu **r=+0,074 (n=31)** (310: +0,151 n=31); flush~busy −0,435, flush~steal −0,155, flush~iowait −0,433, flush~dstate −0,287, flush~disk-await −0,332 (n=31).

## §10.3 N11b — n 147 → 149 (+2 điểm b, d)

a KHÔNG (2,33; 2.423), **b TÍNH (0,86; 2.601)**, c KHÔNG (1,23; 1.653), **d TÍNH (0,60; 10.552)**; long không eligible (2,79; 3.105). **n=149, median 2,475, mean 3,224, ĐẠT 135/149.**

## §10.4 J live / J15

J live ph1 **34 rebuild, 0 trượt**; biên hẹp nhất: c 6,284 s, b 6,623 s, long 7,962 s, a 7,965 s, d 9,085 s. Max decode ph1 (gồm first): long 12.731, a 10.315, b 12.876, c 8.716, d 10.552 ms. **J15>15 s: 1.823 (từ 1.799), phân-biệt-thật 54; J12>12 s: 2.021, phân-biệt-thật 329.** Vọt >2×: 443 cặp (9 mới đợt 311: a#1/#4, b#1, c#1/#5, d#2/#4, long#1/#6).

## §10.5 Drift S2 — 69/585/463 (310: 77/648/505) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 162 (148+14), a 112 (109+3), b 120 (116+4), c 125 (124+1), d 66 (61+5). Kept (overBar S2): long 108, a 76, b 109, c 125, d 45. Clusters: long 16, a 13, b 15, c 14, d 11. Raw−kept = 122 mẫu bị lọc lag/stale khỏi over-bar (310: 143). Drift med/max ph1: long 0,134/1,534, a 0,154/0,618, b 0,142/0,928, c 0,137/0,707, d 0,165/1,152. Clusters −8, raw −63, kept −42 — tốt cả ba, chuỗi cải thiện 2 → 3 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **21/39**, mọi pha **34/58**. Pool: 490 file (+5); cold n=472 med 2.234 mean 3.254; rebuild n=3.098 med 5.828 mean 5.770; re-decode n=466 med 1.770 mean 2.562; Pearson flush~load1 +0,163, flush~cpu +0,097 (n=5.221). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=0 đề xuất** (15 clamp toàn MEP-TREN-300: a 3 (1 ph1 + 2 ph2), b 6 (3 ph1 + 3 ph2), long 6 (3 ph1 + 3 ph2), c 0, d 0, smoke 0; **0 KHAC**; replay ph≤270,6 = 24; chuỗi 0-(i) 0 → 1 đề xuất theo tiền lệ đợt sạch đầu tiên sau khi đứt tính lại từ 1, parent phán). Re-decode **4/5 nhanh hơn** (long −1.306, a −498, b −965, d −2.059, c +4.607 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.857, a 3.298, b 3.398, c 3.544, d 3.463, smoke 2.527. ph1: long 3.641, a 2.140, b 2.217, c 2.356, d 2.321, smoke 1.220. playOk ph1 Δ driver 961 (long 290, a 175, b 170, c 176, d 150), smoke 66.

## §11. Đối chiếu / nợ cũ

- (q)-310 giao P3-311 "(A) chuỗi 0/clamp (i)=2/drift tốt/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần ba mươi mốt, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0); clamp (i)=0 đề xuất (15 MEP, 0 KHAC), chuỗi 0-(i) 0 → 1 đề xuất (§10.6); drift 69/585/463 tốt cả 3, chuỗi cải thiện 2 → 3 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Quota: kiểm trước smoke OK cả hai attempt, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng (thêm S0 aborted smoke att1). boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo a3cc344b mọi pass) — parent phán số thứ tự boot/reboot.
- **Reboot quanh đợt:** một reboot **sau GO, trong phân tích** 06:41:02Z (boot a3cc344b → 9fa6ae32); smoke/driver trọn trên a3cc344b, không resume driver; analysis resume gated trên boot mới, không mất số đo.

## §12. Smoke

Att1: marker 05:45:14Z, exit=1 05:45:59Z (CDP targets không lên, chrome mồ côi đã kill). Att2: marker 05:46:24Z, JSON 05:49:24Z, exit=0 05:50:23Z. First decode 15.270 ms (flush 10.372/15.270, path partial) dưới loadPreClick 4,17. Records 2.527, ph1 1.220, first-sound idx 389, (A) smoke 3 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9 (D1); đề xuất GIỮ 304

- **Cửa:** S0 [05:45:14Z, 05:45:59Z] aborted theo marker, S1 [05:46:24Z, 05:49:24Z] theo marker, G1 [05:49:24Z, 05:50:39Z] 1m15s, D1 [05:50:39Z, 06:33:09Z], GO 06:33:09Z. Không D2. Scan 06:50:29Z, 382.784 file; stderr scan: stat race một số file `round311-p1/headed-parity-main/*.rgb` bị xóa giữa scan (không thuộc cửa DECODE, chỉ ghi nhận).
- **S0: 1 file, toàn P3** (smoke log birth 05:45:14Z). **S1: 2 file, toàn P3** (smoke JSON birth=mtime 05:49:24Z, quota-test311.txt mtime 05:46:24Z — recheck quota của chính lane ghi ngay trước marker att2, gate CLEAR trước ghi, cùng giây với marker; tự khai). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 16 file** = 15 P3 (driver log, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER311-ON, conc b/c/d) + **1 T9 mtime trong D1**: `round311-t9/early-rate311.log` birth 05:40:01Z mtime 06:06:02Z (daemon watcher T9 ghi cờ sampler trong cửa; parent/T9 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** đo a3cc344b (uptime -s 05:14:59Z) suốt smoke/driver; reboot 06:41:02Z sang 9fa6ae32 trong phân tích; parent/T01 phán số thứ tự. Mọi số đo probe nộp trên a3cc344b.
- **Quota:** không EDQUOT; 22 thư mục profile P3; quota-test OK 05:40:09Z + recheck trước smoke 05:45:14Z và 05:46:24Z. Không prune đợt này.
- **Incidents:** smoke att1 CDP fail + chrome mồ côi D-state (đã kill, att2 sạch); tải cao smoke/d first decode (15.270/10.552 ms, d cho điểm N11b xấu 10,552); reboot giữa analysis (resume gated, không mất bước); flush-pool phân tích chậm (06:44:31–06:49:36Z) do tải, vẫn trước FREEZE.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước (resume sau reboot vẫn gate từng bước). Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S0, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S0). **Ứng viên tự báo: không có** (quota recheck cùng giây marker đã tự khai §13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round311-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND311_P3_LIMITS.md`, `benchmarks/reverse311/audio-probe-311.mjs`, `apps/web/src/lib/reverseAudio311P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round311-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND311_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
