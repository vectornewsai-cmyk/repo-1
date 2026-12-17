# PHASE9_ROUND297_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 297.**
Đợt mở 02:35:51Z 14/12/2026 (FREEZE 04:35Z, hạn cứng 05:35Z). Boot mở đợt khả năng **#302** (uptime -s 02:34:56Z, boot_id `428fff07-6846-4a84-8cb0-b5ad27c3e683`, btime 1797215696 — reboot 55 s trước khi đợt mở, sau boot #301 của aggregate 296; parent/T01 phán số thứ tự). Không reboot nào khác tới lúc nộp (kiểm trực tiếp 03:28Z, boot_id không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round297-p3/`.
Neo: aggregate 296 §14.2 (a)(k)(n)(q); P3-296 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 16 lần), clamp (i)=0 chuỗi **1**, drift S2 296 = 69/558/485 (tốt cả 3, chuỗi cải thiện 1).
Tất cả giờ UTC. F tự báo dạng `F-297-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate297.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round297-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-297-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round296-p3` → `round297-p3`, sed 296→297 rồi sửa tay: (1) `flush-pool297.py` tuple thêm lại 296 (…295, 296, 297); (2) `r2p297.py` thêm lại glob `round296-p3`; (3) `final297.py` base N11b n=130 qua đợt 296 (+2 điểm a 2,269/c 2,224; median 2,474, mean 3,196, ĐẠT 118/130) và khôi phục điểm nền 1,296 bị sed đổi thành 1,297; (4) gate/has_w1 20/10 đường như trên, marker DECODE thêm đường `repo-1/hidden_files/`; (5) `decode-scan297.py` cửa 297 (§13). Kiểm số học diff kit 296↔297: chỉ các thay đổi chủ đích trên.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse297/audio-probe-297.mjs` (W1 guard mở rộng), `apps/web/src/lib/reverseAudio297P3.test.ts`. `node --check` + py_compile + bash -n OK.
- **Build:** 02:37:20–02:38:11Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–296). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio297P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 02:40:29Z, JSON done 02:42:33Z, exit 02:43:32Z. First decode **2.682 ms** (flush 2.231, path partial, framesFed 1387) dưới loadPreClick 2,94; records 2.118, `boot.num=302`.
  **S1 = [02:40:29Z, 02:42:33Z] — THEO MARKER.**
- **Driver:** bắt đầu 02:43:36Z trên khả năng #302 (`setsid nohup`, BOOT_NUM=302), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 02:48:50Z; a OK att1 02:55:23Z; b OK att1 03:01:44Z; c OK att1 03:08:18Z; d OK att1 03:13:22Z, **GO 03:13:23Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ (một số pass chạy best-effort sau chờ, loadPreClick ghi trong JSON).
  **G1 = [02:42:33Z, 02:43:36Z] (63 s). D = [02:43:36Z, 03:13:23Z] (29m47s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 7/12 + a 5/8 = **12/20 = 60,0% → SAMPLER297-ON 02:55:33Z** (log T9 `round297-t9/early-rate297.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 03:15:16–03:26:23Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1. Mọi output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 03:26:48–03:28:25Z, 343.859 file, epoch tính từ ISO bằng `datetime`; stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 296 | Đợt 297 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 5, b 5, c 6, d 7, smoke 4); không chuỗi ≥3; playFalse=0 | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 7, c 8, d 7, smoke 3); 1 chuỗi ≥3 ở a (idx 420–422); playFalse=0 mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 60,0%; 1 watcher T9; bao b/c/d) | ON 30 → **31 đề xuất** |
