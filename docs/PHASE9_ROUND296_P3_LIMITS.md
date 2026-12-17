# PHASE9_ROUND296_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 296.**
Đợt mở 23:35:51Z 13/12/2026 (FREEZE 01:35Z, hạn cứng 02:35Z 14/12). Boot mở đợt khả năng **#299** (uptime -s 23:35:08Z, boot_id `1e9f2640-91b8-4579-b140-72df87a49d6c`, btime 1797204908 — reboot 43 s trước khi đợt mở, sau boot #298 của aggregate 295; parent/T01 phán số thứ tự). **Reboot ngay giây GO 00:13:17Z** sang khả năng **#300** (`056eaa41-7eae-42a8-8e18-42232f0e93e5`) — driver đã kết thúc bình thường + gỡ marker cùng giây đó, phân tích chạy trên boot mới.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round296-p3/`.
Neo: aggregate 295 §14.2 (a)(k)(n)(q); P3-295 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 15 lần), clamp (i)=3 chuỗi **0**, drift S2 295 = 117/1.104/811.
Tất cả giờ UTC. F tự báo dạng `F-296-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate296.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round296-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-296-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round295-p3` → `round296-p3`, sed 295→296 rồi sửa tay: (1) `flush-pool296.py` tuple thêm lại 295 (…294, 295, 296); (2) `r2p296.py` thêm lại glob `round295-p3`; (3) `final296.py` N11b base n=128 qua đợt 295 (+2 điểm b 19,285/c 27,105; median 2,477, mean 3,211, ĐẠT 116/128); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan296.py` cửa 296 (§13).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse296/audio-probe-296.mjs` (W1 guard mở rộng), `apps/web/src/lib/reverseAudio296P3.test.ts`. `node --check` + py_compile + bash -n OK.
- **Build:** 23:37:19–23:38:57Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–295). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio296P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 23:41:24Z, JSON done 23:43:41Z, exit 23:44:40Z. First decode **21.415 ms** (flush 20.821, path partial, framesFed 1387) dưới loadPreClick 5,36; records 2.038, `boot.num=299`.
  **S1 = [23:41:24Z, 23:43:41Z] — THEO MARKER.**
