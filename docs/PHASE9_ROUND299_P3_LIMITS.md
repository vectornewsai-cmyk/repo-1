# PHASE9_ROUND299_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 299.**
Đợt mở 11:35:51Z 14/12/2026 (FREEZE 13:35Z, hạn cứng 14:35Z). Boot mở đợt khả năng **#305** (uptime -s 11:35:01Z, boot_id `716b1899-9988-4fd2-88d1-9bab6ff0ea8d` — reboot 50 s trước khi đợt mở, sau boot #304 `a9b2b1fe` của đợt 298), rồi **reboot nữa khả năng #306 giữa smoke att1** (boot_id `2675acc6-16c3-45bf-9afe-d6b84b92c104`, btime 1797248615 = 11:43:35Z; smoke att1 marker 11:43:52Z, app ready 11:44:04Z rồi chết, không JSON, marker stale còn 3/4 đường — /tmp bị wipe; P3 gỡ marker stale của chính mình 11:44:48Z, chạy lại att2). Cả 6 JSON nộp đều trên khả năng #306 (`boot.num=306`, boot_id/btime khớp kiểm trực tiếp). Parent/T01 phán số thứ tự boot/reboot (khả năng #124 rồi #125). Không reboot nào khác tới lúc nộp (kiểm trực tiếp 12:48Z, boot_id không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round299-p3/`.
Neo: aggregate 298 §14.2 (k)(q); P3-298 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 18 lần), clamp (i)=0 chuỗi **3**, drift S2 298 = 67/548/442 (tốt 1/3, chuỗi cải thiện 1 → 0).
Tất cả giờ UTC. F tự báo dạng `F-299-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate299.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round299-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-299-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round298-p3` → `round299-p3`, sed 298→299 rồi sửa tay: (1) `flush-pool299.py` tuple thêm lại 298 (…297, 298, 299); (2) `r2p299.py` thêm lại glob `round298-p3`; (3) `final299.py` base N11b n=132 qua đợt 298 (+1 điểm d 2,840; median 2,477, mean 3,188, ĐẠT 120/132 — kiểm lại bằng script trước khi chạy); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan299.py` cửa 299 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse299/audio-probe-299.mjs` (W1 guard mở rộng, W1_BASES gồm `round299-t4`), `apps/web/src/lib/reverseAudio299P3.test.ts`.
- **Build:** 11:38:17–11:40:34Z **exit=0** (trên khả năng #305, trước reboot #306), bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–298). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio299P3` 9/9), 11:40:41–11:42:58Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 HỎNG do reboot:** marker 11:43:52Z, app ready 11:44:04Z, không JSON; marker stale 3/4 đường, gỡ 11:44:48Z. **S1a = [11:43:52Z, 11:44:48Z] — cửa aborted, theo marker.**
  **Smoke att2 exit=0:** marker 11:44:57Z, JSON done 11:47:03Z, exit 11:48:02Z. First decode **2.376 ms** (flush 1.886, path partial, framesFed 1387) dưới loadPreClick 3,91; records 2.195, `boot.num=306`.
  **S1 = [11:44:57Z, 11:47:03Z] — THEO MARKER.**
- **Driver:** bắt đầu 11:48:23Z trên khả năng #306 (`setsid nohup`, BOOT_NUM=306), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 11:53:36Z; a OK att1 11:58:41Z; b OK att1 12:05:46Z; c OK att1 12:12:50Z; d OK att1 12:19:08Z, **GO 12:19:08Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào.
  **G1 = [11:47:03Z, 11:48:23Z] (80 s). D = [11:48:23Z, 12:19:08Z] (30m45s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart sau reboot 11:44:43Z): early-rate long 8/12 + a 5/7 = **13/19 = 68,4% → SAMPLER299-ON 11:58:44Z** (log T9 `round299-t9/early-rate299.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 12:23:24–12:41:31Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0. W1 attempt1 đã mở 12:19:33Z (gate BLOCKED ở lần thử đầu 12:20:33Z — không ghi gì); W1 mở giữa bước drule hai lần (12:24:18Z, 12:28:54Z) — output bị hủy, không ghi file, chạy lại thành công attempt 3 lúc 12:32:27Z. Mọi output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 12:45:01–12:48:00Z, 350.675 file, epoch tính từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 298 | Đợt 299 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 5, b 4, c 5, d 9, smoke 2); 0 chuỗi ≥3; playFalse ph1=0, b ph2 Δ=6 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 5, b 5, c 5, d 6, smoke 3); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 68,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 68,4%; 1 watcher T9; bao b/c/d) | ON 32 → **33 đề xuất** |
| Drift S2 (clusters/raw/kept) | 67/548/442 | **87/661/599 — xấu 0/3 (clusters +20, raw +113, kept +157)** | parent phán |
| N11b | n 132 (median 2,477, mean 3,188, ĐẠT 120/132) | **n 134** (+2 điểm c 2,153, d 2,407; median 2,474, mean 3,174, ĐẠT 122/134) | — |
| J live ph1 | 35/35, 0 trượt | **35/35, 0 trượt** (biên hẹp nhất long 7,964 s) | — |
| J15 | 1.488, phân-biệt-thật 37 | **J15>15 s: 1.514, phân-biệt-thật 37**; J12 1.705/237 | — |
| Clamp (i) | 0 (21 clamp, cả 21 MEP-TREN-300) | **(i)=2 đề xuất** (30 clamp: 28 MEP-TREN-300 + **2 KHAC** a/c ph2; replay ph≤270,6 = 22) | 3 → **0 đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **4/5 nhanh hơn** (long −133, a −1.505, b **+498**, c −409, d −702 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file; PFR records 0 theo probe log) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 26/40 / 35/59 | **27/40 / 35/59** | — |
| DECODE | GIỮ 303 (0 F, ứng viên daemon T9 caveat) | **0 ứng viên ngoài P3/daemon T4+T9 — GIỮ 303 đề xuất** (§13) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (phân tích chờ/hủy output khi W1 mở; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười chín liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 6, a 5, b 5, c 5, d 6, smoke 3** (extract + final + analyze khớp; tổng driver 27 mẫu, 298: 32). First-sound idx: long 196, a 180, b 167, c 169, d 184, smoke 162. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 514–515, d 1579–1580). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke** (298: b ph2 Δ=6 — điểm đó không tái phát). `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 298).
- Decode đầu ph1: long 3.012, a 3.121, b 2.498, c 2.153, d 2.407 ms (smoke 2.376); rebuild max ph1: long 12.350, a 12.564, b 11.343, c 10.520, d 12.528 ms. loadPreClick long 2,90, a 1,24, b 2,06, c 0,39, d 0,50, smoke 3,91. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–298; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 32 → 33 đề xuất

Early-rate 13/19 = 68,4% (long 8/12, a 5/7), cờ 11:58:44Z bởi watcher T9 duy nhất (restart 11:44:43Z sau reboot); conc b/c/d n=49/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,435 (n=33)** (298: +0,328 n=32); flush~dstate +0,077, flush~busy −0,038, flush~iowait −0,032, flush~steal −0,230, flush~disk-await −0,184 (n=33).

## §10.3 N11b — n 132 → 134 (+2 điểm)

**c TÍNH (0,39; 2,153), d TÍNH (0,50; 2,407)**, a KHÔNG (1,24; 3,121), b KHÔNG (2,06; 2,498); long không eligible (2,90; 3,012). **n=134, median 2,474, mean 3,174, ĐẠT 122/134** (298: 120/132).

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất: long 7,964 s, a 8,082 s, b 8,086 s, d 8,289 s, c 8,592 s. Max decode ph1: long 12.350, a 12.564, b 11.343, c 10.520, d 12.528 ms. **J15>15 s: 1.514 (từ 1.488), phân-biệt-thật 37 (giữ); J12>12 s: 1.705, phân-biệt-thật 237.** Vọt >2×: 345 cặp (9 mới đợt 299: a#1, b#1/#4, c#1, d#1/#6, long#1/#6/#9 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 87/661/599 (298: 67/548/442) — XẤU 0/3

Raw ph1 (FROZEN+MOVING vượt bar): long 220 (215+5), a 90 (86+4), b 98 (94+4), c 111 (107+4), d 142 (139+3). Kept (overBar S2): long 207, a 68, b 84, c 99, d 141. Clusters: long 29, a 13, b 14, c 15, d 16. Raw−kept = 62 mẫu bị lọc lag/stale khỏi over-bar (298: 106). Drift med/p90/max FROZEN: long 0,267/0,530/0,752, a 0,205/0,463/0,607, b 0,267/0,496/0,653, c 0,223/0,463/0,674, d 0,315/0,540/0,688. Clusters +20, raw +113, kept +157 — xấu cả ba số; chuỗi cải thiện là quyền parent phán, P3 chỉ báo số.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **27/40**, mọi pha **35/59**. Pool: 430 file (+5); cold n=412 med 2.225 mean 3.133; rebuild n=2.681 med 5.612 mean 5.519; re-decode n=406 med 1.744 mean 2.396; ph1 n=3.093 med 4.610 mean 5.201. Pearson flush~load1 +0,135, flush~cpu +0,126 (n=4.520). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=2 đề xuất** (30 clamp: long 2, a 5, b 3, c 4, d 8, smoke 8 — 28 MEP-TREN-300.x(iii) + **2 KHAC: a ph2 idx 2406 ph=299,633 dpc=+1 dpo=+2 dpf=0; c ph2 idx 2391 ph=299,533 dpc=+1 dpo=+2 dpf=0**; replay ph≤270,6 = 22; chuỗi 0-(i) 3 → 0 đề xuất theo tiền lệ KHAC = (i) các đợt 290–294, parent phán). Re-decode **4/5 nhanh hơn** (long −133, a −1.505, b **+498**, c −409, d −702 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.727, a 3.354, b 3.400, c 3.310, d 3.380, smoke 2.195. ph1: 3.584/2.202/2.235/2.208/2.199/1.007. Sample interval med/max/n>100ms: long 26,1/1.469,2/547; a 18,5/1.418,2/343; b 16,2/1.553,9/354; c 22,4/1.373,6/331; d 19,4/1.733,2/335; smoke 17,7/1.531,6/134. playOk ph1 Δ driver 1.021 (long 312, a 181, b 176, c 177, d 175), smoke 70.

## §11. Đối chiếu / nợ cũ

- (q)-298 giao P3-299 "(A) chuỗi 0/clamp (i)=0/drift/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười chín, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=2 đề xuất (2 KHAC), chuỗi 3 → 0 đề xuất (§10.6); drift 87/661/599 xấu 0/3 (§10.5); DECODE §13 (0 ứng viên ngoài P3/daemon T4+T9); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng (kèm S1a aborted do reboot). boot.num=306 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo; reboot #306 khả năng giữa smoke att1, không reboot nào khác tới lúc nộp.

## §12. Smoke (S1a aborted + S1 att2)

Att1: marker 11:43:52Z, app ready 11:44:04Z, chết do reboot khả năng #306, không JSON, marker stale gỡ 11:44:48Z. Att2: marker 11:44:57Z, JSON 11:47:03Z, exit 11:48:02Z. First decode 2.376 ms (flush 1.886/2.376, path partial) dưới loadPreClick 3,91. Records 2.195, ph1 1.007, first-sound idx 162, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên ngoài P3/daemon T4+T9; GIỮ 303 đề xuất

- **Cửa:** S1a [11:43:52Z, 11:44:48Z] aborted theo marker, S1 [11:44:57Z, 11:47:03Z] theo marker, G1 [11:47:03Z, 11:48:23Z] 80 s, D [11:48:23Z, 12:19:08Z] 30m45s, GO 12:19:08Z. Scan 350.675 file lúc 12:45:01Z; stderr trống.
- **S1a: 3 file** = 1 P3 (smoke log, birth 11:43:52Z) + **2 daemon-append ứng viên**: `round299-t4/poll-t4.err.log` birth 11:37:50Z mtime 11:44:09Z, `round299-t9/lan-guard.log` birth 11:38:26Z mtime 11:44:46Z (cả hai birth trước S1a, mtime trong cửa aborted quanh reboot — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). **S1: 1 file, toàn P3** (smoke JSON). **G1: 5 file, toàn P3** (driver log, long log, driver nohup, smoke JSON/log mtime). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER299-ON, conc b/c/d) + **1 daemon T9**: `round299-t9/early-rate299.log` birth 11:38:23Z (trước S1), mtime 11:58:44Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1a/S1/G1/D theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #124 (#304→#305) 11:35:01Z **trước khi đợt mở** 50 s; khả năng #125 (#305→#306) btime 11:43:35Z **giữa smoke att1** (att1 chết, không JSON — không số đo nào của att1 được dùng; mọi số đo nộp trên #306). Không reboot nào khác tới lúc nộp (boot_id kiểm trực tiếp 12:48Z không đổi). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 12:19:08Z; W1 attempt1 mở 12:19:33Z — P3 không ghi gì trong W1 (lần thử phân tích đầu 12:20:33Z bị gate chặn, không ghi; output drule bị hủy 2 lần khi W1 mở giữa bước, ghi lại khi gate sạch). Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1a, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1a). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round299-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND299_P3_LIMITS.md`, `benchmarks/reverse299/audio-probe-299.mjs`, `apps/web/src/lib/reverseAudio299P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND299_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
