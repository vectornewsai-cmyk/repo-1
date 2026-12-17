# PHASE9_ROUND301_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 301.**
Đợt mở 17:35:51Z 14/12/2026 (FREEZE 19:35Z, hạn cứng 20:35Z). Boot mở đợt khả năng **#309** (uptime -s 17:35:05Z, boot_id `45de28aa-6886-4573-a7c3-df7a22ea6c15` — reboot 46 s trước khi đợt mở, sau boot #308 `e3604290` của đợt 300). Cả 6 JSON nộp đều trên khả năng #309 (`boot.num=309`, boot_id/btime 1797269705 khớp kiểm trực tiếp). **Reboot nữa 18:28:09Z sau GO** (boot_id `22840421-c113-4522-8c1c-c073a40d7d8c`, khả năng #310) làm đứt lần scan DECODE đầu (stdout rỗng, chưa ghi out) — scan chạy lại trọn trên boot mới, số đo probe không đổi. Parent/T01 phán số thứ tự boot/reboot.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round301-p3/`.
Neo: aggregate 300 §14.2 (k)(n)(q); P3-300 LIMITS. DECODE neo **304** (sau F-300-T4-1), (A) chuỗi **0** (không đạt 20 lần), clamp (i)=1 chuỗi **0**, drift S2 300 = 86/617/545 (tốt 3/3, chuỗi cải thiện 1).
Tất cả giờ UTC. F tự báo dạng `F-301-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate301.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round301-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-301-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round300-p3` → `round301-p3`, đổi token đợt có chọn lọc (300 vật lý — giây/Hz/mép 300.x/cửa sổ [270,300]/gop300 — giữ nguyên) rồi sửa tay: (1) `flush-pool301.py` tuple thêm 301 (…299, 300, 301); (2) `r2p301.py` thêm glob `round300-p3`; (3) `final301.py` base N11b n=135 qua đợt 300 (+1 điểm a 2,150; median 2,473, mean 3,167, ĐẠT 123/135 — kiểm lại bằng script trước khi chạy, khớp); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan301.py` cửa 301 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse301/audio-probe-301.mjs` (W1 guard mở rộng, W1_BASES gồm `round301-t4`), `apps/web/src/lib/reverseAudio301P3.test.ts`.
- **Build:** 17:37:21–17:38:11Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–300). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio301P3` 9/9), 17:38:16–17:40:23Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke exit=0:** marker 17:40:32Z, JSON done 17:42:38Z, exit 17:43:37Z. First decode **2.769 ms** (flush 2.243, path partial, framesFed 1387) dưới loadPreClick 1,41; records 2.098, `boot.num=309`.
  **S1 = [17:40:32Z, 17:42:38Z] — THEO MARKER.**
- **Driver:** bắt đầu 17:43:44Z trên khả năng #309 (`setsid nohup`, BOOT_NUM=309), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 17:48:57Z; a OK att1 17:54:03Z; b OK att1 18:01:08Z; c OK att1 18:07:41Z; d OK att1 18:13:31Z, **GO 18:13:31Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước driver).
  **G1 = [17:42:38Z, 17:43:44Z] (1m06s). D = [17:43:44Z, 18:13:31Z] (29m47s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 17:37:11Z): early-rate long 9/13 + a 5/7 = **14/20 = 70,0% → SAMPLER301-ON 17:54:12Z** (log T9 `round301-t9/early-rate301.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 18:15:03–18:26:14Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** lần đầu đứt vì reboot 18:28:09Z; chạy lại 18:29:04–18:30:36Z, 356.604 file, epoch tính từ ISO bằng `datetime`; stderr file trống (statx lỗi 1 file P1 đã biến mất ghi trong out, §13).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 300 | Đợt 301 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 4, b 7, c 7, d 7, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 8, b 6, c 7, d 5, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 65,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 34 → **35 đề xuất** |