| Drift S2 (clusters/raw/kept) | 69/558/485 | **65/558/416 — tốt 2/3 (clusters −4, kept −69; raw BẰNG 558)** | cải thiện 1 → **parent phán (raw không tốt hơn)** |
| N11b | n 130 (median 2,474, mean 3,196, ĐẠT 118/130) | **n 131** (+1 điểm a 2,480; median 2,475, mean 3,190, ĐẠT 119/131) | — |
| J live ph1 | 36/36, 0 trượt | **37/37, 0 trượt** (biên hẹp nhất d 8,135 s) | — |
| J15 | 1.431, phân-biệt-thật 37 | **J15>15 s: 1.462, phân-biệt-thật 37**; J12 1.652/227 | — |
| Clamp (i) | 0 (23 clamp, cả 23 MEP-TREN-300) | **(i)=0 đề xuất** (21 clamp, cả 21 MEP-TREN-300; replay ph≤270,6 = 23) | 1 → **2 đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −928, a −231, b −2.358, c −1.674, d −690 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file; PFR records 0) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 29/41 / 41/62 | **28/42 / 38/62** | — |
| DECODE | GIỮ 303 (0 F, ứng viên daemon T9 caveat) | **0 ứng viên ngoài P3/daemon T9 — GIỮ 303 đề xuất** (§13) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 03:28Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười bảy liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 1 chuỗi ≥3 ở a, playFalse=0

