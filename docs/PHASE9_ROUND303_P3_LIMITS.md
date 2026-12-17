# PHASE9_ROUND303_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 303.**
Đợt mở 23:35:51Z 14/12/2026 (FREEZE 01:35Z 15/12, hạn cứng 02:35Z). Boot lúc P3 bắt đầu và suốt lúc đo: boot_id `b1fccf62-1889-4fd0-983e-2637c601f4b3`, btime 1797290935 = **23:28:55Z 14/12** — khác boot #312 `22cd3e57` của §14.2-302 (reboot khả năng #132, khả năng #313; T2-303 đã ghi cùng sự kiện); P3 đặt `boot.num=313` cho cả 6 JSON, parent phán số thứ tự. Không reboot nào trong lúc P3 đo (boot_id giữ nguyên từ smoke tới scan, kiểm lại 00:54:43Z).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round303-p3/`.
Neo: aggregate 302 §14.2(k)(n)(q); P3-302 LIMITS. DECODE neo **304** (giữ sau caveat T56-S1 đợt 302), (A) chuỗi **0** (không đạt 22 lần), clamp (i)=1 chuỗi **0**, drift S2 302 = 82/644/532 (tốt 3/3, chuỗi cải thiện 1), sampler BẬT 36.
Tất cả giờ UTC. F tự báo dạng `F-303-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate303.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round303-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-303-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round302-p3` → `round303-p3`, đổi token 302→303 (300 vật lý — giây/Hz/mép 300.x/cửa sổ [270,300]/gop300 — giữ nguyên) rồi sửa tay: (1) `flush-pool303.py` tuple thêm 303 (…301, 302, 303); (2) `r2p303.py` thêm glob `round302-p3`; (3) `final303.py` base N11b n=141 qua đợt 302 (+3 điểm a 1,861, c 3,015, d 2,445; median 2,467, mean 3,135, ĐẠT 129/141 — kiểm lại bằng script trước khi chạy, khớp); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan303.py` cửa 303 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse303/audio-probe-303.mjs` (W1 guard mở rộng, W1_BASES gồm `round303-t4`), `apps/web/src/lib/reverseAudio303P3.test.ts`.
- **Build:** 23:37:17–23:38:49Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–302). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio303P3` 9/9), 23:38:51–23:41:01Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke attempt1 CHẾT VÌ DISK QUOTA (S0):** marker 23:41:11Z, probe dừng sau clip-thêm 23:41:23Z, ghi log lỗi `Disk quota exceeded`, không JSON, marker gỡ sạch (kiểm 23:41:30Z cả 3 đường chính vắng). Ghi home thất bại toàn cục (thử 4 đường đều quota; /tmp ghi được) từ 23:41Z tới khi ghi lại được **00:02:27Z** (vòng kiểm mỗi 30 s, gate-check từng lần; log T9 ghi `quota-recovery-test 00:02:15Z`). P3 không xoá file của lane khác/đợt cũ để giải phóng.
  **S0-quota-abort = [23:41:11Z, 23:41:27Z] — THEO MARKER, không số đo.**
- **Smoke attempt2 exit=0:** marker 00:02:34Z, JSON done 00:04:38Z, exit 00:05:38Z. First decode **3.125 ms** (flush 2.704, path partial, framesFed 1387) dưới loadPreClick 3,95; records 1.996, `boot.num=313`.
  **S1 = [00:02:34Z, 00:04:38Z] — THEO MARKER.**
- **Driver:** bắt đầu 00:05:41Z (`setsid nohup`, BOOT_NUM=313), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 00:10:57Z; a OK att1 00:16:45Z; b OK att1 00:21:48Z; c OK att1 00:27:50Z; d OK att1 00:33:36Z, **GO 00:33:36Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver theo gate-check của lane).
  **G1 = [00:04:38Z, 00:05:41Z] (1m03s). D = [00:05:41Z, 00:33:36Z] (27m55s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 23:37:20Z): early-rate long 5/11 + a 3/7 = **8/18 = 44,4% → SAMPLER303-ON 00:16:48Z** (log T9 `round303-t9/early-rate303.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=49/49/48). P3 không chạy watcher riêng.
