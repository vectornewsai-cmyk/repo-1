# PHASE9_ROUND292_P3_LIMITS.md

**Lane P3 — (A) / drift / sampler v2 / DECODE. Đợt 292.**
Đợt mở 11:35:51Z 13/12/2026 (18:35:51 +07); FREEZE 13:35Z; hạn cứng 14:35Z.
Boot mở đợt khả năng **#292** (uptime -s 11:33:42Z, boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72`, btime 1797161622 — reboot ngay trước khi đợt mở, sau boot #291 cuối đợt 291; parent/T01 phán số thứ tự). Không reboot giữa đợt tới lúc nộp (kiểm trực tiếp lúc nộp: boot không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round292-p3/`.
Neo: aggregate đợt 291 `docs/PHASE9_ROUND291_LIMITS.md` §9+§14.2(k)(n)(q); P3-291 LIMITS. DECODE neo **303**, (A) chuỗi **0** (không đạt 11 lần), clamp (i)=2 chuỗi 0, drift S2 291 = 64/597/450.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-292-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh (`check-gate292.sh`, 8 marker gồm /tmp + repo-1 + hidden_files + round292-t4) `|| exit 1`, trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round291-p3` → `round292-p3`, sed 291→292 rồi sửa tay các bẫy: (1) `flush-pool292.py` tuple thêm lại 291 (…290, 291, 292); (2) `r2p292.py` thêm lại glob `round291-p3`; (3) `final292.py` N11b base n=124 qua đợt 291 (+2 điểm đợt 291: b 3,019, c 2,493; median 2,470, mean 2,862, ĐẠT 115/124 — kiểm lại bằng script khớp); nhãn legacy "decode 285" trong flush-pool giữ nguyên như các đợt trước (số liệu là của đợt hiện tại).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse292/audio-probe-292.mjs`, `apps/web/src/lib/reverseAudio292P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 11:37:50–11:39:46Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt bundle đợt 291). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio292P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 11:42:21Z, JSON done 11:44:44Z, exit 11:45:44Z. First decode **20.780 ms** (flush 19.881, demux 303) dưới loadPreClick 9,38/4,28/1,93; records 2.149, `boot.num=292` đúng.
  **S1 = [11:42:21Z, 11:44:44Z] — THEO MARKER.**
- **Driver:** bắt đầu 11:45:49Z trên khả năng #292 (`setsid nohup`, BOOT_NUM=292), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp, gỡ khi toàn bộ driver xong: long OK att1 11:51:35Z; a OK att1 12:01:17Z; b OK att1 12:10:38Z; c OK att1 12:18:46Z; d OK att1 12:25:58Z, **GO 12:25:58Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè, không reboot giữa cửa. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ.
  **G1 = [11:44:44Z, 11:45:49Z] (65 s). D1 = [11:45:49Z, 12:25:58Z] (40m09s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 11/13 + a 4/6 = **15/19 = 78,9% → SAMPLER292-ON 12:01:23Z** (log T9 `round292-t9/early-rate292.log`); sampler bao b/c/d (conc n=55/53/53). P3 không chạy watcher riêng.
- **Phân tích:** 12:27:11–12:41:24Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 12:42:19–12:45:43Z, 325.877 file; epoch tính từ ISO bằng `datetime`. stderr có dòng stat không thấy file (gồm `round292-p1/headed-parity-main/shaky720__none.rgb` — file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 291 | Đợt 292 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 3, b 4, c 3, d 7, smoke 3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 9, b 10, c 6, d 8, smoke 1)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 75,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 78,9%; 1 watcher T9; bao b/c/d) | ON 25 → **26 đề xuất** |
| Drift S2 (clusters/raw/kept) | 64/597/450 | **127/1.068/871 — xấu hơn cả 3** | cải thiện 1 → **0 đề xuất** |
| N11b | n 124 (median 2,470, mean 2,862, ĐẠT 115/124) | **n 125** (+1: d 5,308; median 2,473, mean 2,882, ĐẠT 115/125) | — |
| J live ph1 | 37/37 | **33/33, 0 trượt** (biên hẹp nhất b 0,078 s) | — |
| J15 | 1.310, phân-biệt-thật 20 | **J15>15 s: 1.340, phân-biệt-thật 32**; J12 1.526/195 | — |
| Clamp (i) | 2, chuỗi GIỮ 0 | **(i)=1 đề xuất** (15 clamp: 14 MEP-TREN-300.x(iii) + 1 KHAC; replay ph≤270,6 = 15) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 2/5 nhanh hơn | **3/5 nhanh hơn** (long/a/c −15.441/−2.461/−79 ms; b/d +647/+10.585 ms) | — |
| PFR | 0 | **0** (6/6 file; 20.251 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 29/42 / 39/61 | **30/38 / 42/56** | — |
| DECODE | GIỮ 303 (0 F) | **1 ứng viên trong S1 của lane khác (P4 scratch log, §13) — parent phán; nếu tính F thì 303 → 304** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (cả 3 cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 12:45Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười hai liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 12, a 9, b 10, c 6, d 8, smoke 1** (extract + final + analyze khớp; tổng driver 45 mẫu, 291: 24). First-sound idx: long 369, a 186, b 177, c 215, d 210, smoke 498. (B) chuỗi ≥3: **b 1 chuỗi (210–212, 3 mẫu)**, còn lại 0 (cặp 2 mẫu: long 473–474, a 254–255/1641–1642/1957–1958, b 1390–1391, d 492–493/2024–2025). `playFalse` Δ: ph1 b **3**, còn lại 0; ph2 a **6**, b **2**, còn lại 0 (pf292/extract292 — khác đợt 291 Δ=0 mọi pass); `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha.
- Khoảng mẫu median 14,2–17,0 ms ở long/a/b/c/d, smoke 14,0; max 2.549–4.104 ms; n>100 ms 362–653/pass; flush ≥6 s ph1 30/38 (early-rate 78,9%); loadPreClick long 3,78, a 2,83, b 3,01, c 3,82, d 0,33, smoke 9,38. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291; drift xấu hơn cả 3 (§10.5), (A) có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 25 → 26 đề xuất