- **RMS=0 sau tiếng đầu: long 12, a 7, b 7, c 8, d 7, smoke 3** (extract + final + analyze khớp; tổng driver 41 mẫu, 296: 35). First-sound idx: long 174, a 163, b 205, c 174, d 133, smoke 159. (B) chuỗi ≥3: **1 chuỗi ở a idx 420–422** (296: 0; cặp đôi ở long 448–449/2629–2630/2889–2890, c 444–445, smoke 959–960). `playFalse` Δ: **0 ở mọi pass cả ph1/ph2** (như 296); `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 296).
- Decode đầu ph1: long 2.666, a 2.480, b 4.995, c 3.711, d 2.584 ms (smoke 2.682); rebuild max ph1: long 11.776, a 12.273, b 12.076, c 12.823, d 12.645 ms. loadPreClick long 0,61, a 0,30, b 1,32, c 2,08, d 1,30, smoke 2,94. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–296; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass và đợt này có thêm 1 chuỗi 3 mẫu liên tiếp ở a, nên (A) không đạt theo thước hiện hành, dù playFalse/partialFail vẫn về 0.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 30 → 31 đề xuất

Early-rate 12/20 = 60,0% (long 7/12, a 5/8), cờ 02:55:33Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/49, decode có sampler n=35 (tương quan). Tương quan flush~chromeCpu **r=+0,387 (n=35)** (296: +0,419 n=34); flush~dstate −0,040, flush~busy +0,181, flush~iowait +0,153, flush~steal +0,029, flush~disk-await −0,089 (n=35).

## §10.3 N11b — n 130 → 131 (+1 điểm nhanh)

**a TÍNH (0,30; 2,480)**, b KHÔNG (1,32; 4,995), c KHÔNG (2,08; 3,711), d KHÔNG (1,30; 2,584); long eligible tham chiếu (0,61; 2,666). **n=131, median 2,475, mean 3,190, ĐẠT 119/131** (296: 118/130); tham chiếu n=132 median 2,477, mean 3,186, ĐẠT 120/132.

## §10.4 J live / J15

J live ph1 **37/37, 0 trượt**; biên hẹp nhất: d 8,135 s, b 8,189 s, c 8,199 s, long 8,544 s, a 8,579 s. Max decode ph1: long 11.776, a 12.273, b 12.076, c 12.823, d 12.645 ms. **J15>15 s: 1.462 (từ 1.431), phân-biệt-thật 37 (giữ); J12>12 s: 1.652, phân-biệt-thật 227.** Vọt >2×: 327 cặp (5 mới đợt 297: a#1, b#4, d#1, long#1/#8 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 65/558/416 (296: 69/558/485) — TỐT 2/3, RAW BẰNG

Raw ph1 (FROZEN+MOVING vượt bar): long 141 (132+9), a 93 (90+3), b 205 (202+3), c 85 (79+6), d 34 (32+2). Kept (overBar S2): long 42, a 88, b 184, c 81, d 21. Clusters: long 13, a 13, b 19, c 16, d 4. Raw−kept = 142 mẫu bị lọc lag/stale khỏi over-bar (296: 73). Drift med/p90/max FROZEN: long 0,256/0,448/0,599, a 0,301/0,496/0,707, b 0,323/0,540/0,674, c 0,223/0,448/0,686, d 0,267/0,463/0,653. Clusters −4, raw **±0**, kept −69 — không phải tốt cả 3 như 296; chuỗi cải thiện 1 giữ/tăng là quyền parent phán, P3 chỉ báo số.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **28/42**, mọi pha **38/62**. Pool: 420 file (+5); cold n=402 med 2.225 mean 3.158; rebuild n=2.611 med 5.515 mean 5.477; re-decode n=396 med 1.750 mean 2.414; ph1 n=3.013 med 4.500 mean 5.168. Pearson flush~load1 +0,142, flush~cpu +0,136 (n=4.402). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=0 đề xuất** (21 clamp: long 3, a 4, b 3, c 4, d 4, smoke 3 — cả 21 MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 23; chuỗi 0-(i) 1 → 2 đề xuất, parent phán). Re-decode **5/5 nhanh hơn** (long −928, a −231, b −2.358, c −1.674, d −690 ms). partialFail Δ tổng **0** ở 6/6 file; PFR records 0 ở cả 5 pass driver + smoke.

## §10.9 Records / intervals

Records: long 4.786, a 3.329, b 3.396, c 3.317, d 3.365, smoke 2.118. ph1: 3.634/2.174/2.200/2.185/2.174/978. Sample interval med/max/n>100ms: long 24,7/1.333,6/539; a 17,0/1.207,5/347; b 16,9/2.043,2/346; c 18,4/2.193,0/366; d 22,0/1.731,7/348; smoke 23,6/1.295,9/141. playOk ph1 Δ driver 1.009 (long 303, a 178, b 179, c 171, d 178), smoke 74.

## §11. Đối chiếu / nợ cũ

- (q)-296 giao P3-297 "(A) chuỗi 0/clamp (i)=0/drift/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười bảy, chuỗi GIỮ 0 (§10.1, thêm 1 chuỗi ≥3 ở a); clamp (i)=0 đề xuất (21 MEP, 0 KHAC), chuỗi 1 → 2 đề xuất (§10.6); drift 65/558/416 tốt 2/3 raw bằng (§10.5); DECODE §13 (0 ứng viên ngoài P3/daemon T9); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=302 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot mở đợt; không reboot giữa đợt tới lúc nộp.

## §12. Smoke (S1, att1)

Marker 02:40:29Z, JSON 02:42:33Z, exit 02:43:32Z. First decode 2.682 ms (flush 2.231/2.682, path partial) dưới loadPreClick 2,94. Records 2.118, ph1 978, first-sound idx 159, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên ngoài P3/daemon T9; GIỮ 303 đề xuất

- **Cửa:** S1 [02:40:29Z, 02:42:33Z] theo marker, G1 [02:42:33Z, 02:43:36Z] 63 s, D [02:43:36Z, 03:13:23Z] 29m47s, GO 03:13:23Z. Scan 343.859 file lúc 03:26:48Z; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3** (driver log, long log, driver nohup, smoke JSON/log mtime). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER297-ON, conc b/c/d) + **1 daemon T9**: `round297-t9/early-rate297.log` birth 02:37:32Z (trước S1), mtime 02:55:33Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #121 (#301→#302) 02:34:56Z **trước khi đợt mở** 55 s; không reboot nào khác tới lúc nộp (boot_id kiểm trực tiếp 03:28Z không đổi). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 03:13:23Z; W1 chưa mở tới lúc phân tích (03:15:16–03:26:23Z) + scan (xong 03:28:25Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round297-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND297_P3_LIMITS.md`, `benchmarks/reverse297/audio-probe-297.mjs`, `apps/web/src/lib/reverseAudio297P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND297_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