- **Phân tích:** 00:35:11–00:51:33Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 00:51:39–00:54:33Z, 363.161 file, epoch tính từ ISO bằng `datetime`; stderr file trống (statx lỗi file P1 headed-parity đã biến mất ghi trong out, §13).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 302 | Đợt 303 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 8, c 5, d 7, smoke 5); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 8, b 7, c 4, d 5, smoke 3); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 68,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 44,4%; 1 watcher T9; bao b/c/d) | ON 36 → **37 đề xuất** |
| Drift S2 (clusters/raw/kept) | 82/644/532 | **76/644/579 — lẫn (clusters −6 tốt, raw 0 giữ, kept +47 xấu)** | cải thiện 1 → **0 đề xuất** |
| N11b | n 141 (median 2,467, mean 3,135, ĐẠT 129/141) | **n 142** (+1 điểm b 2,337; median 2,456, mean 3,130, ĐẠT 130/142) | — |
| J live ph1 | 36/36, 0 trượt | **34/34, 0 trượt** (biên hẹp nhất long 5,135 s) | — |
| J15 | 1.594, phân-biệt-thật 37 | **J15>15 s: 1.620, phân-biệt-thật 37**; J12 1.812/258 | — |
| Clamp (i) | (i)=1 (37 clamp: 36 MEP-TREN-300 + 1 KHAC smoke ph2; replay ph≤270,6 = 21) | **(i)=2 đề xuất** (23 clamp: 21 MEP-TREN-300 + **2 KHAC** c ph1 + long ph2; replay ph≤270,6 = 21) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −1.013, a −661, b −329, c −661, d −886 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 27/41 / 39/60 | **23/39 / 34/60** | — |
| DECODE | ứng viên T56-S1 caveat, GIỮ 304 | **0 ứng viên mọi cửa (§13) — GIỮ 304 đề xuất** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi ba liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 9, a 8, b 7, c 4, d 5, smoke 3** (extract + final + analyze khớp; tổng driver 33 mẫu, 302: 39). First-sound idx: long 168, a 190, b 150, c 175, d 182, smoke 186. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 714–715, 3400–3401; a 1238–1239, 1495–1496, 1804–1805; b 437–438; d 2098–2099). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke**. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 302).
- Decode đầu ph1: long 2.556, a 2.993, b 2.337, c 3.070, d 2.494 ms (smoke 3.125); rebuild max ph1: long 12.334, a 12.229, b 13.550, c 12.606, d 13.040 ms. loadPreClick long 2,83, a 2,89, b 0,32, c 1,37, d 1,84, smoke 3,95. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`) như 291–302; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 36 → 37 đề xuất

Early-rate 8/18 = 44,4% (long 5/11, a 3/7), cờ 00:16:48Z bởi watcher T9 duy nhất (restart 23:37:20Z, log đối chiếu trực tiếp khớp driver P3: pass a OK 00:16:45Z); conc b/c/d n=49/49/48, decode có sampler n=34 (tương quan). Tương quan flush~chromeCpu **r=+0,508 (n=34)** (302: +0,462 n=33); flush~busy −0,011, flush~steal −0,107, flush~iowait −0,040, flush~dstate −0,033, flush~disk-await −0,053 (n=34).

## §10.3 N11b — n 141 → 142 (+1 điểm)

a KHÔNG (2,89; 2,993), **b TÍNH (0,32; 2,337)**, c KHÔNG (1,37; 3,070), d KHÔNG (1,84; 2,494); long không eligible (2,83; 2,556). **n=142, median 2,456, mean 3,130, ĐẠT 130/142** (302: 129/141).

## §10.4 J live / J15

J live ph1 **34/34, 0 trượt**; biên hẹp nhất: long 5,135 s, d 8,074 s, b 8,114 s, c 8,142 s, a 8,631 s. Max decode ph1: long 12.334, a 12.229, b 13.550, c 12.606, d 13.040 ms. **J15>15 s: 1.620 (từ 1.594), phân-biệt-thật 37 (giữ); J12>12 s: 1.812, phân-biệt-thật 258.** Vọt >2×: 384 cặp (9 mới đợt 303: a#1/#6, b#1, c#1/#5, d#1, long#1/#6/#10 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 76/644/579 (302: 82/644/532) — LẪN, không tốt 3/3

Raw ph1 (FROZEN+MOVING vượt bar): long 124 (119+5), a 119 (111+8), b 162 (157+5), c 89 (84+5), d 150 (149+1). Kept (overBar S2): long 102, a 114, b 157, c 82, d 124. Clusters: long 19, a 14, b 15, c 16, d 12. Raw−kept = 65 mẫu bị lọc lag/stale khỏi over-bar (302: 112). Drift med/p90/max FROZEN: long 0,248/0,448/0,655, a 0,290/0,496/0,766, b 0,315/0,530/0,628, c 0,223/0,496/0,933, d 0,290/0,529/0,663. Clusters −6 (tốt), raw 0 (giữ), kept +47 (xấu) — chuỗi cải thiện 1 → 0 là đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **23/39**, mọi pha **34/60**. Pool: 450 file (+5); cold n=432 med 2.210 mean 3.087; rebuild n=2.825 med 5.707 mean 5.603; re-decode n=426 med 1.734 mean 2.361; Pearson flush~load1 +0,124, flush~cpu +0,111 (n=4.760). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=2 đề xuất** (23 clamp: long 4, a 3, b 7, c 4, d 3, smoke 2 — 21 MEP-TREN-300.x(iii) + **2 KHAC: c ph1 idx 1259 ph=260,4667 dpc=+1 dhlr=+1 dpo=+1 dpf=0; long ph2 idx 3693 ph=299,5 dpc=+1 dpo=+2 dpf=0**; replay ph≤270,6 = 21; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán — KHAC đợt này không ở smoke như 301/302). Re-decode **5/5 nhanh hơn** (long −1.013, a −661, b −329, c −661, d −886 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.676, a 3.287, b 3.349, c 3.327, d 3.327, smoke 1.996. ph1: 3.497/2.159/2.163/2.105/2.173/940. Sample interval med/max/n>100ms: long 26,0/1.343,0/596; a 23,9/1.426,0/353; b 21,4/1.366,5/359; c 26,6/1.314,1/349; d 23,8/1.409,4/325; smoke 17,0/1.646,5/173. playOk ph1 Δ driver 1.047 (long 299, a 190, b 191, c 182, d 185), smoke 76.

## §11. Đối chiếu / nợ cũ

- (q)-302 giao P3-303 "(A) chuỗi 0/clamp (i)=1/drift tốt 3/3/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi ba, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=2 đề xuất (2 KHAC c-ph1/long-ph2), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 76/644/579 lẫn (clusters tốt/raw giữ/kept xấu), chuỗi cải thiện 1 → 0 đề xuất (§10.5); DECODE §13 (0 ứng viên, GIỮ 304 đề xuất); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định. Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng (kèm S0 quota-abort). boot.num=313 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo (`b1fccf62…`, btime 1797290935); parent phán số thứ tự boot/reboot.

## §12. Smoke

Attempt1 (S0) chết quota 23:41:11–23:41:27Z, không JSON (§0). Attempt2: marker 00:02:34Z, JSON 00:04:38Z, exit 00:05:38Z. First decode 3.125 ms (flush 2.704/3.125, path partial) dưới loadPreClick 3,95. Records 1.996, ph1 940, first-sound idx 186, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 0 ứng viên mọi cửa; GIỮ 304 đề xuất

- **Cửa:** S0-quota-abort [23:41:11Z, 23:41:27Z] theo marker, S1 [00:02:34Z, 00:04:38Z] theo marker, G1 [00:04:38Z, 00:05:41Z] 1m03s, D [00:05:41Z, 00:33:36Z] 27m55s, GO 00:33:36Z. Scan 00:51:39Z, 363.161 file; stderr trống, out ghi statx lỗi file `round303-p1/headed-parity-main/chrome-userdata/Variations` đã biến mất giữa find và stat.
- **S0: 1 file** = smoke log P3 (birth 23:41:11Z trong cửa, mtime cuối 00:05:38Z do attempt2 ghi tiếp cùng log). **S1: 1 file** = smoke JSON P3 (smoke log không hiện vì birth ở S0 và mtime cuối 00:05:38Z ngoài S1 — giới hạn birth/mtime của scan, ghi rõ). **G1: 5 file, toàn P3** (smoke JSON/log biên, driver log/nohup, long log). **D: 17 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER303-ON, conc b/c/d) + **1 daemon-append ứng viên** (`round303-t9/early-rate303.log` birth 23:37:20Z mtime 00:16:48Z — birth trước S0, họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). **Không ứng viên lane khác ở bất kỳ cửa nào.** Repo-1 đổi trong mọi cửa: **0 file**. dist: 0. **DECODE GIỮ 304 đề xuất.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** khả năng #313 (`b1fccf62…`, btime 23:28:55Z) suốt lúc P3 đo; parent/T01 phán số thứ tự. Mọi số đo nộp trên boot này.
- **Incident quota:** ghi home `Disk quota exceeded` 23:41Z–00:02:27Z giết smoke attempt1 (S0, không JSON) và chặn mọi ghi của P3 trong khoảng đó (vòng kiểm quota mỗi 30 s có gate-check; file `quota-test303.txt` là dấu vết). Không F tự báo cho quota (ngoài kiểm soát lane, marker gỡ sạch, không số đo chọn lọc — smoke chạy lại trọn attempt2, driver 5/5 att1 sau quota); parent phán.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver khởi ngay khi gate sạch 00:05:41Z; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S0, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S0). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round303-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND303_P3_LIMITS.md`, `benchmarks/reverse303/audio-probe-303.mjs`, `apps/web/src/lib/reverseAudio303P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round303-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND303_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
