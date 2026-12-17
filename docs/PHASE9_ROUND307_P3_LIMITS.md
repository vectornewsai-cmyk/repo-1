# PHASE9_ROUND307_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 307.**
Đợt mở sched 14:35:51Z 15/12/2026 (FREEZE 16:35Z, hạn cứng 17:35Z). Nộp trước FREEZE (GO 15:57:31Z, phân tích xong 16:20:30Z, scan 16:20:54Z).
Boot: đầu đợt `9d3ee1eb-e967-463f-bba9-25ac317702d7`, uptime -s 12:57:39Z (btime 1797339459; số thứ tự parent phán — boot.num để null trong JSON, không đoán); **reboot giữa driver khi d đang pha 2** → `796822de-8975-4ca2-8c89-70a87a16e152`, uptime -s 15:41:19Z (btime 1797349279). Smoke/long/a/b/c trên boot 9d3ee1eb, d (resume) trên 796822de.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round307-p3/`.
Neo: aggregate 306 §14.2(k)(n)(q); P3-306 LIMITS. DECODE neo **304** (parent §14.2(n)-306 GIỮ 304, ứng viên daemon-append caveat), (A) chuỗi **0** (không đạt 26 lần), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 306 = 145/1.322/975 (xấu cả 3, chuỗi cải thiện 0), sampler BẬT 40.
Tất cả giờ UTC. F tự báo dạng `F-307-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate307.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round307-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver/resume đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ; marker stale sau reboot được resume đặt lại 15:44:42Z sau khi kiểm W1 CLEAR 10 đường `|| exit 1`). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver/resume nohup (`driver-307-nohup.out`, `resume-307-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Một ghi tự khai trong cửa D1: `run-resume307-d.sh` birth 15:44:31Z (sed từ run-resume307.sh, chỉ pass d, sau kiểm W1 CLEAR) — file P3, trong scan.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-306): KHÔNG EDQUOT đợt này.** 18 thư mục `~/workspace/tmp-round*-p3-profiles` tổng 7,0G (du đo trực tiếp; sau prune 306 còn 17 + round306 = 18). quota-test307 **14:43:00Z OK**, kiểm lại ngay trước smoke **14:47:19Z OK** (cùng giây đặt marker smoke — ghi trước khi chạy smoke, mtime biên trong scan S1).
- **Kit:** copy 27 script `round306-p3` → `round307-p3`, đổi token 306→307 rồi sửa tay: (1) `flush-pool307.py` tuple thêm 306, 307; (2) `r2p307.py` thêm glob `round306-p3`; (3) `final307.py` base N11b n=146 qua đợt 306 (0 điểm mới 306; median 2,470, mean 3,181, ĐẠT 133/146 — giữ nguyên); (4) gate/has_w1 20/10 đường (round307-t4); (5) `decode-scan307.py` cửa 307 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse307/audio-probe-307.mjs` (W1 guard 10 đường, W1_BASES gồm `round307-t4`), `apps/web/src/lib/reverseAudio307P3.test.ts`.
- **Build:** exit=0 14:44:17Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–306). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio307P3` 9/9), 14:44:35–14:47:03Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 14:47:19Z.
- **Smoke exit=0 (attempt 1):** marker 14:47:19Z, JSON done 14:49:29Z, exit 14:50:28Z. First decode **3.246 ms** (flush 2.484, path partial, framesFed 1387) dưới loadPreClick 2,36; records 2.185.
  **S1 = [14:47:19Z, 14:49:29Z] — THEO MARKER.**
- **Driver:** bắt đầu 14:51:15Z (`setsid nohup`, boot 9d3ee1eb), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 14:56:58Z; a OK att1 15:11:23Z (chờ load5); b OK att1 15:21:57Z; c OK att1 15:33:13Z; d att1 đang pha 2 (log cuối 15:41:45Z) thì **reboot giết driver** (boot mới uptime -s 15:41:19Z — btime lệch suspend, parent phán giờ chết/số thứ tự; marker stale còn ở 3 đường đĩa, /tmp mất, không JSON d). **Resume d** 15:44:42Z (boot 796822de, W1 CLEAR kiểm trước, marker đặt lại cả 4 đường): d OK resume-att1 15:57:31Z, **GO 15:57:31Z**, gỡ cả 4 marker. Tổng 5/5 pass (long/a/b/c att1, d resume-att1), không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver+resume theo gate-check của lane).
  **G1 = [14:49:29Z, 14:51:15Z] (1m46s). D1 = [14:51:15Z, 15:44:42Z]. D2 = [15:44:42Z, 15:57:31Z].** (D1 gồm khe reboot/marker stale tới lúc resume đặt lại — quét liên tục, không bỏ khe.)
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **5/17 = 29,4% → SAMPLER307-ON 15:11:36Z** (log T9 `round307-t9/early-rate307.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=49/51/57). P3 không chạy watcher riêng.
- **Phân tích:** 15:58:54–16:20:30Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 16:20:44–16:20:54Z, 373.170 file, epoch từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 306 | Đợt 307 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 9, b 8, c 6, d 7, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 7, b 4, c 7, d 6, smoke 6); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 42,1%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 29,4%; 1 watcher T9; bao b/c/d) | ON 40 → **41 đề xuất** |
| Drift S2 (clusters/raw/kept) | 145/1.322/975 | **74/631/497 — tốt cả 3 (clusters −71, raw −691, kept −478)** | cải thiện 0 → **1 đề xuất** |
| N11b | n 146 GIỮ (0 điểm mới) | **n 146 GIỮ** (0 điểm mới — loadPreClick a 2,94/b 2,26/c 1,24/d 1,62 đều ≥1,2) | — |
| J live ph1 | 35 rebuild, 0 trượt | **34 rebuild, 0 trượt** (biên hẹp nhất b 8,100 s) | — |
| J15 | 1.698, phân-biệt-thật 46 | **J15>15 s: 1.720, phân-biệt-thật 46**; J12 1.915/296 | — |
| Clamp (i) | (i)=1 (2 clamp: 1 MEP + 1 KHAC a ph1; replay ph≤270,6 = 18) | **(i)=0 đề xuất** (7 clamp, toàn MEP-TREN-300: a 4 + smoke 3, 0 KHAC; replay ph≤270,6 = 18) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 3/5 nhanh hơn | **3/5 nhanh hơn** (long −9.776, a −1.056, c −490; b +8.132, d +4.419 ms) | — |
| partialFail Δ | 1 (a) | **0** mọi pass | — |
| Demux >900 ms (pool) | 95 GIỮ | **96** (1 mới: long rebuild 1.151 ms) | — |
| Flush ≥6 s ph1 / mọi pha | 22/40 / 38/59 | **19/39 / 27/55** | — |
| DECODE | ứng viên daemon-append caveat, GIỮ 304 (parent) | **ứng viên P1 2 file birth trong G1 + T9/T4 daemon-append trong D1; 0 ứng viên lane khác trong S1/D2 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | EDQUOT thật → prune → OK | **OK 14:43:00Z + recheck 14:47:19Z, không EDQUOT, không prune** | — |
| Nộp | sau FREEZE, sát hạn cứng | **trước FREEZE** (GO 15:57:31Z, scan 16:20:54Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi bảy liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0

- **RMS=0 sau tiếng đầu: long 7, a 7, b 4, c 7, d 6, smoke 6** (extract + final + analyze khớp; tổng driver 31 mẫu, 306: 41). First-sound idx: long 525, a 131, b 175, c 164, d 232, smoke 161. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở c 1232–1233, d 789–790, smoke 836–837 + 1031–1032). `playFalse` Δ: **0 mọi pass cả hai pha**; `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 14.112, a 2.928, b 2.254, c 2.797, d 2.410 ms (smoke 3.246); rebuild max ph1: long 5.587, a 9.586, b 10.880, c 13.004, d 12.441 ms. loadPreClick long 9,17, a 2,94, b 2,26, c 1,24, d 1,62, smoke 2,36. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù playFalse Δ về 0.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 40 → 41 đề xuất

Early-rate 5/17 = 29,4%, cờ 15:11:36Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 15:11:23Z); conc b/c/d n=49/51/57, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,060 (n=33)** (306: +0,188 n=33); flush~busy −0,021, flush~steal +0,165, flush~iowait −0,039, flush~dstate −0,056, flush~disk-await +0,251 (n=33).

## §10.3 N11b — n 146 GIỮ (0 điểm mới)

a KHÔNG (2,94; 2.928), b KHÔNG (2,26; 2.254), c KHÔNG (1,24; 2.797 — sát ngưỡng 1,2 nhất), d KHÔNG (1,62; 2.410); long không eligible (9,17; 14.112). **n=146, median 2,470, mean 3,181, ĐẠT 133/146** (giống hệt 306).

## §10.4 J live / J15

J live ph1 **34 rebuild, 0 trượt** — biên hẹp nhất: b 8,100 s, a 8,173 s, d 8,247 s, c 8,401 s, long 9,413 s. Max decode ph1: long 14.112, a 9.586, b 10.880, c 13.004, d 12.441 ms. **J15>15 s: 1.720 (từ 1.698), phân-biệt-thật 46; J12>12 s: 1.915, phân-biệt-thật 296.** Vọt >2×: 411 cặp (8 mới đợt 307: a#1/#5, b#1/#4, c#1, d#1/#5, long#4).

## §10.5 Drift S2 — 74/631/497 (306: 145/1.322/975) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 227 (221+6), a 156 (150+6), b 76 (75+1), c 74 (70+4), d 98 (91+7). Kept (overBar S2): long 208, a 122, b 52, c 46, d 69. Clusters: long 24, a 16, b 9, c 12, d 13. Raw−kept = 134 mẫu bị lọc lag/stale khỏi over-bar (306: 347). Drift med/max trong khung dive: long 0,189/1,893, a 0,163/0,893, b 0,189/0,585, c 0,152/0,663, d 0,148/1,559. Clusters −71, raw −691, kept −478 — tốt cả ba, chuỗi cải thiện 0 → 1 là đề xuất, parent phán (hai boot ghi nhận ở §0/§10.1, không đo lại chọn lọc).

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **19/39**, mọi pha **27/55**. Pool: 470 file (+5); cold n=452 med 2.231 mean 3.215; rebuild n=2.962 med 5.778 mean 5.690; re-decode n=446 med 1.752 mean 2.471; Pearson flush~load1 +0,141, flush~cpu +0,104 (n=4.990). Demux >900: **1 mới (long rebuild 1.151 ms), pool 95 → 96**. Clamp **(i)=0 đề xuất** (7 clamp: long 0, a 4, b 0, c 0, d 0, smoke 3 — toàn MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 18; chuỗi 0-(i) 0 → 1 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **3/5 nhanh hơn** (long −9.776, a −1.056, c −490, b +8.132, d +4.419 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 8.929, a 3.379, b 3.262, c 3.315, d 3.384, smoke 2.185. ph1: long 6.515, a 2.141, b 2.134, c 2.129, d 2.255, smoke 1.056. playOk ph1 Δ driver 973 (long 274, a 180, b 172, c 184, d 163), smoke 74.

## §11. Đối chiếu / nợ cũ

- (q)-306 giao P3-307 "(A) chuỗi 0/clamp (i)=1/drift xấu cả 3/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi bảy, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0); clamp (i)=0 đề xuất (0 KHAC), chuỗi 0-(i) 0 → 1 đề xuất (§10.6); drift 74/631/497 tốt cả 3, chuỗi cải thiện 0 → 1 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên P1 (G1) + T9/T4 daemon-append (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định (kể cả resume sau reboot). Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo từng pass: 9d3ee1eb smoke/long/a/b/c, 796822de d) — parent phán số thứ tự boot/reboot.
- **Reboot giữa driver:** d att1 bị giết ở pha 2 (không JSON), resume-att1 thành công cùng quy trình; GO 15:57:31Z trước FREEZE.

## §12. Smoke

Marker 14:47:19Z, JSON 14:49:29Z, exit 14:50:28Z (attempt 1). First decode 3.246 ms (flush 2.484/3.246, path partial) dưới loadPreClick 2,36. Records 2.185, ph1 1.056, first-sound idx 161, (A) smoke 6 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên P1 (G1) + T9/T4 daemon-append (D1); đề xuất GIỮ 304

- **Cửa:** S1 [14:47:19Z, 14:49:29Z] theo marker, G1 [14:49:29Z, 14:51:15Z] 1m46s, D1 [14:51:15Z, 15:44:42Z] (gồm khe reboot/marker stale), D2 [15:44:42Z, 15:57:31Z], GO 15:57:31Z. Scan 16:20:44Z, 373.170 file; stderr trống.
- **S1: 4 file, toàn P3** (smoke log birth 14:47:19Z, smoke JSON, quota-test + ab-nofix-out mtime biên 14:47:19Z — ghi trước smoke cùng giây đặt marker). **G1: 7 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log) + **2 P1 birth 14:51:08Z trong G1**: `round307-p1/run-AU-rep1-decodegate.log` + `round307-p1/watch-flag307.sh` (khe smoke→driver, trước marker driver 14:51:15Z; parent/P1 đối chiếu). **D1: 19 file** = 16 P3 (driver log/nohup, long/a/b/c/d log, long/a/b/c JSON, SAMPLER307-ON, conc b/c, run-resume307-d.sh tự khai, resume nohup biên) + **3 daemon-append**: T9 `early-rate307.log` birth 14:43:04Z trước S1 mtime 15:11:36Z + T9 `lan-guard.log` birth 14:43:12Z mtime 15:44:30Z (khe reboot) + T4 `poll-t4.err.log` birth 14:43:31Z mtime 15:42:04Z (khe reboot) — họ daemon-append, tiền lệ 0 F, parent quyết. **D2: 5 file, toàn P3** (d JSON, conc d, driver/d-log biên, resume nohup biên). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0. **DECODE: đề xuất GIỮ 304.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** 9d3ee1eb (uptime -s 12:57:39Z, btime 1797339459) smoke/long/a/b/c; reboot giữa driver → 796822de (uptime -s 15:41:19Z, btime 1797349279) d + phân tích/scan; parent/T01 phán số thứ tự. Mọi số đo nộp trên hai boot này, ghi rõ từng pass.
- **Quota:** không EDQUOT; 18 thư mục profile P3 = 7,0G; quota-test OK 14:43:00Z + recheck trước smoke 14:47:19Z. Không prune đợt này.
- **Incidents:** reboot giết driver khi d att1 đang pha 2 (log cuối 15:41:45Z, không JSON); resume d att1 thành công, không ghi đè JSON.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver/resume khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình + `run-resume307-d.sh` tự khai §13; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có.** Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round307-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND307_P3_LIMITS.md`, `benchmarks/reverse307/audio-probe-307.mjs`, `apps/web/src/lib/reverseAudio307P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round307-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND307_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