- **Driver:** bắt đầu 23:44:50Z trên khả năng #299 (`setsid nohup`, BOOT_NUM=299), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp: long OK att1 23:50:02Z; a OK att1 23:55:34Z; b OK att1 00:00:37Z; c OK att1 00:06:55Z; d OK att1 00:13:17Z, **GO 00:13:17Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ (một số pass chạy best-effort sau chờ, loadPreClick ghi trong JSON).
  **G1 = [23:43:41Z, 23:44:50Z] (69 s). D = [23:44:50Z, 00:13:17Z] (28m27s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 10/12 + a 4/8 = **14/20 = 70,0% → SAMPLER296-ON 23:55:41Z** (log T9 `round296-t9/early-rate296.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 00:14:10Z bắt đầu trên khả năng #300 (sau reboot giây GO), jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0 attempt 1, xong 00:24:16Z. Mọi output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 00:24:53–00:29:17Z, 340.003 file, epoch tính từ ISO bằng `datetime`; stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 295 | Đợt 296 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 7, b 5, c 220, d 10, smoke 3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 5, b 5, c 6, d 7, smoke 4); không chuỗi ≥3; playFalse=0 mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 20,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 29 → **30 đề xuất** |
| Drift S2 (clusters/raw/kept) | 117/1.104/811 | **69/558/485 — tốt cả 3** | cải thiện 0 → **1 đề xuất** |
| N11b | n 128 (median 2,477, mean 3,211, ĐẠT 116/128) | **n 130** (+2 điểm a 2,269/c 2,224; median 2,474, mean 3,196, ĐẠT 118/130) | — |
| J live ph1 | 24/27, 3 trượt | **36/36, 0 trượt** (biên hẹp nhất d 7,858 s) | — |
| J15 | 1.403, phân-biệt-thật 37 | **J15>15 s: 1.431, phân-biệt-thật 37**; J12 1.620/221 | — |
| Clamp (i) | 3 (3 KHAC) | **(i)=0 đề xuất** (23 clamp, cả 23 MEP-TREN-300; replay ph≤270,6 = 21) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 2/4 nhanh hơn | **4/5 nhanh hơn** (long −663, a +210, b −951, c −443, d −1.467 ms) | — |
| partialFail Δ | 8 | **0** (6/6 file; PFR records 0) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 7/32 / 13/43 | **29/41 / 41/62** | — |
| DECODE | GIỮ 303 (0 F, ứng viên daemon T9 caveat) | **0 ứng viên ngoài P3/daemon T9 — GIỮ 303 đề xuất** (§13) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 00:29Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười sáu liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass nhưng playFalse=0

- **RMS=0 sau tiếng đầu: long 12, a 5, b 5, c 6, d 7, smoke 4** (extract + final + analyze khớp; tổng driver 35 mẫu, 295: 253). First-sound idx: long 125, a 162, b 174, c 105, d 154, smoke 482. (B) chuỗi ≥3: **0 ở mọi pass** (cặp đôi ở c 731–732, d 1809–1810/2106–2107, smoke 492–493/753–754). `playFalse` Δ: **0 ở mọi pass cả ph1/ph2** (295: b/c/d ph1 >0); `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (295: 8).
- Decode đầu ph1 nhanh trở lại ở driver: long 2.361, a 2.269, b 2.281, c 2.224, d 2.844 ms (smoke 21.415 dưới load 5,36); rebuild max ph1: long 12.639, a 12.730, b 12.643, c 11.513, d 11.326 ms. loadPreClick long 1,07, a 1,02, b 2,60, c 0,44, d 1,51, smoke 5,36. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291–295; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù playFalse/partialFail/chuỗi im lặng dài đều về 0 đợt này.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 29 → 30 đề xuất

Early-rate 14/20 = 70,0% (long 10/12, a 4/8), cờ 23:55:41Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/49, decode có sampler n=34 (tương quan). Tương quan flush~chromeCpu **r=+0,419 (n=34)** (295: +0,335 n=24); flush~dstate −0,243, flush~busy −0,066, flush~iowait −0,201, flush~steal −0,315, flush~disk-await +0,067 (n=34).

## §10.3 N11b — n 128 → 130 (+2 điểm nhanh)

**a TÍNH (1,02; 2,269)**, b KHÔNG (2,60; 2,281), **c TÍNH (0,44; 2,224)**, d KHÔNG (1,51; 2,844); long eligible tham chiếu (1,07; 2,361). **n=130, median 2,474, mean 3,196, ĐẠT 118/130** (295: 116/128); tham chiếu n=131 median 2,473, mean 3,189, ĐẠT 119/131.

## §10.4 J live / J15

J live ph1 **36/36, 0 trượt**; biên hẹp nhất: d 7,858 s, c 8,241 s, long 8,180 s, b 8,411 s, a 8,589 s. Max decode ph1: long 12.639, a 12.730, b 12.643, c 11.513, d 11.326 ms. **J15>15 s: 1.431 (từ 1.403), phân-biệt-thật 37 (giữ); J12>12 s: 1.620, phân-biệt-thật 221.** Vọt >2×: 322 cặp (8 mới đợt 296, toàn rebuild#1/c#6/d#6/long#10 sau decode nhanh).

## §10.5 Drift S2 — 69/558/485 (295: 117/1.104/811) — TỐT CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 192 (183+9), a 29 (28+1), b 52 (51+1), c 153 (147+6), d 132 (128+4). Kept (overBar S2): long 144, a 29, b 52, c 148, d 112. Clusters: long 24, a 8, b 11, c 12, d 14. Raw−kept = 73 mẫu bị lọc lag/stale khỏi over-bar (295: 293). Drift med/p90/max FROZEN: long 0,282/0,496/0,961, a 0,223/0,401/0,640, b 0,209/0,430/0,629, c 0,334/0,530/0,961, d 0,290/0,507/0,651. Clusters −48, raw −546, kept −326 — tốt trọn cả 3, chuỗi cải thiện 0 → 1 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **29/41**, mọi pha **41/62**. Pool: 415 file (+5); cold n=397 med 2.223 mean 3.163; rebuild n=2.574 med 5.482 mean 5.442; re-decode n=391 med 1.753 mean 2.423; ph1 n=2.971 med 4.410 mean 5.138. Pearson flush~load1 +0,145, flush~cpu +0,139 (n=4.340). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=0 đề xuất** (23 clamp: long 7, a 4, b 4, c 5, d 3, smoke 0 — cả 23 MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 21; chuỗi 0-(i) 0 → 1 đề xuất, parent phán). Re-decode **4/5 nhanh hơn** (long −663, a +210, b −951, c −443, d −1.467 ms). partialFail Δ tổng **0** ở 6/6 file; PFR records 0 ở cả 5 pass driver + smoke.

## §10.9 Records / intervals

Records: long 4.667, a 3.221, b 3.354, c 3.416, d 3.376, smoke 2.038. ph1: 3.503/2.086/2.193/2.247/2.211/821. Sample interval med/max/n>100ms: long 23,6/1.497,2/718; a 25,5/1.293,8/514; b 18,1/1.364,7/506; c 18,1/1.386,5/482; d 18,2/6.123,1/480; smoke 17,4/3.613,2/313. playOk ph1 Δ driver 1.014 (long 294, a 179, b 173, c 187, d 181), smoke 52.

## §11. Đối chiếu / nợ cũ

- (q)-295 giao P3-296 "(A) chuỗi 0/clamp (i)=3/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười sáu, chuỗi GIỮ 0 (§10.1, playFalse=0 nhưng RMS=0 mọi pass); clamp (i)=0 đề xuất (23 MEP, 0 KHAC), chuỗi 0 → 1 đề xuất (§10.6); drift 69/558/485 tốt cả 3; DECODE §13 (0 ứng viên ngoài P3/daemon T9); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=299 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot mở đợt; reboot giây GO 00:13:17Z chỉ đổi boot phân tích, không pass nào ghi đè.

## §12. Smoke (S1, att1)

Marker 23:41:24Z, JSON 23:43:41Z, exit 23:44:40Z. First decode 21.415 ms (flush 20.821/21.415, path partial) dưới loadPreClick 5,36. Records 2.038, ph1 821, first-sound idx 482, (A) smoke 4 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên ngoài P3/daemon T9; GIỮ 303 đề xuất

- **Cửa:** S1 [23:41:24Z, 23:43:41Z] theo marker, G1 [23:43:41Z, 23:44:50Z] 69 s, D [23:44:50Z, 00:13:17Z] 28m27s, GO 00:13:17Z. Scan 340.003 file lúc 00:24:53Z; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3** (driver log, long log, driver nohup, smoke JSON/log mtime). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER296-ON, conc b/c/d) + **1 daemon T9**: `round296-t9/early-rate296.log` birth 23:37:55Z (trước S1), mtime 23:55:41Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #118 (#298→#299) 23:35:08Z **trước khi đợt mở**; khả năng #119 (#299→#300) 00:13:17Z **đúng giây GO** (driver kết thúc bình thường + gỡ marker cùng giây; phân tích trên boot mới trọn §0). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 00:13:17Z; W1 chưa mở tới lúc phân tích (00:14:10–00:24:16Z) + scan (xong 00:29:17Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round296-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND296_P3_LIMITS.md`, `benchmarks/reverse296/audio-probe-296.mjs`, `apps/web/src/lib/reverseAudio296P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND296_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
