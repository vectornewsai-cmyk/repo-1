# PHASE9_ROUND294_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 294.**
Đợt mở 17:35:51Z 13/12/2026 trên đĩa (brief ghi 14/12; FREEZE 19:35Z, hạn cứng 20:35Z). Boot mở đợt khả năng **#295** (uptime -s 17:35:05Z, boot_id `d67b0731-22cb-4518-9e6b-0ed344bd6fcf`, btime 1797183305 — reboot 46 s trước khi đợt mở, sau boot #294 của aggregate 293; parent/T01 phán số thứ tự). **Reboot giữa đợt 18:00:21Z** sang khả năng **#296** (`2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9`, btime 1797184821) giữa pass b — xem §0/§13.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round294-p3/`.
Neo: aggregate 293 §14.2 (a)(k)(n)(q); P3-293 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 13 lần), clamp (i)=0 chuỗi **1**, drift S2 293 = 73/559/423.
Tất cả giờ UTC. F tự báo dạng `F-294-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate294.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round294-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong) và việc gỡ marker stale của chính lane sau reboot (§13). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-294-nohup.out`, birth = giây đặt marker D1), resume nohup (`driver-294-resume-nohup.out`, birth = giây đặt marker D2), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 26 script `round293-p3` → `round294-p3`, sed 293→294 rồi sửa tay: (1) `flush-pool294.py` tuple thêm lại 293 (…292, 293, 294); (2) `r2p294.py` thêm lại glob `round293-p3`; (3) `final294.py` N11b base n=126 qua đợt 293 (+1 điểm c 4,346; median 2,474, mean 2,893, ĐẠT 116/126); (4) gate/has_w1 mở rộng 20/10 đường như trên; (5) `decode-scan294.py` cửa 294 (§13).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse294/audio-probe-294.mjs` (W1 guard mở rộng), `apps/web/src/lib/reverseAudio294P3.test.ts`. `node --check` + py_compile + bash -n OK.
- **Build:** 17:37:47–17:39:45Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291/292/293). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio294P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 17:42:08Z, JSON done 17:44:12Z, exit 17:45:11Z. First decode **2.440 ms** (flush 1.950, demux 394) dưới loadPreClick 1,59; records 2.107, `boot.num=295`.
  **S1 = [17:42:08Z, 17:44:12Z] — THEO MARKER.**
- **Driver:** bắt đầu 17:45:16Z trên khả năng #295 (`setsid nohup`, BOOT_NUM=295), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp: long OK att1 17:50:29Z; a OK att1 17:56:35Z; b launch 17:59:37Z rồi **reboot 18:00:21Z giết pass b giữa ghi** (không JSON, marker stale còn ở HF + repo-1, /tmp sạch theo reboot). P3 kiểm không còn process driver, gỡ marker stale 18:01:36Z (gate sạch sau gỡ), chạy **resume b/c/d** trên khả năng #296 (BOOT_NUM=296, marker đặt lại 18:01:38Z): b OK resume-att1 18:09:47Z; c OK 18:15:34Z; d OK 18:20:36Z, **GO 18:20:36Z**, gỡ cả 3 marker. Tổng 5/5 pass (long/a att1 boot #295; b/c/d resume-att1 boot #296), không supersede/ghi đè JSON nào. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ (d launch ở loadPreClick 3,06 sau chờ — số thật ghi §10.1).
  **G1 = [17:44:12Z, 17:45:16Z] (64 s). D1 = [17:45:16Z, 18:00:21Z] (reboot). GAP-reboot = [18:00:21Z, 18:01:38Z]. D2 = [18:01:38Z, 18:20:36Z] (18m58s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/12 + a 4/7 = **13/19 = 68,4% → SAMPLER294-ON 17:56:39Z** (log T9 `round294-t9/early-rate294.log`); sampler bao b/c/d (conc n=50/49/48; b bao bản resume). P3 không chạy watcher riêng.
- **Phân tích:** 18:21:29–18:32:37Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 18:33:29Z, 334.358 file, epoch tính từ ISO bằng `datetime`; stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 293 | Đợt 294 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 3, b 10, c 8, d 4, smoke 3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 14, a 7, b 5, c 7, d 5, smoke 5)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 55,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 68,4%; 1 watcher T9; bao b/c/d) | ON 27 → **28 đề xuất** |
| Drift S2 (clusters/raw/kept) | 73/559/423 | **69/568/465 — clusters tốt hơn, raw/kept xấu hơn (hỗn hợp)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 126 (median 2,474, mean 2,893, ĐẠT 116/126) | **n 126 GIỮ** (0 điểm mới: loadPreClick a 2,18/b 1,20/c 1,75/d 3,06, không pass nào <1,2) | — |
| J live ph1 | 38/38 | **33/33, 0 trượt** (biên hẹp nhất d 5,438 s) | — |
| J15 | 1.369, phân-biệt-thật 32 | **J15>15 s: 1.393, phân-biệt-thật 32**; J12 1.582/209 | — |
| Clamp (i) | 0 (26 clamp: 26 MEP + 0 KHAC) | **(i)=1 đề xuất** (28 clamp: 27 MEP-TREN-300.x(iii) + **1 KHAC** c ph2; replay ph≤270,6 = 19) | 1 → **0 đề xuất** |
| Re-decode [270,300] | 3/5 nhanh hơn | **5/5 nhanh hơn** (long/a/b/c/d −1.130/−471/−697/−996/−1.332 ms) | — |
| PFR | 0 | **0** (6/6 file; 19.990 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 28/43 / 38/61 | **22/38 / 34/59** | — |
| DECODE | GIỮ 303 (0 F, ứng viên P1 caveat) | **1 ứng viên biên S1 của lane khác (T56 daemon log, §13) — parent phán; nếu tính F thì 303 → 304** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 18:35Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười bốn liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 14, a 7, b 5, c 7, d 5, smoke 5** (extract + final + analyze khớp; tổng driver 38 mẫu, 293: 34). First-sound idx: long 133, a 160, b 168, c 145, d 128, smoke 107. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: long 1331–1332/2421–2422, a 2093–2094, c 392–393, d 1489–1490, smoke 401–402/914–915). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha.
- Khoảng mẫu median 23,6–26,6 ms ở long/a/b/c/d, smoke 19,9; max 1.485,3–1.561,8 ms; n>100 ms 313–587/pass; flush ≥6 s ph1 22/38 (early-rate 68,4%); loadPreClick long 2,78, a 2,18, b 1,20, c 1,75, d 3,06, smoke 1,59 — nền tải cao hơn 293 rõ (không pass nào đạt ngưỡng N11b). **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–293; reboot giữa driver chia pass theo boot (long/a #295, b/c/d #296) nhưng (A) có ở mọi pass + smoke trên cả hai boot, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 27 → 28 đề xuất

Early-rate 13/19 = 68,4% (long 9/12, a 4/7), cờ 17:56:39Z bởi watcher T9 duy nhất; conc b/c/d n=50/49/48, decode có sampler n=31 (tương quan). Tương quan flush~chromeCpu **r=+0,561 (n=31)** (293: +0,104 n=33); flush~busy +0,105, flush~iowait −0,056, flush~steal −0,069, flush~disk-await −0,077 (n=31).

## §10.3 N11b — n 126 GIỮ (0 điểm mới)

a KHÔNG (2,18; 2,201), b KHÔNG (1,20 — không <1,2; 2,630), c KHÔNG (1,75; 2,795), d KHÔNG (3,06; 2,949); long không eligible (2,78; 2,630). **n=126, median 2,474, mean 2,893, ĐẠT 116/126 — không đổi.**

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất d 5,438 s (rebuild #5 decode 10,997 s, preload 16,435 s). Max decode ph1: long 12,749, a 11,041, b 12,612, c 8,326, d 10,997 s. **J15>15 s: 1.393 (từ 1.369), phân-biệt-thật 32 (giữ); J12>12 s: 1.582, phân-biệt-thật 209.** Vọt >2×: 311 cặp (10 mới đợt 294). D12 6/2.595, D15 4/2.595, D18 2/2.595 (không mới); K8 99/2.595 (+3: a/b/long-294 rebuild#1).

## §10.5 Drift S2 — 69/568/465 (293: 73/559/423) — HỖN HỢP

Raw ph1 (FROZEN+MOVING vượt bar): long 185 (179+6), a 127 (121+6), b 83 (73+10), c 121 (116+5), d 52 (45+7). Kept (overBar S2): long 133, a 124, b 69, c 100, d 39. Clusters: long 13, a 20, b 14, c 12, d 10. Raw−kept = 103 mẫu bị lọc lag/stale khỏi over-bar (293: 136). Drift med/p90/max FROZEN: long 0,267/0,463/0,695, a 0,290/0,530/0,640, b 0,275/0,463/0,621, c 0,243/0,496/0,799, d 0,301/0,463/0,637. Clusters −4 (tốt hơn), raw +9 và kept +42 (xấu hơn) — không tốt trọn cả 3, chuỗi cải thiện 1 → 0 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **22/38**, mọi pha **34/59**. Pool: 405 file (+5); cold n=387 med 2.223 mean 2.962; rebuild n=2.511 med 5.470 mean 5.439; re-decode n=382 med 1.754; ph1 n=2.898 med 4.404. Pearson flush~load1 +0,162, flush~cpu +0,162 (n=4.244). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=1 đề xuất** (28 clamp: a 9, b 6, c 1, d 4, long 4, smoke 4 — 27 MEP-TREN-300.x(iii) + **1 KHAC** (c ph2 idx 2390, ph=299,6, dpc=+1 dpo=+2); replay ph≤270,6 = 19; chuỗi 0-(i) 1 → 0 đề xuất, parent phán). Re-decode **5/5 nhanh hơn** (long −1.130, a −471, b −697, c −996, d −1.332 ms). PFR 0 ở 6/6 file, tổng 19.990 records (driver 17.883 + smoke 2.107).

## §10.9 Records / intervals

Records: long 4.660, a 3.312, b 3.324, c 3.352, d 3.235, smoke 2.107. ph1: 3.576/2.183/2.175/2.197/2.124/959. Sample interval med/max/n>100ms: long 23,7/1.550,8/587; a 25,5/1.552,4/315; b 23,6/1.529,1/332; c 24,2/1.485,3/322; d 26,6/1.561,8/313; smoke 19,9/1.271,8/157. playOk ph1 Δ driver 1.016 (long 301, a 179, b 176, c 179, d 181), smoke 73.

## §11. Đối chiếu / nợ cũ

- (q)-293 giao P3-294 "(A) chuỗi 0/clamp (i)=0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười bốn, chuỗi GIỮ 0 (§10.1); clamp (i)=1 đề xuất (1 KHAC), chuỗi 1 → 0 đề xuất (§10.6); drift 69/568/465 hỗn hợp; DECODE §13 (1 ứng viên biên lane khác trong S1); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=295 (smoke/long/a) và 296 (b/c/d) — kiểm lại boot_id/btime trong JSON khớp hai boot; reboot giữa driver ghi rõ §0/§13, không pass nào ghi đè.

## §12. Smoke (S1, att1)

Marker 17:42:08Z, JSON 17:44:12Z, exit 17:45:11Z. First decode 2.440 ms (flush 1.950/2.440) dưới loadPreClick 1,59. Records 2.107, ph1 959, first-sound idx 107, (A) smoke 5 RMS=0 sau tiếng đầu.

## §13. DECODE — 1 ứng viên biên lane khác trong S1; parent quyết FINAL

- **Cửa:** S1 [17:42:08Z, 17:44:12Z] theo marker, G1 [17:44:12Z, 17:45:16Z] 64 s, D1 [17:45:16Z, 18:00:21Z] (reboot giết pass b), GAP-reboot [18:00:21Z, 18:01:38Z], D2 [18:01:38Z, 18:20:36Z] 18m58s, GO 18:20:36Z. Scan 334.358 file lúc 18:33:29Z; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 3 file** = 2 P3 (smoke log + smoke JSON) + **1 ứng viên T56**: `round294-t56/replay-watch-294-gen58.log` birth 17:38:05Z (243 s trước marker), **mtime 17:42:08Z — đúng giây đặt marker** (biên đóng của cửa). P3 báo cáo ứng viên, không tự gán F cho lane khác; parent/T4 đối chiếu tự khai T56 (daemon watcher ghi flush đúng giây biên hay ghi trong cửa) rồi phán — nếu tính F thì DECODE 303 → 304, nếu caveat daemon/biên thì GIỮ 303 (tiền lệ ứng viên P1-293/P4-292).
- **G1: 5 file, toàn P3. D1: 9 file** = 8 P3 (driver log/nohup, long/a/b log, long/a JSON, SAMPLER294-ON) + **1 daemon T9**: `round294-t9/early-rate294.log` mtime 17:56:39Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). **GAP-reboot: 2 file, toàn P3** (`run-resume294.sh` + `driver-294-resume-nohup.out`, ghi sau khi gỡ marker stale và gate sạch — marker DECODE không còn trong GAP sau 18:01:36Z). **D2: 11 file, toàn P3** (resume nohup, b/c/d JSON, conc b/c/d, c/d log, driver log, b log). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D1/GAP/D2 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #114 (#294→#295) 17:35:05Z **trước khi đợt mở**; khả năng #115 (#295→#296) 18:00:21Z **giữa driver** (pass b bị giết, resume b/c/d trên boot mới, §0). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 18:20:36Z; W1 chưa mở tới lúc phân tích (18:21:29–18:32:37Z) + scan (xong 18:35:48Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình + 2 file GAP sau khi gỡ marker stale). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round294-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND294_P3_LIMITS.md`, `benchmarks/reverse294/audio-probe-294.mjs`, `apps/web/src/lib/reverseAudio294P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND294_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