| Drift S2 (clusters/raw/kept) | 86/617/545 | **89/709/562 — xấu 3/3 (clusters +3, raw +92, kept +17)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 135 (median 2,473, mean 3,167, ĐẠT 123/135) | **n 138** (+3 điểm b 2,571, c 2,361, d 2,337; median 2,470, mean 3,150, ĐẠT 126/138) | — |
| J live ph1 | 37/37, 0 trượt | **37/37, 0 trượt** (biên hẹp nhất long 5,192 s) | — |
| J15 | 1.540, phân-biệt-thật 37 | **J15>15 s: 1.567, phân-biệt-thật 37**; J12 1.759/248 | — |
| Clamp (i) | (i)=1 (29 clamp: 28 MEP-TREN-300 + 1 KHAC long ph1; replay ph≤270,6 = 20) | **(i)=1 đề xuất** (31 clamp: 30 MEP-TREN-300 + **1 KHAC** smoke ph2; replay ph≤270,6 = 20) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **5/5 nhanh hơn** (long −1.140, a −310, b −563, c −59, d −443 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file; PFR records 0 theo probe log) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 27/42 / 38/59 | **29/42 / 40/61** | — |
| DECODE | F-300-T4-1 tính F, 303 → 304 | **ứng viên P1 trong S1 (§13) — parent phán; GIỮ 304 nếu caveat, tăng nếu tính F** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi mốt liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 10, a 8, b 6, c 7, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 36 mẫu, 300: 36). First-sound idx: long 172, a 173, b 120, c 159, d 152, smoke 146. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 2361–2362, 2659–2660; a 415–416, 1005–1006; c 695–696; d 1222–1223). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke**. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 300).
- Decode đầu ph1: long 2.966, a 2.614, b 2.571, c 2.361, d 2.337 ms (smoke 2.769); rebuild max ph1: long 12.427, a 12.064, b 7.632, c 12.740, d 12.913 ms. loadPreClick long 3,17, a 1,72, b 0,65, c 1,17, d 0,95, smoke 1,41. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`) như 291–300; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 34 → 35 đề xuất

Early-rate 14/20 = 70,0% (long 9/13, a 5/7), cờ 17:54:12Z bởi watcher T9 duy nhất (restart 17:37:11Z); conc b/c/d n=49/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,491 (n=33)** (300: +0,270 n=32); flush~busy −0,003, flush~steal +0,179, flush~iowait −0,128, flush~dstate −0,046, flush~disk-await +0,023 (n=33).

## §10.3 N11b — n 135 → 138 (+3 điểm)

a KHÔNG (1,72; 2,614), **b TÍNH (0,65; 2,571), c TÍNH (1,17; 2,361), d TÍNH (0,95; 2,337)**; long không eligible (3,17; 2,966). **n=138, median 2,470, mean 3,150, ĐẠT 126/138** (300: 123/135).

## §10.4 J live / J15

J live ph1 **37/37, 0 trượt**; biên hẹp nhất: long 5,192 s, d 7,584 s, a 7,707 s, b 8,191 s, c 8,455 s. Max decode ph1: long 12.427, a 12.064, b 7.632, c 12.740, d 12.913 ms. **J15>15 s: 1.567 (từ 1.540), phân-biệt-thật 37 (giữ); J12>12 s: 1.759, phân-biệt-thật 248.** Vọt >2×: 366 cặp (10 mới đợt 301: a#1/#6, b#1/#4, c#1, d#1/#6, long#1/#4/#10 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 89/709/562 (300: 86/617/545) — XẤU 3/3

Raw ph1 (FROZEN+MOVING vượt bar): long 269 (259+10), a 179 (173+6), b 79 (72+7), c 118 (113+5), d 64 (61+3). Kept (overBar S2): long 200, a 161, b 62, c 105, d 34. Clusters: long 28, a 24, b 14, c 18, d 5. Raw−kept = 147 mẫu bị lọc lag/stale khỏi over-bar (300: 72). Drift med/p90/max FROZEN: long 0,290/0,521/0,866, a 0,323/0,540/1,004, b 0,267/0,463/1,033, c 0,242/0,496/0,707, d 0,234/0,448/0,647. Clusters +3, raw +92, kept +17 — xấu cả ba số; chuỗi cải thiện 1 → 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **29/42**, mọi pha **40/61**. Pool: 440 file (+5); cold n=422 med 2.220 mean 3.109; rebuild n=2.755 med 5.682 mean 5.562; re-decode n=416 med 1.734 mean 2.377; Pearson flush~load1 +0,132, flush~cpu +0,118 (n=4.640). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=1 đề xuất** (31 clamp: long 8, a 5, b 3, c 4, d 7, smoke 4 — 30 MEP-TREN-300.x(iii) + **1 KHAC: smoke ph2 idx 1154 ph=299,5333 dpc=+1 dpo=+2 dpf=0**; replay ph≤270,6 = 20; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán — lưu ý KHAC đợt này ở smoke ph2, khác long ph1 đợt 300). Re-decode **5/5 nhanh hơn** (long −1.140, a −310, b −563, c −59, d −443 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.785, a 3.349, b 3.363, c 3.364, d 3.373, smoke 2.098. ph1: 3.729/2.196/2.200/2.136/2.138/970. Sample interval med/max/n>100ms: long 19,8/1.582,4/539; a 19,5/1.454,3/366; b 25,2/1.510,7/320; c 24,8/1.402,7/341; d 26,3/1.255,3/356; smoke 22,1/1.234,5/143. playOk ph1 Δ driver 999 (long 295, a 179, b 180, c 174, d 171), smoke 78.

## §11. Đối chiếu / nợ cũ

- (q)-300 giao P3-301 "(A) chuỗi 0/clamp (i)=1/drift tốt 3/3/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi mốt, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=1 đề xuất (1 KHAC smoke ph2), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 89/709/562 xấu 3/3, chuỗi cải thiện 1 → 0 đề xuất (§10.5); DECODE §13 (ứng viên P1 trong S1, parent phán); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=309 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo; reboot 18:28:09Z sau GO chỉ đứt scan lần đầu, scan chạy lại trọn.

## §12. Smoke

Marker 17:40:32Z, JSON 17:42:38Z, exit 17:43:37Z. First decode 2.769 ms (flush 2.243/2.769, path partial) dưới loadPreClick 1,41. Records 2.098, ph1 970, first-sound idx 146, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên P1 trong S1; parent phán GIỮ 304 hay tính F

- **Cửa:** S1 [17:40:32Z, 17:42:38Z] theo marker, G1 [17:42:38Z, 17:43:44Z] 1m06s, D [17:43:44Z, 18:13:31Z] 29m47s, GO 18:13:31Z. Scan chạy lại 18:29:04Z sau reboot 18:28:09Z (lần đầu đứt giữa chừng, stdout rỗng, không ghi out — không chọn lọc số), 356.604 file; stderr trống, out ghi statx lỗi 1 file `round301-p1/headed-parity-main/shaky720__none.rgb` đã biến mất giữa find và stat.
- **S1: 3 file** = 2 P3 (smoke log + smoke JSON) + **1 ứng viên P1**: `round301-p1/bench-301b-out.txt` birth 17:40:04Z (trước S1) mtime **17:40:40Z trong S1** — file birth trước cửa, mtime trong cửa; P3 không rõ ghi tay hay script/daemon của P1 — **báo ứng viên, parent/P1 đối chiếu tự khai và phán F/caveat; DECODE GIỮ 304 chỉ nếu caveat**. **G1: 5 file, toàn P3.** **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER301-ON, conc b/c/d) + **1 daemon-append ứng viên** (`round301-t9/early-rate301.log` birth 17:37:11Z mtime 17:54:12Z — birth trước S1, họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/P1 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #128 (#308→#309) btime 17:35:05Z, **46 s trước khi đợt mở**; mọi số đo nộp trên #309. Reboot nữa 18:28:09Z sau GO (khả năng #310, boot_id `22840421…`) đứt scan DECODE lần đầu; scan chạy lại trọn, phân tích đã xong trước reboot. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch 17:43:44Z; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round301-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND301_P3_LIMITS.md`, `benchmarks/reverse301/audio-probe-301.mjs`, `apps/web/src/lib/reverseAudio301P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round301-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND301_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
