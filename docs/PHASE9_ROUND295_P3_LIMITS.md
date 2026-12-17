# PHASE9_ROUND295_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 295.**
Đợt mở 20:35:51Z 13/12/2026 (FREEZE 22:35Z, hạn cứng 23:35Z). Boot mở đợt khả năng **#297** (uptime -s 20:35:01Z, boot_id `affda28f-930b-458b-aa1e-c78c310f5299`, btime 1797194101 — reboot 50 s trước khi đợt mở, sau boot #296 của aggregate 294; parent/T01 phán số thứ tự). **Reboot sau GO 22:09:39Z** sang khả năng **#298** (`865e7e35-9019-4b5b-bb02-093885132c26`) giữa phân tích (giết bước flush-pool) — resume §0.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round295-p3/`.
Neo: aggregate 294 §14.2 (a)(i)(n)(q); P3-294 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 14 lần), clamp (i)=1 chuỗi **0**, drift S2 294 = 69/568/465.
Tất cả giờ UTC. F tự báo dạng `F-295-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate295.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round295-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-295-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round294-p3` → `round295-p3`, sed 294→295 rồi sửa tay: (1) `flush-pool295.py` tuple thêm lại 294 (…293, 294, 295); (2) `r2p295.py` thêm lại glob `round294-p3`; (3) `final295.py` N11b base n=126 qua đợt 294 (0 điểm mới 294; median 2,474, mean 2,893, ĐẠT 116/126); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan295.py` cửa 295 (§13).
- **Repo file trước S1** (gate CLEAR 20:37:25Z): `benchmarks/reverse295/audio-probe-295.mjs` (W1 guard mở rộng), `apps/web/src/lib/reverseAudio295P3.test.ts`. `node --check` + py_compile + bash -n OK.
- **Build:** 20:37:35–20:40:36Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–294). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio295P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 20:43:21Z, JSON done 20:46:53Z, exit 20:47:52Z. First decode **45.073 ms** (flush 0, path full, framesFed 0, partialFail Δ=1) dưới loadPreClick 0,76; records 1.822, `boot.num=297`.
  **S1 = [20:43:21Z, 20:46:53Z] — THEO MARKER.**
- **Driver:** bắt đầu 20:47:56Z trên khả năng #297 (`setsid nohup`, BOOT_NUM=297), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp: long OK att1 20:55:21Z; a OK att1 21:20:52Z (chờ máy rảnh hết 900 s best-effort 21:10:07Z rồi GOOD2, launch ~21:14Z); b OK att1 21:29:53Z; c OK att1 21:39:14Z; d OK att1 21:49:51Z, **GO 21:49:51Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ.
  **G1 = [20:46:53Z, 20:47:56Z] (63 s). D = [20:47:56Z, 21:49:51Z] (61m55s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 3/10 + a 0/5 = **3/15 = 20,0% → SAMPLER295-ON 21:21:07Z** (log T9 `round295-t9/early-rate295.log`); sampler bao b/c/d (conc n=66/67/67). P3 không chạy watcher riêng.
- **Phân tích:** 21:49:57Z bắt đầu, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan exit=0 attempt 1 (final xong 22:07:54Z, clamp 22:08:02Z dưới load đỉnh 12,5–16,5); **reboot 22:09:39Z giết bước flush-pool**; resume 22:10:59Z trên khả năng #298: flush-pool exit=0 22:15:57Z, dive long/a/b/c/d exit=0 22:15:59–22:16:02Z. Mọi output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 22:16:58–22:18:02Z, 337.591 file, epoch tính từ ISO bằng `datetime`; stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 294 | Đợt 295 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 14, a 7, b 5, c 7, d 5, smoke 5) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 7, b 5, c 220, d 10, smoke 3); c có chuỗi ≥3: 214 mẫu liên tục idx 1110–1323** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 68,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 20,0%; 1 watcher T9; bao b/c/d) | ON 28 → **29 đề xuất** |
| Drift S2 (clusters/raw/kept) | 69/568/465 | **117/1.104/811 — xấu cả 3** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 126 (median 2,474, mean 2,893, ĐẠT 116/126) | **n 128** (+2 điểm b 19,285/c 27,105; median 2,477, mean 3,211, ĐẠT 116/128) | — |
| J live ph1 | 33/33, 0 trượt | **24/27, 3 trượt** (b −26,577 s, c −0,318 s, d −19,656 s) | — |
| J15 | 1.393, phân-biệt-thật 32 | **J15>15 s: 1.403, phân-biệt-thật 37**; J12 1.592/214 | — |
| Clamp (i) | 1 (28 clamp: 27 MEP + 1 KHAC) | **(i)=3 đề xuất** (3 clamp, cả 3 KHAC a/b/d ph1; replay ph≤270,6 = 4) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **2/4 nhanh hơn** (a −22.686, c −9.829; b +25.891, d +150 ms; long không có re-decode ph2) | — |
| partialFail Δ | — | **8** (long 2, a 1, b 2, c 1, d 1, smoke 1); PFR records có mặt 5/5 pass driver | — |
| Demux >900 ms (pool) | 90 | **93** (+3 mới: c redecode 1.085, d rebuild 1.266, long first 1.069) | — |
| Flush ≥6 s ph1 / mọi pha | 22/38 / 34/59 | **7/32 / 13/43** | — |
| DECODE | GIỮ 303 (0 F, ứng viên T56 caveat) | **0 ứng viên ngoài P3/daemon T9 — GIỮ 303 đề xuất** (§13) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 22:18Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười lăm liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, c im lặng dài

- **RMS=0 sau tiếng đầu: long 11, a 7, b 5, c 220, d 10, smoke 3** (extract + final + analyze khớp; tổng driver 253 mẫu, 294: 38). First-sound idx: long 444, a 553, b 267, c 459, d 474, smoke 465. (B) chuỗi ≥3: **c 1 chuỗi 214 mẫu idx 1110–1323** (im lặng liên tục, không phải mẫu rời), còn lại 0. `playFalse` Δ ph1: long 0, a 0, **b 1, c 8, d 2**, smoke 0 (ph2: b 1, còn lại 0); `holdBranchRestart` Δ: d ph1 1, còn lại 0; `partialFail` Δ: long 2, a 1, b 2, c 1, d 1, smoke 1.
- Decode đầu ph1 cực chậm mọi pass: long 29.864, a 49.368, b 19.285, c 27.105, d 28.402, smoke 45.073 ms; rebuild #1 ph1: b 51.577, c 25.318, d 44.656 ms (flush 0, path cache/full, framesFed 0 ở nhiều decode — timeout flush 30 s). loadPreClick long 3,40, a 3,90, b 0,55, c 0,84, d 2,18, smoke 0,76 — b/c dưới ngưỡng N11b mà decode đầu vẫn 19–27 s. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–294; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải; nhưng chuỗi im lặng 214 mẫu ở c + playFalse b/c/d + J live 3 trượt là số đo thật, không đo lại chọn lọc.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 28 → 29 đề xuất

Early-rate 3/15 = 20,0% (long 3/10, a 0/5), cờ 21:21:07Z bởi watcher T9 duy nhất; conc b/c/d n=66/67/67, decode có sampler n=24 (tương quan). Tương quan flush~chromeCpu **r=+0,335 (n=24)** (294: +0,561 n=31); flush~dstate +0,474, flush~busy −0,173, flush~iowait −0,248, flush~steal +0,125, flush~disk-await +0,155 (n=24).

## §10.3 N11b — n 126 → 128 (+2 điểm cực chậm)

a KHÔNG (3,90; 49,368), **b TÍNH (0,55; 19,285)**, **c TÍNH (0,84; 27,105)**, d KHÔNG (2,18; 28,402); long không eligible (3,40; 29,864). **n=128, median 2,477, mean 3,211, ĐẠT 116/128** (294: 116/126) — hai điểm mới đều >19 s, là hai điểm lớn nhất pool.

## §10.4 J live / J15

J live ph1 **24/27, 3 trượt**: b rebuild #1 decode 51,577 s preload 25 s (biên −26,577 s), c rebuild #1 25,318/25 (−0,318 s), d rebuild #1 44,656/25 (−19,656 s); biên hẹp nhất còn đạt: long 1,747 s, a 14,649 s. Max decode ph1: long 29,864, a 49,368, b 51,577, c 27,105, d 28,402 s. **J15>15 s: 1.403 (từ 1.393), phân-biệt-thật 37 (từ 32); J12>12 s: 1.592, phân-biệt-thật 214.** Vọt >2×: 314 cặp (3 mới đợt 295). D12 9/2.622 (+3: b/c/d-295 rebuild#1), D15 7/2.622 (+3), D18 5/2.622 (+3); K8 102/2.622 (+3: b/c/d-295 rebuild#1).

## §10.5 Drift S2 — 117/1.104/811 (294: 69/568/465) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 474 (449+25), a 168 (148+20), b 169 (158+11), c 77 (59+18), d 216 (203+13). Kept (overBar S2): long 289, a 140, b 160, c 51, d 171. Clusters: long 41, a 20, b 22, c 12, d 22. Raw−kept = 293 mẫu bị lọc lag/stale khỏi over-bar (294: 103). Drift med/p90/max FROZEN: long 0,296/0,540/0,655, a 0,301/0,530/0,621, b 0,228/0,574/0,721, c 0,330/0,496/0,613, d 0,330/0,574/0,732. Clusters +48, raw +536, kept +346 — xấu trọn cả 3, chuỗi cải thiện GIỮ 0 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **7/32**, mọi pha **13/43** (tỉ lệ thấp hơn 294 vì nhiều decode timeout flush=0). Pool: 410 file (+5); cold n=392 med 2.228 mean 3.179; rebuild n=2.538 med 5.421 mean 5.408; re-decode n=386 med 1.758; ph1 n=2.930 med 4.364 mean 5.110. Pearson flush~load1 +0,151, flush~cpu +0,145 (n=4.278). Demux >900: **+3 mới, pool 90 → 93**. Clamp **(i)=3 đề xuất** (3 clamp: a ph1 idx 553 ph=288,9 KHAC, b ph1 idx 825 ph=279,9 KHAC, d ph1 idx 1131 ph=260,333 KHAC; c/long/smoke 0; replay ph≤270,6 = 4; chuỗi 0-(i) GIỮ 0 đề xuất, parent phán). Re-decode **2/4 nhanh hơn** (a −22.686, b +25.891, c −9.829, d +150 ms; long không có re-decode ph2). partialFail Δ tổng 8 ở 6/6 file; PFR records (partial fail flush timeout 30 s) có mặt ở cả 5 pass driver (long 1.816, a 1.485, b 1.087, c 635, d 1.083 rec).

## §10.9 Records / intervals

Records: long 4.275, a 3.022, b 2.959, c 3.106, d 2.904, smoke 1.822. ph1: 3.258/2.037/1.911/1.959/1.900/783. Sample interval med/max/n>100ms: long 15,8/9.473,0/550; a 15,8/8.851,0/331; b 19,2/10.929,1/323; c 17,5/8.727,4/321; d 17,2/8.617,4/309; smoke 24,5/16.562,6/124. playOk ph1 Δ driver 626 (long 238, a 115, b 128, c 129, d 116), smoke 35.

## §11. Đối chiếu / nợ cũ

- (q)-294 giao P3-295 "(A) chuỗi 0/clamp (i)=1/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười lăm, chuỗi GIỮ 0 (§10.1, c chuỗi im lặng 214 mẫu); clamp (i)=3 đề xuất (3 KHAC), chuỗi GIỮ 0 (§10.6); drift 117/1.104/811 xấu cả 3; DECODE §13 (0 ứng viên ngoài P3/daemon T9); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=297 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot mở đợt; reboot sau GO 22:09:39Z chỉ giết bước phân tích, không pass nào ghi đè.

## §12. Smoke (S1, att1)

Marker 20:43:21Z, JSON 20:46:53Z, exit 20:47:52Z. First decode 45.073 ms (flush 0/45.073, path full) dưới loadPreClick 0,76. Records 1.822, ph1 783, first-sound idx 465, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên ngoài P3/daemon T9; GIỮ 303 đề xuất

- **Cửa:** S1 [20:43:21Z, 20:46:53Z] theo marker, G1 [20:46:53Z, 20:47:56Z] 63 s, D [20:47:56Z, 21:49:51Z] 61m55s, GO 21:49:51Z. Scan 337.591 file lúc 22:16:58Z; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 4 file, toàn P3** (long log, driver log, driver nohup, smoke log mtime). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER295-ON, conc b/c/d) + **1 daemon T9**: `round295-t9/early-rate295.log` birth 20:38:19Z (trước S1), mtime 21:21:07Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #116 (#296→#297) 20:35:01Z **trước khi đợt mở**; khả năng #117 (#297→#298) 22:09:39Z **sau GO, giữa phân tích** (giết bước flush-pool, resume trọn §0). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 21:49:51Z; W1 chưa mở tới lúc phân tích (21:49:57Z–22:16:02Z, gồm resume sau reboot) + scan (xong 22:18:02Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round295-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND295_P3_LIMITS.md`, `benchmarks/reverse295/audio-probe-295.mjs`, `apps/web/src/lib/reverseAudio295P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND295_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