Early-rate 15/19 = 78,9% (long 11/13, a 4/6), cờ 12:01:23Z bởi watcher T9 duy nhất; conc b/c/d n=55/53/53, decode có sampler n=30 (tương quan). Tương quan flush~chromeCpu **r=−0,229 (n=30)** (291: +0,496 n=33); flush~busy −0,007, flush~iowait −0,099, flush~steal +0,100, flush~disk-await +0,094 (n=30).

## §10.3 N11b — n 124 → 125

d **TÍNH** (loadPreClick 0,33; 5,308 ms — trên ngưỡng ĐẠT 5 s nên ĐẠT không tăng), a KHÔNG (2,83; 5,412), b KHÔNG (3,01; 4,488), c KHÔNG (3,82; 5,064); long không eligible (3,78; 18,470). **n=125, median 2,473, mean 2,882, ĐẠT 115/125.**

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất b 0,078 s (rebuild #3 decode 24,922 s, preload 25 s). Max decode ph1: long 18,470, a 15,820, b 24,922, c 15,116, d 16,502 s. **J15>15 s: 1.340 (từ 1.310), phân-biệt-thật 32 (từ 20); J12>12 s: 1.526, phân-biệt-thật 195.** Vọt >2×: 293 cặp (3 mới đợt 292). D12 6/2.524, D15 4/2.524, D18 2/2.524 (mỗi thước +1 do b-292 rebuild#2 decode 19,620 s); K8 93/2.524 (+1: b-292).

## §10.5 Drift S2 — 127/1.068/871 (291: 64/597/450) — XẤU HƠN CẢ 3

Raw ph1 (FROZEN+MOVING): long 269 (250+19), a 265 (258+7), b 74 (59+15), c 226 (215+11), d 234 (226+8). Kept (overBar S2): long 187, a 230, b 64, c 183, d 207. Clusters: long 32, a 27, b 12, c 27, d 29. Raw−kept = 197 mẫu bị lọc lag/stale khỏi over-bar (291: 147). Drift med/p90/max FROZEN: long 0,301/0,507/1,445, a 0,347/0,587/0,895, b 0,201/0,463/0,895, c 0,330/0,530/0,631, d 0,256/0,563/0,783. Clusters +63, raw +471, kept +421 — xấu trọn cả 3, chuỗi cải thiện 1 → 0 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **30/38**, mọi pha **42/56**. Pool: 395 file (+5); cold n=377 med 2.223 mean 2.979; rebuild n=2.440 med 5.366 mean 5.383; re-decode n=372 med 1.785; ph1 n=2.817 med 4.266. Pearson flush~load1 +0,173, flush~cpu +0,173 (n=4.124). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=1 đề xuất** (15 clamp: a 5, b 3, c 3, d 0, long 4, smoke 0 — 14 MEP-TREN-300.x(iii) + **1 KHAC: long ph1 idx 3294, ph=190,3, dpc=+1 dhlr=+1 dpo=+1**; replay ph≤270,6 = 15; chuỗi 0-(i) GIỮ 0 đề xuất, parent phán KHAC). Re-decode **3/5 nhanh hơn** (long −15.441 ms, a −2.461, b **+647**, c −79, d **+10.585**). PFR 0 ở 6/6 file, tổng 20.251 records (driver 18.102 + smoke 2.149).

## §10.9 Records / intervals

Records: long 4.833, a 3.249, b 3.186, c 3.375, d 3.459, smoke 2.149. ph1: 3.612/2.139/1.968/2.237/2.291/1.019. Sample interval med/max/n>100ms: long 14,4/3.852,5/653; a 15,6/2.549,0/362; b 17,0/4.103,5/375; c 14,2/3.811,4/378; d 14,3/2.668,7/381; smoke 14,0/3.405,9/162. playOk ph1 Δ driver 931 (long 246, a 161, b 162, c 162, d 156), smoke 44.

## §11. Đối chiếu / nợ cũ

- (q)-291 giao P3-292 "(A) chuỗi 0/clamp (i)=2/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười hai, chuỗi GIỮ 0 (§10.1); clamp (i)=1 đề xuất, chuỗi GIỮ 0 (§10.6); drift 127/1.068/871 xấu hơn cả 3; DECODE §13 (1 ứng viên lane khác trong S1); mọi ghi qua gate-check mọi đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=292 cả 6 file — kiểm lại boot_id/btime lúc nộp: boot hiện tại 33648f3b từ 11:33:42Z, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 11:42:21Z, JSON 11:44:44Z, exit 11:45:44Z. First decode 20.780 ms (flush 19.881/20.780) dưới loadPreClick 9,38. Records 2.149, ph1 1.019, first-sound idx 498, (A) smoke 1 RMS=0 sau tiếng đầu.

## §13. DECODE — 1 ứng viên lane khác trong S1; parent quyết FINAL

- **Cửa:** S1 [11:42:21Z, 11:44:44Z] theo marker, G1 [11:44:44Z, 11:45:49Z] (65 s), D1 [11:45:49Z, 12:25:58Z] (40m09s, GO 12:25:58Z, 5/5 att1). Scan 325.877 file; stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 3 file** = 2 P3 (smoke log + smoke JSON) + **1 ứng viên P4**: `round292-p4/scratch/playfalse292-run-stdout.log` birth 11:42:15Z (trước marker 6 s), **mtime 11:42:29Z — 8 s SAU khi marker DECODE đặt 11:42:21Z**. P3 báo cáo ứng viên, không tự gán F cho lane khác; parent/T4 đối chiếu tự khai P4 (ghi tiếp vào file đã mở trước marker hay ghi mới trong cửa) rồi phán — nếu tính F thì DECODE 303 → 304, nếu caveat thì GIỮ 303.
- **G1: 5 file, toàn P3. D1: 17 file** = 16 P3 (driver/long/a/b/c/d log + 5 JSON + SAMPLER292-ON + conc b/c/d + nohup) + **1 daemon T9**: `round292-t9/early-rate292.log` mtime 12:01:23Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D1 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #111 (#291→#292) 11:33:42Z **trước khi đợt mở** (11:35:51Z); không reboot giữa cửa DECODE. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 12:25:58Z; W1 chưa mở tới lúc phân tích (12:27:11–12:41:24Z) + scan (xong 12:45:43Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE. **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round292-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND292_P3_LIMITS.md`, `benchmarks/reverse292/audio-probe-292.mjs`, `apps/web/src/lib/reverseAudio292P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND292_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
