# PHASE9_ROUND314_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 314.**
Đợt mở sched 14:35:51Z 16/12/2026 (FREEZE 16:35Z, hạn cứng 17:35Z). GO 15:17:34Z, phân tích xong 15:34:18Z, scan 15:35:02–15:39:01Z.
Boot đo: smoke/long/a/b/c trên `041842c6-b9e0-41b7-9e31-7d8c3ce1eec2` (uptime -s 14:35:08Z, btime 1797431708 trong JSON); **reboot giữa đợt** — boot hiện tại `1e5edbca-ff51-4713-946b-27596ff1679a` uptime -s 15:10:27Z, pass d resume trên boot này (btime 1797433827 trong JSON d).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round314-p3/`.
Neo: aggregate 313 §14.2(q) + P3-313 LIMITS. DECODE neo **304**, (A) chuỗi **0** (không đạt 33 lần), clamp (i)=2 chuỗi 0-(i) **0**, drift S2 313 = 63/620/496 (tốt cả 3, chuỗi cải thiện 1), sampler BẬT 47, suite 148/148.
Tất cả giờ UTC. F tự báo dạng `F-314-P3-n` (đợt này không có).
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate314.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round314-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ; resume d sau reboot: kiểm W1 `|| exit 1` + xác minh 3 marker DECODE còn lại là stale của chính lane mtime 14:46:43Z trước khi đặt lại). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-314-nohup.out`, `driver-314-resume-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3. Quota recheck §0 ghi 14:43:21Z ngay trước smoke (gate CLEAR trước ghi; marker smoke 14:43:28Z).

## §0. Nền

- **Quota trước smoke (bàn giao (q)-313): KHÔNG EDQUOT đợt này.** 25 thư mục `~/workspace/tmp-round*-p3-profiles`. quota-test314 **14:39:29Z OK** (ghi 1 MB), kiểm lại ngay trước smoke **14:43:21Z OK** (gate CLEAR ngay trước; marker smoke đặt 14:43:28Z).
- **Kit:** copy script `round313-p3` → `round314-p3`, đổi token 313→314 rồi sửa tay: (1) `flush-pool314.py` tuple thêm 314 (giữ …312, 313); (2) `r2p314.py` glob thêm `round314-p3` (giữ `round313-p3`); (3) `final314.py` base N11b n=150 qua đợt 313 (+1 điểm d 2,767; median 2,477, mean 3,221, ĐẠT 136/150); (4) gate/has_w1 20/10 đường (round314-t4); (5) `decode-scan314.py` cửa 314 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK 14:39:16Z.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse314/audio-probe-314.mjs` (W1 guard 10 đường, W1_BASES gồm `round314-t4`), `apps/web/src/lib/reverseAudio314P3.test.ts`.
- **Build:** exit=0 14:40:47Z, bundle **GIỮ `index-Y0EnfW16.js`**, md5 `59198dc76e53fd70a06f6293eca99a7f`, 1.863.809 B (bằng 313). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio314P3` 9/9), 14:40:56–14:43:02Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 14:43:14Z.
- **Smoke att1 exit=0 (không cần att2):** marker 14:43:28Z, JSON done 14:45:32Z, exit 14:46:31Z. First decode **3.377 ms** (flush 2.962, path partial, framesFed 1387) dưới loadPreClick 2,36; records 2.221.
  **S1 = [14:43:28Z, 14:45:32Z] — THEO MARKER.** Không S0.
- **Driver:** bắt đầu 14:46:43Z (`setsid nohup`, boot 041842c6), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 14:51:58Z; a OK att1 14:58:37Z; b OK att1 15:03:42Z; c OK att1 15:09:15Z; **d att1 không có JSON — driver chết quanh reboot (boot mới 1e5edbca uptime -s 15:10:27Z; d log dừng ở dòng bắt đầu ghi 15:11:01Z, không process driver/probe nào còn sống khi kiểm 15:11:42Z; marker DECODE stale còn 3/4 đường, /tmp mất theo reboot)**; **resume d 15:12:26Z** (boot 1e5edbca, đặt lại marker cả 4 đường): d OK resume-att1 15:17:34Z, **GO 15:17:34Z**, gỡ cả 4 marker. Tổng long/a/b/c att1 + d resume-att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane; abortedW1=false cả 6 JSON).
  **G1 = [14:45:32Z, 14:46:43Z] (1m11s). D1 = [14:46:43Z, 15:17:34Z]** (gồm khoảng reboot + resume; marker không gỡ giữa chừng ngoài /tmp mất theo reboot). Không D2.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9**: early-rate long+a **15/21 = 71,4% → SAMPLER314-ON 14:58:46Z** (log T9 `round314-t9/early-rate314.log`, đối chiếu trực tiếp; a 6/8, long 9/13); sampler bao b/c/d (conc n=49/49/50 mẫu dùng được). P3 không chạy watcher riêng.
- **Phân tích:** 15:18:21–15:34:18Z jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1 mọi bước, gate từng bước (chậm do tải máy, load1 tới 13,44 lúc 15:24:44Z).
- **DECODE scan:** 15:35:02–15:39:01Z, 391.181 file, epoch từ ISO bằng `datetime`; stderr scan có lỗi statx file của lane khác biến mất giữa quét (ghi nguyên trong output).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 313 | Đợt 314 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 7, c 9, d 10, smoke 3); chuỗi ≥3: 0; playFalse Δ=0 mọi pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 4, c 6, d 7, smoke 2); chuỗi ≥3: 0; playFalse Δ=0 mọi pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 71,4%; 1 watcher T9; bao b/c/d) | ON 47 → **48 đề xuất** |
| Drift S2 (clusters/raw/kept) | 63/620/496 | **65/575/361 — lẫn (clusters +2 xấu, raw −45 tốt, kept −135 tốt)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 150 (+1 điểm d 2,767; median 2,477, mean 3,221, ĐẠT 136/150) | **n 152 (+2 điểm a 3,301, c 2,288; median 2,477, mean 3,215, ĐẠT 138/152)** | — |
| J live ph1 | 37 rebuild, 0 trượt | **37 rebuild, 0 trượt** | — |
| J15 | 1.878, phân-biệt-thật 64 | **J15>15 s: 1.906, phân-biệt-thật 64**; J12 2.107/364 | — |
| Clamp (i) | (i)=2 (39 clamp: 37 MEP-TREN-300 + 2 KHAC c+long ph1; replay ph≤270,6 = 23) | **(i)=2 đề xuất** (22 clamp: 20 MEP-TREN-300 + **2 KHAC b ph2 + c ph1**; replay ph≤270,6 = 19) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **2/5 nhanh hơn** (b −565, c −601; long +34, a +196, d +244 ms) | — |
| partialFail Δ | 0 mọi pass | **0** mọi pass | — |
| Demux >900 ms (pool) | 97 | **97 GIỮ** (0 mới đợt 314) | — |
| Flush ≥6 s ph1 / mọi pha | 29/42 / 41/61 | **29/42 / 39/61** | — |
| DECODE | ứng viên T56+T4 (G1) + T9 (D1), GIỮ 304 (parent) | **ứng viên T9×2 + T4 (D1, quanh reboot) — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | parent quyết |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | OK, không EDQUOT | **OK 14:39:29Z + recheck 14:43:21Z, không EDQUOT, không prune** | — |
| Nộp | trước FREEZE | **trước FREEZE** (GO 15:17:34Z, scan xong 15:39:01Z) | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba mươi bốn liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 mọi pha

- **RMS=0 sau tiếng đầu: long 10, a 9, b 4, c 6, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 36 mẫu driver, đơn vị mẫu driver ~19–29 ms/mẫu). First-sound idx: long 164, a 137, b 135, c 109, d 164, smoke 158. (B) chuỗi ≥3: **0 chuỗi mọi pass + smoke** (cặp đôi: a 629–630, 1133–1134; c 690–691). `playFalse` Δ: **0 mọi pass mọi pha**; `holdBranchRestart` Δ: 0 mọi pass mọi pha; `partialFail` Δ: **0 mọi pass**.
- Decode đầu ph1: long 2.449, a 3.301, b 2.338, c 2.288, d 2.519 ms (smoke 3.377); rebuild max ph1: long 12.270, a 12.642, b 13.201, c 12.529, d 9.074 ms. loadPreClick long 1,07, a 0,66, b 1,34, c 0,48, d 1,37, smoke 2,36. **Bundle giữ** Y0EnfW16 (md5 `59198dc7…`); suite/AB xanh. RMS=0 còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù không có chuỗi ≥3 và playFalse sạch hoàn toàn.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 47 → 48 đề xuất

Early-rate 15/21 = 71,4% (a 6/8, long 9/13), cờ 14:58:46Z bởi watcher T9 duy nhất (log đối chiếu trực tiếp khớp driver P3: pass a OK 14:58:37Z); conc b/c/d n=49/49/50, decode có sampler n=34. Tương quan flush~chromeCpu **r=+0,459 (n=34)** (313: +0,526 n=33); flush~busy +0,081, flush~steal +0,097, flush~iowait +0,103, flush~dstate −0,233, flush~disk-await +0,070 (n=34).

## §10.3 N11b — n 152 (+2 điểm a, c)

**a TÍNH (0,66; 3.301)**, b KHÔNG (1,34; 2.338), **c TÍNH (0,48; 2.288)**, d KHÔNG (1,37; 2.519); long eligible tham chiếu (1,07; 2.449) — tham chiếu n=153 median 2,475 mean 3,210 ĐẠT 139/153. **n=152, median 2,477, mean 3,215, ĐẠT 138/152.**

## §10.4 J live / J15

J live ph1 **37 rebuild, 0 trượt**; biên hẹp nhất: long 7,785 s, a 7,866 s, d 7,974 s, b 8,397 s, c 8,399 s. Max decode ph1 (gồm first): long 12.270, a 12.642, b 13.201, c 12.529, d 9.074 ms. **J15>15 s: 1.906 (từ 1.878), phân-biệt-thật 64 (giữ); J12>12 s: 2.107, phân-biệt-thật 364.** Vọt >2×: 466 cặp (9 mới đợt 314: a#1/#7, b#1, c#1, d#1/#6, long#1/#4/#8).

## §10.5 Drift S2 — 65/575/361 (313: 63/620/496) — LẪN

Raw ph1 (FROZEN+MOVING vượt bar): long 205 (194+11), a 88 (80+8), b 48 (43+5), c 157 (148+9), d 77 (72+5). Kept (overBar S2): long 75, a 45, b 47, c 121, d 73. Clusters: long 20, a 10, b 8, c 15, d 12. Raw−kept = 214 mẫu bị lọc lag/stale khỏi over-bar (313: 124). Drift med/max ph1: long 0,167/0,640, a 0,175/1,801, b 0,156/0,707, c 0,175/1,153, d 0,164/0,635. Clusters +2 (xấu), raw −45 (tốt), kept −135 (tốt) — lẫn, chuỗi cải thiện 1 → 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **29/42**, mọi pha **39/61**. Pool: 505 file (+5); cold n=487 med 2.237 mean 3.240; rebuild n=3.206 med 5.906 mean 5.858; re-decode n=481 med 1.779 mean 2.552; Pearson flush~load1 +0,164, flush~cpu +0,088 (n=5.404). Demux >900: **0 mới, pool GIỮ 97**. Clamp **(i)=2 đề xuất** (22 clamp: a 0, b 3, c 5, d 4, long 4, smoke 6 — 20 MEP-TREN-300 + **2 KHAC: b ph2 idx 2294 ph=299,467 dpc/dhlr/dpo +1/0/+2; c ph1 idx 109 ph=299,567 dpc/dhlr/dpo +1/0/+2**; replay ph≤270,6 = 19; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **2/5 nhanh hơn** (b −565, c −601; long +34, a +196, d +244 ms). partialFail Δ tổng **0**.

## §10.9 Records / intervals

Records: long 4.762, a 3.326, b 3.230, c 3.337, d 3.242, smoke 2.221. ph1: long 3.572, a 2.156, b 2.105, c 2.183, d 2.126, smoke 1.036. playOk ph1 Δ driver 997 (long 289, a 171, b 173, c 183, d 181), smoke 71.

## §11. Đối chiếu / nợ cũ

- (q)-313 giao P3-314 "(A) chuỗi 0/clamp (i)=2/drift tốt/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — S1/G1/D1/GO theo marker (không S0, smoke att1 sạch; D1 gồm reboot + resume d); (A) KHÔNG ĐẠT lần ba mươi bốn, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 mọi pha); clamp (i)=2 đề xuất (2 KHAC b ph2 + c ph1), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 65/575/361 lẫn, chuỗi cải thiện 1 → 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T9×2 + T4 (D1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định (resume: kiểm W1 + xác minh marker stale của chính lane). Quota: kiểm trước smoke OK, không EDQUOT (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=null (không đoán số thứ tự; bootId/btime trong JSON khớp boot đo từng pass) — parent phán số thứ tự boot/reboot.
- **Reboot giữa đợt:** boot 041842c6 (smoke/long/a/b/c) → boot 1e5edbca uptime -s 15:10:27Z (d resume); driver chết quanh reboot, d att1 không JSON, resume d thành công (§0). Nguyên nhân reboot không xác minh từ lane này.

## §12. Smoke

Att1: marker 14:43:28Z, JSON 14:45:32Z, exit=0 14:46:31Z. First decode 3.377 ms (flush 2.962/3.377, path partial) dưới loadPreClick 2,36. Records 2.221, ph1 1.036, first-sound idx 158, (A) smoke 2 RMS=0 sau tiếng đầu, 0 chuỗi ≥3.

## §13. DECODE — ứng viên T9×2 + T4 (D1, quanh reboot); đề xuất GIỮ 304

- **Cửa:** S1 [14:43:28Z, 14:45:32Z] theo marker, G1 [14:45:32Z, 14:46:43Z] 1m11s, D1 [14:46:43Z, 15:17:34Z] (gồm reboot + resume d), GO 15:17:34Z. Không S0/D2. Scan 15:35:02Z, 391.181 file; stderr scan có lỗi statx file lane khác biến mất giữa quét.
- **S1: 1 file, toàn P3** (smoke JSON birth=mtime 14:45:32Z; smoke log birth 14:43:27Z trước marker, quota recheck 14:43:21Z trước marker — tự khai §0). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log biên). **D1: 20 file** = 17 P3 (driver log/nohup + resume nohup, long/a/b/c/d log, long/a/b/c/d JSON, SAMPLER314-ON, conc b/c/d) + **3 ứng viên ngoài P3**: `round314-t9/early-rate314.log` birth 14:39:00Z mtime 14:58:46Z (daemon watcher T9 ghi cờ sampler trong cửa), `round314-t9/lan-guard.log` birth 14:39:00Z mtime 15:11:31Z và `round314-t4/poll-t4.err.log` birth 14:39:15Z mtime 15:11:00Z (cả hai mtime quanh reboot — họ daemon-append sau reboot, parent/T9/T4 đối chiếu). Repo-1 đổi trong cửa: **0 file**; dist: 0. **DECODE: đề xuất GIỮ 304, parent quyết ứng viên.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** smoke/long/a/b/c trên 041842c6 (uptime -s 14:35:08Z), d resume trên 1e5edbca (uptime -s 15:10:27Z); parent/T01 phán số thứ tự. Mọi số đo probe nộp trên hai boot này, ghi rõ từng pass.
- **Quota:** không EDQUOT; 25 thư mục profile P3; quota-test OK 14:39:29Z + recheck trước smoke 14:43:21Z. Không prune đợt này.
- **Incidents:** reboot giữa đợt giết driver khi d att1 đang chờ/chạy (d log dừng 15:11:01Z, không JSON); marker DECODE stale 3/4 đường; resume d 15:12:26Z sau kiểm W1 + xác minh stale, d OK resume-att1, GO 15:17:34Z. Bundle giữ Y0EnfW16; phân tích chậm do tải (load1 13,44) nhưng attempt 1 mọi bước; playFalse sạch hoàn toàn.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có** (quota recheck trước marker đã tự khai §13; resume đặt lại marker của chính lane đã tự khai §0/§13). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round314-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND314_P3_LIMITS.md`, `benchmarks/reverse314/audio-probe-314.mjs`, `apps/web/src/lib/reverseAudio314P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round314-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND314_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
