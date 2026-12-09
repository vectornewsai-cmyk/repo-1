# PHASE9_ROUND263_P4_LIMITS.md — P4-263 (parity / đối chiếu chéo)

**Đợt 263** (đợt thứ 71 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 02:35:51Z 09/12/2026 (09:35:51 +07 09/12). Hạn cứng: 05:35:51Z. Hạn nộp sớm: ~04:35:51Z.
Nộp: ~04:44Z (sau hạn nộp sớm ~9 phút — do guards + đo lại độc lập ducking/1-clip/preview + chờ T56/T9 nộp).

Boot lúc mở: #234 (btime 1796781794 = 02:03:14Z, boot_id `1590cd9a-6ab3-4870-b090-83fc54fbc5d7`).
Boot lúc nộp: **#235** (btime 1796788427 = 03:53:47Z, boot_id `a7258278-1fa8-4bb8-a2e3-01990d43d69f` — **reboot #54 giữa đợt ~03:53:47Z**).
Parent đóng 262 trên #233.

Neo parent-262 (agg 58.449 B / `b89f5c74`, ĐỢT SẠCH #43, (q) parent-262 = 59):
r262 = 14/30/30/29; 204–262 = **748/3.163/2.970/2.926** + 1 file oversize 6,4 MB chưa quyết.
DECODE 129; STALE 24; Marker 153; n (m) 120/142; F-218 47; ENOSPC chuỗi 133; OUTAGE tổng 23.

Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-p4/` (+ `scratch/`).
**TBD: 0.**

## §0. Verdict

- **N2a lần 65: HOLD UNMET (chuỗi 64 → 65 đề xuất).** 3 run: **55/56, noted 11**; chỉ FAIL
  `N2a-pitch-artifact-440`, số bit-identical 262 và giống nhau cả 3 run.
- **P1 arm F mới: GIẢ THUYẾT BỊ BÁC BỎ.** F stab10 pooled **19,0596** tệ hơn B (frame-2)
  **17,4114** đúng **+1,65**; không arm nào ≤ 15. **H1 VẪN MỞ.** Means pooled 261+262+263
  KHỚP P1 từng số 4 chữ số; field-diff F rep1/rep2 **1.100 field, 0 diff**; reseed-scan
  byte-identical; seek-compare rows identical.
- **P2 tone 0/56 ĐẠT, max 0,051036 dB — chuỗi 17 → 18 đề xuất** (biên mỏng lại 0,0072 → 0,0040 dB).
  VID 0/28 ĐẠT, max 0,054872 dB (cải thiện mạnh từ 0,107105). VID cửa sổ đầu **3/4 sạch**,
  chuỗi GIỮ 0. **Đồng hồ (ii) KHÔNG ĐẠT theo luật chữ** (2 pass yên đầu q1 2/4 + q4 4/4);
  **ngã rẽ q4+q5+q6** (3 pass yên liên tiếp đều 4/4) cho parent phán. Volkey 8/8 v2,
  max 0,1613 dB. **W1' 4/4 ĐẠT, max 0,0296 dB, chuỗi ≤0,0315 dB 1 → 2 đề xuất.**
  Audiomix 6-spec KHỚP 262 từng số; RMS đo lại từ WAV gốc <0,0005 dB.
- **Postfix flat/nested: KHÔNG byte-identical — CHUỖI SẠCH 8 GÃY → 0 đề xuất**
  (lần đầu kể từ khi có streak; flat240.wav `9247185e` vs nested240.wav `5fc2ecd2`).
- **Ducking / 1-clip / preview đa-lá: ĐÃ ĐO LẠI ĐỘC LẬP LẦN ĐẦU** (caveat 262 đã đóng):
  ducking M0 0,0000 / M1 −1,2185/−1,2381 dB KHỚP P2; 1-clip grid KHỚP P2 cả 32 ô +
  IDENTICAL 262; preview đa-lá max |Δ| aligned **0,0065 dB**, warmup 329 — KHỚP P2.
- **P3: (A) KHÔNG ĐẠT** (1 mẫu pass a idx 640, khoang đói 3.046,9 ms), chuỗi GIỮ 0.
  final/analyze/clamp-scan chạy lại **byte-identical**; N11b n=84 median 2,369 mean 3,008
  DAT 76/84 KHỚP final263 từng số; early-rate **0/15 → sampler v2 KHÔNG CHẠY**;
  drift clusters 88 / kept 628 (thô tính lại 631, lọc lag −3).
- **DECODE: 2 cách đọc — parent phán.** Đọc cơ học (P3/T4/P4 quét mtime): **1 F**
  (`round263-t9/b2-spikes.log`, mtime 03:25:03Z trong D1) → **129 → 130**.
  Đọc tiền lệ (T9-263 §8: daemon đo lường append trong DECODE không tính ở 261/262)
  → **0 F, GIỮ 129**. P4 trình cả hai (xem §2.7).
- **84l10-clean: TRANH CHẤP — parent phán.** T8 (owner) wk 84l10 FAIL trên #235 → GÃY 1 → 0;
  T56 wk 84l10 PASS trên CÙNG boot #235 (sau verify PASS) → GIỮ 1 (xem §7.6).
- **O8 FULL PASS — chuỗi 12 → 13 đề xuất** (T8, xác minh độc lập từ JSON).
  **86n2-clean 8 → 9 đề xuất** (T8 + T56 khớp). Stall 85m4: đợt sạch thứ 9.
- **Guards: fail-stop rc=3; tsc-fromroot rc=0; tsc-appsweb rc=0; vite CỐ Ý KHÔNG chạy
  (novite); parity-test PASS 40; wide 20/20; playfalse mock FIX (A) đã kiểm chứng;
  playfalse A/B PASS.**
- **Tự báo P4: 0 file P4 có mtime trong cửa DECODE/W1** (xác nhận bởi P3, T4 ×2, quét của
  chính P4 — xem §8).
- **T5-263 CHƯA NỘP lúc P4 chốt** — chỉ có DRAFT (T9-263 §10 đã đọc: pin #231 KHÔNG GHIM;
  pin #232 KĐDK; E-247 GIỮ 11). Parent/T10 dùng LIMITS chính thức của T5 khi có.
- **Reboot #54 giữa đợt** (xem §7.9): #234 sống 6.633 s; /tmp wipe lần 2 trong đợt —
  mọi report P4 đã ở kit nên không mất gì.

## §1. N2a lần 65 — HOLD UNMET (chuỗi 64 → 65 đề xuất)

- Wrapper `scripts/parity263-run.mjs` (sed từ 262; đã sửa lại comment `wStart(262,73)` mà sed
  đổi nhầm thành `wStart(263,73)` — chỉ comment, code `S0 = 285.73` không đổi).
- run1: wrapper attempt1, rc=1 (kỳ vọng), xong 02:41:11Z TRƯỚC S1 (sạch).
  Report `parity263-report-runrun1.json`, generatedAt 2026-12-09T02:41:11.002Z,
  md5 `08dcb68e2a185ed9a8ad3836c8b845b7`, 101.919 B.
- run2: xong 03:33:37.866Z, md5 `585bc59e8a8d74c6baf0c9d089524284`, 101.919 B.
  run3: xong 03:34:03.003Z, md5 `e708c75c3edb272842cc2ea5413ebf9e`, 101.919 B.
  Cả hai chạy sau GO 03:25:11Z, không cờ W1. Lưu ý: lần chạy run3 đầu (03:32Z) chết theo
  session exec bị teardown (log 72 B), đã khởi động lại bằng `setsid` 03:33:17Z và thành
  công attempt1.
- Cả 3 run: **55/56, noted 11; chỉ FAIL N2a-pitch-artifact-440, số bit-identical 262 và
  giống nhau cả 3 run** (worst_err_st 0,39800236722239146; worst_AM_depth 0,533859756390392;
  worst_sideband_ratio 0,16009137668798298). Chỉ khác nhau ở 4 giá trị wall-clock ffmpeg
  N11b-decode-time (biến thiên kỳ vọng): run1 chirp 0,475 / longA 2,191 / polluted 1,582 /
  longB 1,915 s; run2 0,262 / 1,336 / 1,091 / 2,075 s; run3 0,171 / 0,598 / 0,578 / 0,653 s.
- Đề xuất: **N2a lần 65: HOLD UNMET (chuỗi 64 → 65)**.

## §2. Đối chiếu P3-263 (P3 LIMITS đã nộp ~03:38Z, 54.232 B / `6ac6b514`)

Cửa thật 263 (P3 §13.1, khớp quét P3 + quét độc lập của P4):
**S1 [02:45:23Z, 02:48:21Z], G1 [02:48:21Z, 02:48:31Z] 10 s, D1 ĐƠN [02:48:25Z, 03:25:11Z]**
— driver bắt đầu TRONG G1 (chồng 6 s). **GO 03:25:11Z.** Smoke + driver cùng boot #234,
5/5 OK att1, không reboot giữa D1. Bundle kGV2iAMw md5 `ca7c2bf1` (không đổi).

### §2.1 final263.py / analyze263.py / clamp-scan — chạy lại BYTE-IDENTICAL

- **final263.py chạy lại: BYTE-IDENTICAL**, md5 `6abd2203382fa67f281471edd9cd7441`.
- **analyze263.py chạy lại: 6/6 section byte-identical** (a 456 / b 397 / c 466 / d 425 /
  long 678 / smoke 247 dòng; tổng 2.669; P3 chạy thứ tự a,b,c,d,long,smoke; P4 chạy
  long,a,b,c,d,smoke).
- **clamp-scan chạy lại: BYTE-IDENTICAL** (62 dòng).
- Các số P3 đã xác minh qua final/analyze/clamp-scan identical: records driver 35.181
  (long 9.681 / a 6.475 / b 6.353 / c 6.349 / d 6.323), smoke 3.881, tổng 39.062;
  recCount quirk: cả 6 = len−1 (long 9.680, a 6.474, b 6.352, c 6.348, d 6.322, smoke 3.880);
  playOk Δ ph1-only driver 1.029 (long 305 / a 183 / b 177 / c 181 / d 183), smoke 75;
  playOk toàn-pass driver 1.477 (countersEnd long 397 / a 271 / b 267 / c 266 / d 276),
  smoke 168; loopAheadScheduled driver 1.952 (514/364/359/354/361), Adopted 478
  (117/94/94/88/85), smoke 214/47; holdLoopRestart ph1 driver 2 (a 1 + b 1), smoke 1;
  toàn-file driver 3 (b=2), smoke 1; playFalse 0 mọi pass/pha (kể cả smoke ph2;
  pf263-out: ph2 playOk Δ long 92 / a 88 / b 90 / c 85 / d 93 / smoke 93);
  PFR 0/351; J live ph1 27/27 (long 8 / a 5 / b 4 / c 5 / d 5), biên hẹp nhất a 11,574 s
  (rebuild #5 decode 3,426 s); J15 0/1.574, biên 0,318 s KHÔNG ĐỔI (lần thứ 28);
  J15>15 s 631 GIỮ, phân biệt thật 6 GIỮ; J12>12 s 783 GIỮ, phân biệt thật 26 GIỮ;
  vọt >2× 89 cặp, mới 0; re-decode long −361 / a +734 / b −154 / c −895 / d −588,
  lũy kế 166/220 → 170/225; flush ≥6 s ph1 0/32, mọi pha 0/48; demux >900 ms 0,
  pool GIỮ 77.

### §2.2 (A) — KHÔNG ĐẠT, chuỗi GIỮ 0

- **1 mẫu pass a idx 640, ph 290,3, t 32.781,7 ms, ctxT 20,692** (khoang đói 3.046,9 ms,
  ctxT jump +2,601 s); 0 chuỗi ≥3; **(A) KHÔNG ĐẠT, chuỗi đề xuất GIỮ 0** (đã 0 từ 262).
  Loop restart ngay sau tại a idx 641 (không kèm clamp). Khoang đói lớn thứ hai pass c
  1.076,5 ms (ph 298,67) KHÔNG thành mẫu.
- ctxT jumps xác minh độc lập từng pass: long 0,441 (idx 6, ph 300,6), a 2,601 (idx 640,
  ph 290,3), b 0,302 (idx 2344, ph 255,5), c 0,900 (idx 208, ph 298,67), d 0,348
  (idx 3998, ph 225,43), smoke 0,470 (idx 12, ph 300,6). Sample-interval max: long 529,2 /
  a 3.046,9 / b 383,4 / c 1.076,5 / d 444,3 / smoke 617,1 ms — khớp P3 §10.9/§13.1.

### §2.3 Clamp chi tiết

- Driver **38 bước Δ44** (36 mép trên (iii) + 1 (i) + 1 KHAC); smoke **11 bước Δ14**
  (10 (iii) + 1 KHAC); ph1-only driver 21 bước Δ25 (a 1/Δ1, b 4/Δ6, c 6/Δ7, d 5/Δ5,
  long 5/Δ6); smoke ph1 7 bước Δ8; replay ph≤270,6: driver 2, smoke 1 → 3.
- **(i) = 1: b ph1 idx 1653, ph 270,5333, dpc=+1, dhlr=+1** — lần đầu có (i) kể từ 259,
  ĐỨT chuỗi 0 của 260/261/262; trùng đúng loop restart duy nhất của pass b ở ph1
  (idx 1653, ctxT 37,663). KHAC: b ph2 idx 6013 ph 270,4; smoke ph1 idx 1730 ph 270,5
  (cả hai dpc=+1, dhlr=+1). Danh sách dpc=+2 (đã sửa attribution — lần tính đầu bằng
  python gán nhầm event của smoke cho "long"): a ph2 4568; b ph1 153/156 + ph2 4413;
  c ph1 168; long ph1 177; smoke ph1 189 + ph2 2104/2107.

### §2.4 N11b — n=84, median 2,369, mean 3,008, DAT 76/84 — KHỚP final263 từng số

- Lần chạy đầu SAI base (script sed-copy giữ base n=80 của 261 → n=81, mean 3,032,
  median 2,380, DAT 73/81 — SAI). Đã sửa base thành n=83 (base80 + điểm mới 262:
  a 2,226 / b 2,496 / d 2,359; tổng 250,098) và chạy lại: **n=84, median 2,369,
  mean 3,008, DAT 76/84 — KHỚP final263 từng số** (sorted list khớp element-wise).
  Chỉ d tính (2,535; loadPreClick 0,40); a/b/c KHÔNG (loadPreClick giá trị đầu ≥1,2:
  a 1,31 / b 2,36 / c 2,13); long KHÔNG eligible (1,38).
- Bài học: sau sed-copy PHẢI sửa tay base/pool/windows và kiểm lại với dữ liệu thật của
  đợt nguồn (cùng bẫy ở decode-scan WINDOWS §2.6 và means pool §3).

### §2.5 Early-rate / sampler v2 — KHÔNG CHẠY

- long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15% → sampler v2 KHÔNG CHẠY** (quyết P3 03:07:48Z);
  không cờ `SAMPLER263-ON`, 0 file conc263-*.log. Chuỗi BẬT đề xuất GIỮ 0.

### §2.6 Drift dive

- Clusters JSON identical trừ trường `"file"` (P4 truyền relative path, P3 absolute); log
  dive chỉ khác wording nhãn overBar + dòng gate-check của P4. Clusters **88**
  (long 34 / a 9 / b 22 / c 15 / d 8); kept **628** (281/34/136/91/86);
  **thô tính lại độc lập 631** (281/35/136/93/86); lọc lag bỏ 3 (a 1, c 2).
  Drift TỆ HƠN 262 (87/619/617). S2 kept (tổng mẫu phân tích): long 7.198 / a 4.081 /
  b 3.983 / c 3.935 / d 3.996.
- Lưu ý: số med/p90/max của P3 §10.9 (analyze FROZEN/MOVING, vd long FROZEN
  0,144/0,463/0,644) đo trên TẤT CẢ mẫu sounding vùng frozen — khác định nghĩa
  med/p90/max của `drift263-stats.py` (chỉ trên mẫu over-bar, vd long FROZEN n=277
  med=0,563); hai bộ số không so trực tiếp được. Số analyze FROZEN đã xác minh qua file
  analyze identical (long: n=4475 med=0,144 p90=0,463 max=0,644, vượt bar 277 =
  FROZEN n=277 của P4).

### §2.7 Decode-scan độc lập + F-263-T9-1? (2 cách đọc — parent phán)

- `decode-scan263.py` (WINDOWS đã sửa tay theo cửa thật — bản sed-copy giữ cửa 262 là SAI;
  đã sửa): 398.754 file, chạy 03:35:54–03:36:13Z. S1 0/0, G1 0/0, **D1 1 file mtime
  (ngoài P3/P4)**: `round263-t9/b2-spikes.log` (birth 02:40:36Z, mtime 03:25:03Z,
  94.184 B); repo-1 0; dist/ 0. Khớp P3 theo nhóm mọi cửa (P3 quét 03:34:13Z, 381.394
  file: S1 2 file toàn P3; G1 4 toàn P3; D1 14 = P3 13 + T9 1). T9 log: 207 spike block,
  0 trong S1, 0 trong G1, **153 trong D1**; entry cuối 03:25:03Z load1=3,04 (8 s trước GO).
- **Đọc (1) — cơ học theo mtime-at-scan (P3-263 §13.2, T4-263 §7.2, P4-263): 1 F
  (T9 qua D1) → DECODE 129 → 130.** Baseline 129 đã xác minh từ aggregate parent-262
  §14.2(n): DECODE 127 → 129 (2 F: F-262-T9-1 + F-262-P4-1).
- **Đọc (2) — tiền lệ daemon append (T9-263 §8): 0 F → DECODE GIỮ 129.** T9 trình:
  ở 261/262, daemon log append trong DECODE KHÔNG tính F (P3-262 quét D1a: 5 file toàn
  P3 dù sampler lan 1 append trong D1a; chỉ START.txt append THỦ CÔNG mới tính
  F-262-T9-1); F-260-T7-1 / F-261-P4-1 / F-262-T9-1 đều là file ghi thủ công / log của
  luồng khác, không phải daemon đo lường của chính T9. `b2-spikes.log` là daemon đo
  lường (b2watch) append theo thiết kế; sampler/marker-watch cũng append trong D1 nhưng
  tiếp tục append SAU GO nên mtime trôi qua D1 trước khi P3 quét 03:34:13Z, còn b2watch
  DỪNG append lúc 03:25:03Z (load1 < 3,0) nên mtime kẹt lại trong D1.
- **P4 không tự quyết — trình parent cả hai đọc** (như T9). Bài học dự phòng của T9:
  nếu b2watch dừng spike sát GO, mtime sẽ kẹt trong cửa — không có cách nào tránh mà
  không tắt daemon đo lường (tắt thì mất số liệu B2 — không chấp nhận được).
- P3 §13.2 ghi: T4-263 KHÔNG mở W1 nào tính tới lúc P3 kiểm (03:34Z); P3 bị BLOCKED
  0 episode. P3 cũng ghi nhận MEMORY.md bị sửa ngoài 02:53–02:58Z (mục đợt 243 bị xóa).

## §3. Đối chiếu P1-263 (P1 LIMITS đã nộp 04:01Z, 21.668 B / `1cbc7102`, .done 04:03:24Z)

### §3.1 Arm F mới — GIẢ THUYẾT BỊ BÁC BỎ; H1 VẪN MỞ

- Arm F (làm mượt CÓ TÂM tại khung hiển thị): F stab10 pooled **19,0596** (n=6, sd 2,95)
  TỆ HƠN B (frame-2) 17,4114 đúng **+1,65**; stab9v tệ hơn +1,42. F rep1 19,54
  (slots 23,9587/14,8675/19,7989), rep2 18,58 (18,3453/19,1860/18,2013).
  KHÔNG arm nào ≤ 15. **H1 VẪN MỞ.**
- **means-263-p4.py đã SỬA** (bản sed-copy cũ giữ pool 262 là SAI): 11 run pooled
  261+262+263 (261-A3, 261-B3, 262-B4, 261-C2, 262-C3, 261-D1/D2, 262-E1/E2, 263-F1/F2).
  Tính lại độc lập: A **20,8142** / B **17,4114** / C **20,7572** / D **20,5541** /
  E **20,2561** / F **19,0596** — KHỚP P1 từng số 4 chữ số; 28 diff arm KHỚP; F−B +1,65/+1,42.
  Output `means-263-p4-out.txt` md5 `f7618a28ab4325f39416fa9743db4ec4`.
  (Lưu ý: docstring của `means-263-p1.py` ghi "pooled 261+263" là stale — code đọc đúng
  261+262+263; nhãn "FPS SACH TONG (261+263)" trong log P1 cũng stale, đúng là
  261+262+263.)

### §3.2 Field-diff / seek-compare / reseed-scan

- **Field-diff recon compare F rep1/rep2:** copy run dirs P1 vào kit
  (`headed-parity-p1runF1` từ `headed-parity-runF-retry1`, `headed-parity-p1runF2` từ
  `headed-parity-runF`, md5 copy khớp), script recon `compare-263-p4-p1runF1/F2.mjs`
  (sed từ compare-263-p1.mjs, đổi HF/SCRATCH/output), chạy rc=0 (04:08:50Z, 04:09:48Z).
  Kết quả: **1.100 field, 0 diff, 0 hook-diff**.
- **Seek-compare rows identical** 5,7087/5,9985/6,2161 (chỉ "when" khác nhau:
  03:50:08.568Z vs 03:58:13.405Z).
- **reseed-scan263.py chạy lại BYTE-IDENTICAL với log P1:** 48 DROP BIÊN (26 rep1 + 22 rep2),
  0 GIỮA LUỘT PHÁT, tailFull 0 cả 2 rep.
- **est_err stab10:** F rep1 0,593/0,489/0,430; rep2 0,846/1,079/0,563 — KHỚP P1 §3
  (đọc từ exptraj-runF-rep{1,2}-stdout.log).
- **center=true:** probe main/seek có `"center": "true"` (string) + log run-F xác nhận
  (manifest merged bị mất trường center do lỗi merge-263-p1.mjs — P1 §9(f)(1) tự ghi).

### §3.3 FPS / settle / dist

- **FPS:** F rep1 off 9,97 / rep2 off 15,16 → 0/2 sạch; gộp 261–263: 1 run sạch
  (261-B rep3, 0,85×).
- **dist bundle cuối ca7c2bf1 KHỚP** (md5 trực tiếp); bundle F index-Cyn6DthF.js md5
  90bde3a1 chỉ có lời P1 (build log cùng tên/size; /tmp staging đã mất theo reboot #54 —
  KHÔNG xác minh độc lập được).
- **Settle:** F rep1 exact=6/stable=10, overshoot 0,142; rep2 exact=0/stable=16,
  overshoot 0,177. Validity 16/16 cả 2 run.
- P1 §9(f) tự ghi 3 khiếm khuyết kit: (1) merge không copy trường center; (2) xóa nhầm
  tmp-data/ lúc copy kit, đã khôi phục byte-identical từ 262; (3) run-F-rep2.log bị
  seek-retry ghi đè (tee), dòng FPS attempt 1 đã khôi phục nguyên văn.
- P1: F rep2 chết giữa phase seek theo reboot #54 (SIGTERM); main phase xong 17/17,
  chạy lại chỉ phase seek, exit 0.

## §4. Đối chiếu P2-263 (P2 LIMITS đã nộp 04:30Z, 51.506 B / `1ba632be`)

P2 đo lại thật sau #54: pan a–d startedZ 03:51:37/03:52:42/03:56:05/03:57:05Z
(md5 KHÁC 262 cả 4); q1–q7 startedZ 03:58:53–04:03:43Z; clock263-results.txt fresh
04:04:37Z. Pan-c attempt 1 chết theo #54 (bắt đầu 03:53:38Z, reboot 03:53:47Z); file
của nó có mtime/finishedZ 03:54:23.964Z/03:54:23.960Z — ghi 36 s SAU khi boot mới lên
dù run bắt đầu trước reboot (dị thường chưa giải thích được, có thể runtime chạy lại
lệnh exec bị ngắt); nội dung không dùng được (thiếu case vid-mp4-steps-long, ui {} rỗng);
P2 loại bỏ, chạy lại pan-c attempt 2 03:56:04–03:56:57Z trên #235 (đủ 7 case, UI 5/5).
File pan263c hiện tại là attempt 2 (startedZ 03:56:05.981Z) — P4 dùng đúng file này
cho tone/clock.

**CẢNH BÁO BẪY DỮ LIỆU CŨ (đã gặp trong đợt này):** kit P2-263 được tạo bằng copy
round262-p2 + đổi tên 262→263, giữ mtime: pan263a–d/q1–q7 mtime 00:36–00:48Z,
startedZ 00:36:43Z (đợt 262); pan263a md5 = pan262a (byte-identical);
`clock263-results.txt` md5 = clock262; `volkey263-preview-run*.json` mtime 02:39:38Z =
giờ copy. Lần chạy `tone263-p4.py` lúc 02:42:37Z trên dữ liệu này cho số TRÙNG 262 tới
6 chữ số — ĐÓ LÀ SỐ 262, KHÔNG PHẢI 263. ĐÃ HỦY. Mọi số P4 dưới đây đều chạy lại trên
dữ liệu TƯƠI (mtime/startedZ trong đợt 263, sau 02:35:51Z).

### §4.1 Tone — 0/56 ĐẠT, max 0,051036 dB, chuỗi 17 → 18 đề xuất

- **TONE (P4 chạy lại trên dữ liệu TƯƠI 04:11:13Z): 0/56 ĐẠT, max 0,051036 dB**
  (lan c, stereo-mp3-steps, pan −0,5, +0,051036). Per-pass: a 0,044726 / b 0,044914 /
  c 0,051036 / d 0,046967 — **KHỚP P2 §3.1 từng số 6 chữ số.** Biên 0,055−0,051036 =
  0,003964 dB (hẹp hơn 262: 0,0072 dB). Chuỗi 17 → 18 đề xuất.
- **VID: 0/28 ĐẠT, max 0,054872 dB** (lan c, vid-mp4-steps-long, pan +0,5, −0,054872)
  — tốt hơn nhiều so với 262 (0,107105 dB). Per-pass: a 0,020850 / b 0,039023 /
  c 0,054872 / d 0,046670 — **KHỚP P2 §3.1.**
- **VID cửa sổ đầu:** a +0,025374 / b −0,020813 / c −0,058407 / d −0,012616 → **3/4 SẠCH**
  (chỉ c vượt 0,05, vượt đúng 0,0084 dB). P2 đề xuất chuỗi GIỮ 0 (tiền lệ 258; 3/4 không
  đủ 4/4 để tính lại). Thêm: 0/4 pass a–d yên (a load1 3,04 vượt đúng 0,04; b/c/d
  warmup <300). Sweep dropout [0,0,0,0].

### §4.2 Đồng hồ (ii) — KHÔNG ĐẠT theo luật chữ; ngã rẽ q4+q5+q6

- **P4 đếm lại độc lập từ pan JSON gốc (`clock263-p4-out.txt`): 44 case KHỚP TỪNG SỐ
  với clock263-results.txt; tổng 23/44 ≥0,90×** (a–d 1/16; q 22/28).
- Pass yên (load1 ≤3,0 + warmup ≥300): **q1, q4, q5, q6, q7 (5 pass — nhiều nhất kể từ
  khi đo theo (ii)).** 2 pass yên ĐẦU = q1 (2/4) + q4 (4/4) → **KHÔNG ĐẠT theo luật chữ**
  (cần cả 2 đều 4/4); chuỗi GIỮ 0 đề xuất.
- **NGÃ RẼ cho parent:** q4+q5+q6 là 3 pass yên LIÊN TIẾP đều 4/4 — nếu parent đọc (ii)
  theo "có 2 pass yên liên tiếp đều 4/4" thì ĐẠT (chuỗi 0 → 1); P2 đề xuất theo luật chữ
  KHÔNG ĐẠT (như parent đã phán ngã rẽ q3 ở 261 theo luật chữ).
- Chi tiết theo P2 §3.3 (P4 đã đếm lại khớp): a 1/4 (load1 3,04, warmup 318); b 0/4
  (2,14, 260); c 0/4 (2,90, 270); d 0/4 (2,27, 199); q1 2/4 (1,36, 361); q2 4/4
  (3,45, 342); q3 4/4 (4,46, 355); q4 4/4 (2,73, 360); q5 4/4 (1,52, 360); q6 4/4
  (1,71, 360); q7 0/4 (1,28, 359).

### §4.3 Volkey v2 8/8 + W1'

- **VOLKEY v2 8/8 (P4 đếm lại từ preview JSON + rvk263.wav tươi, `volkey263-p4-out.txt`):
  0,1558 / 0,1502 / 0,1462 / 0,1581 / 0,1541 / 0,1613 / 0,1585 / 0,1590 dB —
  KHỚP P2 (0,156/0,150/0,146/0,158/0,154/0,161/0,159/0,159) từng số 3 chữ số.
  Max 0,1613 dB (run6). Lần thứ 10 liên tiếp v2 max 0,159–0,163 dB.** Lag-fit 37–39 ms
  là số P2 (script P4 không tính lag-fit; run1–3 đã kiểm từ analyze txt: 37/39/37 ms).
  CẢNH BÁO: số run4–8 P4 tính lúc 04:12Z trên preview JSON stale (bản copy 262, mtime
  02:39:39Z) là SỐ 262 — ĐÃ HỦY; đã chạy lại trên dữ liệu tươi (preview run4–8 P2 sinh
  lại 04:13:38–04:21:30Z, analyze 04:13:40–04:21:31Z).
- **W1' [0,4, 0,8) — P4 đếm lại độc lập (`kfvol263-p4.py`, `kfvol263-p4-out.txt`):
  run1 0,0222 / run2 0,0189 / run3 0,0287 / run4 0,0296 dB (v2) → 4/4 ĐẠT (<0,049),
  max 0,0296 (run4 R).** W1-head v2 max 0,1730 dB (run1: −0,1682/−0,1730; run2
  +0,0156/+0,0175; run3 −0,1673/−0,1544; run4 −0,0175/−0,0036). Max 5 cửa sổ mỗi run:
  0,0740/0,0238/0,0802/0,0262 — tất cả KHỚP P2 từng số 4 chữ số. Chuỗi ≤0,0315 dB:
  **1 → 2 đề xuất** (run4 chỉ còn cách ngưỡng chuỗi 0,0019 dB).

### §4.4 Audiomix 6-spec + postfix flat/nested — CHUỖI SẠCH 8 GÃY → 0

- **AUDIOMIX 6-spec: render263-results.json IDENTICAL 262 tới 4 chữ số cả 6 spec; RMS
  đo lại trực tiếp từ 6 WAV gốc KHỚP JSON (<0,0005 dB); 6 wav + 6 mp4 byte-identical
  262 (md5 khớp từng file).** Bảng đứng (pm1 mono −33,13; pm0.5 L −27,82/R −35,48/LR
  −7,66 — theo đính chính (p)(7)-261). rvk263.wav md5 `e332aa90` (theo P2).
- **POSTFIX flat/nested — PHÁT HIỆN MỚI: KHÔNG byte-identical (lần đầu kể từ khi có
  streak SẠCH 8 đợt).** flat240.wav `9247185e` (=262) vs nested240.wav `5fc2ecd2`
  (KHÁC); flat240.mp4 `6318429b` (=262) vs nested240.mp4 `af1e35a4` (KHÁC).
  Short flat240s/nested240s byte-identical (`63f9fad3`/`999499c0`). Độ dài: flat 337.920
  mẫu (7,04 s) vs nested 384.000 mẫu (8,00 s); nested có 0,96 s câm ở đầu
  (prefix [0:46080) toàn 0). start_time: flat 0,978 / nested 0 (262: cả hai 0,978).
  Video PSNR inf (khung hình identical). RMS cửa sổ sau khi căn theo start_time
  (flatAligned vs nested, từ measure JSON của P2, P4 đã kiểm): W1 Δ 0,0014/0,0121;
  W2 0,0080/0,0058; W3 0,0080/0,0086 dB — NHỎ nhưng KHÔNG bằng 0 (262: raw Δ 0,0000).
  P4 kiểm onset-aligned trực tiếp: max|Δ| mẫu 0,35 — nội dung KHÔNG identical từng mẫu
  sau khi căn onset (có thể do lệch pha/timing, không phải lệch mức). Spec flat/nested +
  script render263pf-mix.mjs IDENTICAL 262 (chỉ đổi tên 262→263) → khác biệt KHÔNG do
  spec/script đổi. P2 bổ sung: chạy lại tái hiện Y HỆT (04:25:33–04:25:48Z, xác định,
  không flaky); đầu vào đã kiểm byte-identical 262 (render.js `fac778ec`, specs240.mjs
  `38b2aed4`, spec JSON, media, server/ không đổi trong đợt 263; ffmpeg không bị cài lại).
  Nghi phạm chưa xác minh: apt replay cài libav 6.1.1 + gstreamer 04:04–04:10Z; reboot
  #54 thay đổi trạng thái runtime; nhánh phụ thuộc môi trường trong render.js khi flatten
  track lồng. **P2 đề xuất chuỗi sạch 8 → 0 (GÃY). Parent quyết.**
- Lưu ý phương pháp: `flatAligned` trong measure JSON là phép so sánh đã dịch chuyển
  theo start_time (không phải raw Δ); ở 262 raw Δ = 0,0000 (byte-identical), ở 263 raw Δ
  lớn còn flatAligned Δ nhỏ — đừng nhầm hai thứ.

### §4.5 Ducking / 1-clip / preview đa-lá — ĐÃ ĐO LẠI ĐỘC LẬP (caveat 262 ĐÃ ĐÓNG)

- **DUCKING (đo lại độc lập từ WAV gốc, `duck263-p4-out.txt`): M0 identical 0,0000 dB;
  M1 duck −1,2185/−1,2381 dB — KHỚP P2 từng số.** duck240.wav/duck240off.wav render lại
  tươi 04:27:08Z/04:27:10Z, byte-identical 262 (md5 `5fe7b147...` / `bca0ea2d...`).
  (Lưu ý: lần quan sát 01:09Z của P4 về duck WAV "stale" đã lỗi thời — P2 render lại
  tươi 04:27Z; file hiện tại là dữ liệu 263.)
- **1-CLIP (đo lại độc lập từ `oneclip263pf.wav`, `oneclip263-p4b-out.txt`): grid KHỚP
  P2 JSON cả 32 ô; grid 263 IDENTICAL 262 từng ô (kể cả 18 ô câm None).** Ổn định tới
  5,5 s (trừ ô fade-in đầu −21,49 dB): L −21,17…−21,01 / R −21,12…−21,04 dB (ô ≥0,25 s).
  Đuôi [5,50, 5,75): L −31,6955 / R −31,7589 dB (P2: −31,70/−31,76). Câm từ 5,75 s
  (RMS = 0). JSON status 0 / dur 8. P2 ghi "−21,06…−21,08 dBFS" là dải tóm tắt
  (cùng wording 262 — grid identical 262 nên tóm tắt không đổi); dải ô thực tế rộng hơn
  như trên — ghi rõ để 264 đối chiếu.
- **PREVIEW đa-lá (đo lại độc lập từ `preview263pf-results.json`): W1 dL +0,0050 /
  dR +0,0019; W2 −0,0025/−0,0003; W3 +0,0065/+0,0011; max |Δ| aligned
  0,006523359336348733 dB → 0,0065 dB; warmup 329 — KHỚP P2.** 262: aligned 0,0158 dB,
  misaligned 2,9159 dB, warmup 339. Ở 263 misaligned == aligned (0,0065) vì nested
  start_time = 0 (không còn lệch offset). P2 lưu ý: preview đối chiếu với nested240.wav
  MỚI (8,00 s) và khớp tốt hơn cả bản cũ — nhất quán với số đo (W1 render L −21,0786 /
  R −21,0759 khớp nested240 W1).
- P2 gate: 0 vi phạm đợt 263. P2 không đổi code sản phẩm; audioEngine.ts md5 `4cc961dd`
  KHÔNG ĐỔI so với 254–262; GAIN_SMOOTHING_TC = 0,005. tsc exit 0; unit test
  `media.fpsProbe94P2.test.ts` PASS 12 FAIL 0. P2 ghi nhận MEMORY.md bị sửa ngoài ~02:52Z
  (mục đợt 243 bị xóa).

## §5. Playfalse + parity-test + wide

- **Playfalse mock FIX (A) — ĐÃ KIỂM CHỨNG (`playfalse263-run.mjs`, rc=0, 04:39:46Z):**
  fingerprint=CO, unitControl=OK, negativeControl=OK. Kịch bản chính (ép trigger, mép
  270,6): load xong window=[255.73, 285.73]; trigger segStart=29870 baseMoi=30040
  outsideBy=170 triggerCtxT=15.13 triggerSource=270.6; hold ctxT=15.38 dPc=1 dPo=1
  dHlr=1 dPf=0 (pc=1 po=31 hlr=1 pf=0). Đối chứng âm: sau 1 tick moving pc 0→0,
  hlr 0→7, pf=0. Đối chứng đơn vị: playSegment(29870)=false (đúng),
  playSegment(30040)=true (đúng). **VERDICT: FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ
  đúng lúc trigger thật, playFalse giữ 0.**
- **Playfalse A/B (`playfalse-ab263-run.mjs`, rc=0, 04:39:54Z): PASS.** Kịch bản ép trigger
  CHUNG của P3 (seg@270.6 freeze@270.5333) trên cả hai bản wiring: FIX A loop1
  pc=1 po=1 hlr=1 pf=0 hbr=0 relStart=0, loop2 pc=0 hlr=1 pf=0, replays=2 clamps=1
  hits=0; NOFIX A loop1 pc=1 po=1 hlr=0 pf=1 hbr=1 relStart=0, loop2 pc=0 hlr=1 pf=0,
  replays=1 clamps=1 hits=1; cùng hình học outsideBy=67. **Fix (A) đổi chu kỳ 241
  (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học.**
  File test P3 chạy lại độc lập: reverseAudio263P3 9 test PASS (A–I).
- **parity263-test (`scripts/parity263-run-test.mjs`, rc=0, 04:40:30Z): PASS 40 test**
  (qua wait-batch novite, attempt 1; log `parity263-test.log` 6.228 B).
- **wide263 (`scratch/wide-rederive-263.mjs`, rc=0, 04:40:36Z): 20/20.**
  chrome-2026-11-28T11-49-11-642Z.json run1: KẾT HỢP 10/10 | band 10/10 | WIDE 10/10;
  run2: 10/10 | 10/10 | 10/10; non-m12 band-only 70/70; −12 maxAM=0,240
  max|errSt|=0,030 max|errStWide|=0,030. TỔNG −12: **KẾT HỢP 20/20 | band 20/20 |
  WIDE 20/20** (262: 20/20 ×3 — 263 chỉ có 2 run trên đĩa từ cùng 1 file; ghi rõ).
- `reverseAudio.ts` md5 `3130b485e875bfe2b644b21933a91657` KHÔNG ĐỔI.

## §6. Guards — fail-stop rc=3; tsc rc=0 ×2; vite CỐ Ý KHÔNG chạy

- **Fail-stop (`failstop263-test.sh`, 04:39:12Z): rc=3 — PASS.** Marker GIẢ
  `/tmp/failstop263-test/DECODE-MEASURING` → check-gate BLOCKED 3 lần → FAIL-STOP
  "tsc263-fromroot rc=3 — batch DỪNG, không sang bước sau (F-240-P4-1)". Marker giả
  đã xóa sau kiểm.
- **tsc-fromroot (`npx tsc --project apps/web/tsconfig.json`, attempt 1): rc=0**
  (04:39:53Z; log `tsc263-fromroot.log` 413 B).
- **tsc-appsweb (`cd apps/web && npx tsc`, attempt 1): rc=0** (04:40:22Z;
  log `tsc263-appsweb.log` 399 B).
- **Vite: CỐ Ý KHÔNG chạy (novite, như 262).** `wait-batch263-novite.sh` (tạo từ
  wait-batch263.sh, bỏ bước vite + khối bundle-md5-after-vite; bash -n OK) chạy
  tsc-fromroot → tsc-appsweb → parity263-test → wide263, **BATCH263 DONE 04:40:36Z**,
  mọi bước attempt 1 rc=0. Bundle cuối đã xác minh trực tiếp: dist
  index-kGV2iAMw.js md5 `ca7c2bf1` (khớp P1/P3/T8; không rebuild).
- Gate-check trước mỗi lần ghi/chạy trong đợt: CLEAN (xem §8 + status263-p4.md;
  lần kiểm cuối 04:39:48Z trước playfalse A/B; các lần ghi LIMITS này đều qua
  check-gate263.sh).

## §7. Tổng hợp các luồng khác (đọc LIMITS đã nộp — P4 không phán lại, chỉ ghi số)

### §7.1 T01-263 (nộp 02:42Z, 52.300 B)
- Survey #234 12/12; #233 chết ~02:03:14Z, sống 953 s; reboot #53 TRONG lượt parent đóng
  262, parent CHƯA phán #53; Marker đề xuất 153 → 154 (+#234); ENOSPC #234 mở = 3 @~02:39Z.
- Đính chính: `gap190-draft.md` "#233 sống 5.833 s" SAI (đúng 953 s).

### §7.2 T1-263 (nộp 02:40Z, 12.536 B)
- Backfill VẪN REVERT (lần đọc #12, NULL ổn định lần 9 sau REVERT #2); Phantom 16 → 15
  (run 5e330e79 bị PRUNE); sub-60 W263 = 32 run / tổng cf 401.

### §7.3 T2-263 (nộp 03:59Z, 35.276 B)
- **(m) #232 = 1 FINAL, #233 = 1 FINAL, #234 = 0 FINAL (đề xuất); n (m) 120/142 →
  122/145 nếu chấp nhận cả ba** (gồm #234=0 FINAL trong mẫu số thứ hai — xem lệch với
  T8 §7.7 dưới đây); (m) #235 RAW = 1 (triple 14402/03/04 @03:54:43Z, legs
  56,240/56,360/56,431 ms, run 73bcb82d).
- **ENOSPC #231/#232 = UNDETERMINED FINAL; chuỗi 133 → 135, set 78 → 80,
  consecutive 68 → 70. Replay #230 = FULL FINAL (chuỗi FULL 5 → 6); Replay #231 =
  UNDETERMINED** (2 cách đọc cho parent: UNDETERMINED giữ chuỗi 5 → 6; KHÔNG FULL gãy
  chuỗi 5 → 0; T5 là thẩm quyền, chỉ có DRAFT lúc T2 chốt).
- **CA #94 KHÔNG TÍNH** (cf 18 s; nhạy 6 → 7; SUCCEEDED 17 → 18; F-218 46 → 47 case
  #47 = 31032eed; (c2) GIỮ 11). **OUTAGE KHÔNG MỚI** (tổng 23); gap max cửa sổ 262 là
  1.799,692 s < 1.900 s.
- Đính chính: T7-263 §5 ghi sai boot_id #233 là `f0926429` (đó là #232; đúng #233 là
  `9ca26ded-11bf-414a-b92f-b064f475b3f0`); T1-263 §3 giờ run 31032eed +40 phút sai
  (đúng 01:48:07Z/01:56:18Z/01:56:36Z) và "requeue sau #53" sai nhãn (là sau #52);
  T01 gap190-draft "#233 sống 5.833 s" sai (đúng 953 s); T9-263 START.txt btime
  "1796775794" sai (đúng 1796781794). /tmp nháp của T2 mất theo #54, đã viết lại từ context.

### §7.4 T4-263 (nộp 03:56Z, 33.725 B / `d178284f`)
- **Yên #128 — 1 lượt hợp lệ** (attempt1-1590cd9a, 03:40:51–03:44:25Z), P3' 80 → 81,
  chuỗi lượt hợp lệ 3 → 4. Sổ 218/221 distinct GIỮ, occ 343/362 → 345/364,
  valid_rounds_p3 77 → 78. Median chain verified_core n 75 → 76, mean 48,24 → 48,2763,
  gap 5. Labellag (b) GIỮ 10 (caveat: tiền lệ 257/258 cho 10 → 11); lag5 (b) GIỮ 0
  (caveat: tiền lệ 257 cho 0 → 1). W1-1 [03:40:51Z, 03:44:25Z], 1 cửa SẠCH, 0 sự kiện,
  chuỗi 0-vi-phạm GIỮ 0. DECODE đối chiếu ×2 KHỚP P3 về nhóm; DECODE 129 → 130.
  (A) KHÔNG ĐẠT, chuỗi GIỮ 0. Sampler v2 KHÔNG CHẠY (0/15), chuỗi BẬT GIỮ 0.
  Quét W1: 399.226 mtime / 398.909 birth file. T4 xác nhận: file cuối của P4 trước W1-1
  là `status263-p4.md` 03:40:47Z (4 s trước cửa); không file P4 nào trong/sau cửa tới
  03:47Z. tree-md5.txt cập nhật 1d0e6d8b → e0171c6f (P1 sửa preview.tsx 02:42:42Z, ARM F).
- Lưu ý: T4 §14 ghi "uptime -s vẫn 02:03:14Z lúc T4 đóng" + "KHÔNG reboot giữa đợt
  (81 poll, 1 boot_id duy nhất)" — SAI PHẠM VI (T8-263 §10 đính chính): file LIMITS của
  T4 mtime 03:56:55Z, SAU reboot #54 (03:53:47Z); lúc đó uptime -s = 03:53:47Z,
  boot_id = a7258278. Khẳng định "1 boot_id duy nhất" chỉ đúng trong cửa sổ poller
  (02:40:31–03:40:49Z, 81 poll trên #234). Các verdict của T4 (yên/W1/DECODE đo trên
  #234 trước #54) KHÔNG ảnh hưởng — chỉ sai câu chữ §14 về boot lúc đóng.

### §7.5 T7-263 (nộp 02:41Z, 26.202 B)
- CA #95 CHƯA PHÁN (run 73bcb82d đang chạy, bị requeue lên #235 sau #54);
  CA #94 KHÔNG TÍNH (đã kiểm lại khớp); F-218 46 → 47; (c2) GIỮ 11;
  (m) #232 = 1 RAW, #233 = 1 RAW; DECODE tự kiểm 0 F.

### §7.6 T8-263 (nộp 04:24Z, 43.637 B / `8c909205`)
- **Harness 4/5 trên #235** (04:04:00–04:16:44Z): wk 84l10 **FAIL E4** (exit 1; ct=3,967,
  ended=false, restart 8 → 10); wk 85m4 + cr 84l10 + cr 85m4 + cr 86n2 đều exit 0;
  phase-gate 17/0/0; live_diags=0.
- **O8 FULL PASS trên bundle cuối kGV2iAMw `ca7c2bf1` — chuỗi 12 → 13 đề xuất**
  (webkit att1/att2 + chromium, mỗi lần 21/21, trên #235, 04:17–04:20Z; xác minh độc
  lập từ JSON; giá trị đo trùng hệt 258–262).
- **84l10-clean 1 → 0 đề xuất (GÃY lần 2 — E4 webkit TÁI PHÁT trên #235)**; 86n2-clean
  **8 → 9 đề xuất**; stall 85m4: đợt sạch thứ 9; harness 4/5 trên #235.
- POSTBOOT #234 PASS (FINAL-eligible; cờ 1.489 B / 02a7f4c0); POSTBOOT #235 PASS
  (CHƯA FINAL; cờ **1.328 B** / 46300636 theo T8 — xem lệch 1 byte với T56 §7.7);
  POSTBOOT #232 PASS FINAL (cờ 1.080 B / 0695831e — T8 kiểm trực tiếp);
  POSTBOOT #230 PASS FINAL (cờ 1.129 B / d6f5c57f — khớp đính chính (g)-261).
- (m) #232 = 1 FINAL, #233 = 1 FINAL (đề xuất); (m) #234 RAW = 0; **n (m) 120/142 →
  121/143 → 122/144** (chỉ đếm 2 lần FINAL =1 — LỆCH với T2-263 §7.3 (122/145):
  T2 cộng thêm #234=0 FINAL vào mẫu số thứ hai; parent phán cách đếm).
- Replay #229 = FULL — đề xuất FINAL (T5-262); chuỗi FULL 4 → 5.
  ENOSPC #235: 22 dòng "No space left" trong journal (lần đầu @03:55:46Z, boot+1m59s);
  EDQUOT 0 lần mới trên journal #235.
- Đính chính T4-263 §14 (xem §7.4). T8 KHÔNG phán #54 THẬT/KHÔNG (parent quyết);
  T8 ghi bằng chứng trực tiếp (§2/§14): btime 1796788427, boot_id a7258278,
  /proc/1 03:54:05.043Z, journal #234 ĐÃ MẤT (reset), #234 sống 6.633 s, /tmp wipe,
  kernel 7.0.0-56-generic không đổi.

### §7.7 T56-263 (nộp 04:36Z, 23.461 B)
- **POSTBOOT: #232 PASS FINAL** (cờ 1.080 B / 0695831e); **#233 CHƯA PHÁN** (không có
  artifact); **#234 PASS FINAL** (cờ 1.489 B / 02a7f4c0; repair thủ công 03:35:59–
  03:39:11Z, tiền lệ boot #45); **#235 PASS (chưa FINAL)** — cờ `POSTBOOT_PASS-a7258278`
  **1.329 B / 46300636**, viết 04:11:15Z. LỆCH 1 byte với T8 (1.328 B, cùng md5):
  T56 là owner; cờ đã sửa 1 lỗi đánh máy "(k hac #234)" → "(khac #234)" sau khi T8 đo
  — số cuối = **1.329 B**.
- **F-263-T56-1 (MỚI): replay #234 đình trệ 92+ phút** (0 hoạt động apt 02:45:04Z →
  03:35:35Z; dpkg đóng băng 2 dòng; tệ nhất chuỗi gần đây). **F-263-T56-2 (MỚI):
  va chạm Xvfb :199 với T8** (launch lần 1 04:12:09Z thất bại sạch; launch lại
  04:18:43Z sau khi T8 xong).
- **Harness chạy 2 trên #235: 5/5 KHÔNG FAIL, ALL DONE 04:31:57Z** — wk 84l10 PASS
  04:21:33Z (JSON 35.314 B ok=True), wk 85m4, cr 84l10, cr 85m4, cr 86n2 đều ok=True.
  Chạy 1 trên #234: 3/5 rồi bị #54 ngắt (wk 84l10 + wk 85m4 + cr 84l10 PASS; cr 85m4
  bắt đầu 03:53:51Z thì chết).
- **84l10-clean TRANH CHẤP (T56 §6 — parent phán):** T8 FAIL trên #235 (launch 04:03:55Z
  — TRƯỚC khi replay xong; libwebkitgtk cài 04:10:20Z; verify PASS 04:10:43Z) vs
  T56 PASS trên CÙNG boot #235 (launch 04:18:43Z — SAU verify PASS). Phân biệt với
  tiền lệ 261: PASS ở 261 là trên boot ĐÃ CHẾT; PASS chạy 2 đợt này là trên boot ĐANG
  SỐNG, cùng boot với FAIL của T8. T56 lưu ý trung thực: ct=3,967 của T8 cho thấy
  browser đã chạy và phát được khung hình (không phải lỗi launch thuần túy do thiếu lib),
  nên T56 không tự kết luận FAIL của T8 chỉ do thiếu lib; T8 là owner chẩn đoán E4.
  Nếu parent tính lần chạy lại sạch của T56 thì chuỗi GIỮ 1; nếu giữ verdict owner T8
  thì GÃY 1 → 0.
- **86n2-clean 8 → 9 (khớp T8). Stall 85m4: đợt sạch thứ 9 (khớp T8).**
- **STALE 24 → 25** (re-check 04:32:54Z): ACQ 1.434, REL 1.409, orphans 25, unmatched
  REL 0, possible running holds 1. Orphan mới duy nhất: 2026-12-09T03:53:51Z
  t56-round263 port=5490 — hold cr 85m4 chạy 1 bị #54 giết.
  `stale263-check.txt` 1.442 B / `86d51e17`. Prune 132: queue 70 trước/sau, 0 candidate,
  0 deleted, overdue >168h GIỮ 35.
- **Marker 153 → 154** (chỉ +#234; #235 còn sống lúc nộp nên chưa đếm).
- Watcher gen 7 STALL-OBSERVED; gen 8 (pid 2789, spawn 03:56:07Z trên #235)
  REPLAY_DONE 04:11:14Z. Replay #235 tự hoàn thành (dpkg 2 → 1.569 dòng, md5 f1997cad;
  apt-get update ~10 phút; libwebkitgtk-6.0-4 04:10:20Z là gói cuối).
- **Không có kit worker mạo danh đợt này** (khác 261/262 — không phát hiện file kit lạ;
  chỉ có MEMORY.md bị rút gọn ngoài như mục dưới).
- MEMORY.md bị sửa ngoài trong đợt này: mục đợt 243 bị xóa (bảo trì bộ nhớ rút gọn về
  ngân sách 20.000 B — cùng mẫu đợt 247/255/261). T56 KHÔNG sửa MEMORY.md; ghi nhận
  làm quan sát. (P1 quan sát 03:26–03:45Z; P2 ~02:52Z; P3 02:53–02:58Z; T4 ~03:5xZ;
  T2 gọi là lần 5 lúc ~03:0xZ.)

### §7.8 T9-263 (nộp 04:37Z, 43.053 B)
- FREEZE 04:35:51Z. **RAM-min 263 frozen (116 main / 116 live) = 316.780 kB main /
  382.476 kB live.** KHÔNG kỷ lục (live cao hơn kỷ lục đúng 156.960 kB đợt 254 là
  225.516 kB). **RAM-min 262 (ĐẦY ĐỦ, quan sát được) = 311.584 / 316.380 — BẰNG frozen 262.**
- **Pin #232 — SỐ LIỆU ĐẦY ĐỦ cho T5-263 phán (T9 KHÔNG phán trước):** 100 mẫu/sampler
  trên #232; 1 mẫu CEIL/sampler (mẫu CUỐI đóng băng), run dài nhất 1; mẫu cuối
  100,00% CEIL, gap 0; đuôi mù 703 s main / 708 s live; (C1) nghiêng GHIM MẠNH;
  (C2)/(C3) KHÔNG loại trừ được (re-pin 0 s; burst cần 0); (C4) KHÔNG vững. Xcheck
  độc lập bằng python KHỚP TỪNG SỐ.
- **Pin #233 — KHÔNG CÓ SỐ LIỆU (KHÔNG PHÁN ĐƯỢC).** 0 daemon T9, 0 mẫu trên #233.
- **Pin #234 — SỐ LIỆU ĐẦY ĐỦ (T5-264 phán; T9 đề xuất KHÔNG GHIM):** 75 mẫu/sampler;
  0 mẫu CEIL, 0 run; mẫu cuối 46,12% CEIL, gap 3.471.632 kB (53,88%); đuôi mù 3 s main /
  5 s live; tái ghim ở max-rise 731 s (16,99× đuôi off40 43 s) main / 731 s (16,24×)
  live; burst cần 80.735,6 kB/s (8,78×) main / 77.147,4 kB/s (8,39×) live; C1–C4 ĐỀU
  ĐẠT. Caveat: đầu đời #234 (02:03:14Z → 02:39:41Z, 2.187 s) KHÔNG quan sát được.
- **Pin #235 → T9-264** (boot còn sống lúc FREEZE; mẫu cuối đóng băng 89,69% CEIL
  @04:35:42Z, chưa chạm trần).
- **E-247: KHÔNG có lần ghim mới — đề xuất tổng GIỮ 11** (#232 run dài nhất 1 < 10;
  #234 0 CEIL; #233 0 mẫu; #235 tới FREEZE 0 CEIL).
- **B2 #74 (đợt 263, frozen) = 395 spike** (#234 268 + #235 127; S1 0, G1 0, D1 153,
  W1-1 7). **Live-check #82 (đợt 263, frozen) = KHÔNG ĐẠT** (116 mẫu; max 2.555.132 kB
  = 40,61% GUARD; 0 lần chạm GUARD; tổng live = 8.636 + 116 = **8.752**). Birefnet 263
  (frozen): **0 WOULD-FIRE, tổng FIRE GIỮ 2**.
- B2 #73 (đợt 262, ĐẦY ĐỦ) = 480 spike — BẰNG frozen 262. Live-check #81 (đợt 262,
  ĐẦY ĐỦ) = KHÔNG ĐẠT (113 mẫu; max 3.302.444 kB = 52,49% GUARD; tổng live = 8.523 + 113
  = **8.636**). Birefnet 262: 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- **ENOSPC #232 → T2-263** (relaunch-262-232 = 18 @00:35:33Z; mid-262-232 = 43
  @01:05:16Z; close-262-232 MẤT theo #52). **ENOSPC #233 → T2-264** (KHÔNG CÓ DRIVER).
  **ENOSPC #234 → T2-264** (relaunch-263-234 = 3 @02:39:41Z; mid-263-234 = 43 @03:26:02Z,
  DEFERRED 16× bởi DECODE; close-263-234 MẤT theo #54). **ENOSPC #235 → T2-264**
  (relaunch-263-235 = 0 @03:55:40Z; mid ~04:26Z; close ~05:30Z — driver-235 đang chạy).
- **DECODE/W1/Sampler:** xem §2.7 (F-263-T9-1? 2 cách đọc — T9 trình parent).
  W1-1 7 spike (load1max 3,52 — KHỚP T4-263 §3.3).
- Cell #234 KHÔNG đóng băng (viết liên tục tới chết + linger 37 s); cell #235 KHÔNG
  đóng băng tới FREEZE. Balloon khởi động lại từ mức thấp hơn mỗi boot và leo/xả lại
  theo áp lực host.
- /tmp wipe lần 2 theo #54: bản nháp LIMITS + 3 script phân tích đã viết trước #54 BỊ
  MẤT — bản chính đã ở kit từ checkpoint 03:30:12Z; pin234/xcheck viết lại từ bản kit,
  số liệu KHỚP lại từng số trước khi nộp.

### §7.9 Reboot #54 (tổng hợp từ T01/T2/T8/T56/T9 — parent phán THẬT/KHÔNG)

- **#234 → #235, ~03:53:47Z** (btime 1796788427, boot_id `a7258278-1fa8-4bb8-a2e3-01990d43d69f`).
  #234 sống **6.633 s** (1h50m33s, 02:03:14Z → 03:53:47Z). Xảy ra SAU P3 GO (03:25:11Z)
  và SAU khi P4 nộp xong N2a 3 run + đối chiếu P3. /tmp wipe lần 2 trong đợt.
- Hậu quả: P1 F rep2 chết giữa phase seek (SIGTERM; main phase xong 17/17, chạy lại
  seek exit 0); P2 pan-c attempt 1 chết dở (chạy lại attempt 2 sạch trên #235);
  T56 harness #234 bị ngắt giữa cr 85m4 (chạy lại 5/5 trên #235); T8 waiter chết theo
  reboot (chỉ poll, không mất việc); T9 daemon lan 1 chết (relaunch lan 2 03:55:40Z);
  /tmp của T2/T9/P1 bị wipe (đã viết lại từ context/kit).
- Reboot #53 (#233 → #234, ~02:03:14Z, trước khi mở đợt 32m37s): parent CHƯA phán.
  #233 sống 953 s. T01-263 xác minh độc lập 12/12.
- Chuỗi reboot không lên kế hoạch 53 → 54 (T8 §11(l)).

## §8. Tự báo P4 — 0 file P4 có mtime trong cửa DECODE/W1

- **DECODE:** 0 file P4 có mtime trong S1/G1/D1 — xác nhận bởi 3 lần quét độc lập
  (P3 §13.2, T4 ×2, quét của chính P4). Mọi lần ghi của P4 trong giai đoạn đối chiếu
  P3 đều 03:32–03:39Z (sau GO 03:25:11Z).
- **W1-1 [03:40:51Z, 03:44:25Z]:** 0 file P4 — file cuối trước cửa là
  `status263-p4.md` 03:40:47Z (4 s trước cửa); lần ghi tiếp theo 03:55:24Z (sau khi
  cửa đóng); xác nhận bởi quét W1 của T4. N2a run2/run3 report ghi 03:33:37Z/03:34:03Z
  (sau GO, trước W1). Không file P4 nào trong cửa kiểm flush-trễ [03:44:25Z, 03:46:30Z].
- Gate CLEAN đã kiểm (mọi lần ghi đều qua check-gate263.sh): 02:39:29Z, 02:39:34Z,
  02:41:11Z, 03:32:51Z, 03:33:17Z, 03:35:48Z, 03:35:54Z, 03:36:46Z, 03:36:49Z,
  03:37:26Z, 03:38:02Z, 03:38:24Z, 03:38:25Z, 03:38:45Z, 03:38:58Z, 03:39:24Z,
  03:39:28Z, 03:40:47Z, 03:55:24Z, 04:06:41Z, 04:07:11Z, 04:07:57Z, 04:08:02Z,
  04:08:06Z, 04:08:53Z, 04:09:58Z, 04:10:16Z, 04:11:13Z, 04:11:35Z, 04:11:41Z,
  04:12:29Z, 04:24:41Z, 04:25:02Z, 04:26:47Z, 04:34:23Z, 04:34:52Z, 04:35:18Z,
  04:35:26Z, 04:35:34Z, 04:35:46Z, 04:39:12Z, 04:39:16Z, 04:39:31Z, 04:39:48Z
  (+ các lần gate-run trong wait-batch novite 04:39:20–04:40:36Z).
- Trạng thái giữa đợt: `round263-p4/scratch/status263-p4.md` (ghi 02:43Z, cập nhật 03:40Z,
  03:55Z, 04:12Z, 04:26Z).

## §9. Đề xuất đếm cho parent / T10 (§14.2-263)

- (a) **N2a lần 65: HOLD UNMET (chuỗi 64 → 65).** 55/56, noted 11; chỉ FAIL
  N2a-pitch-artifact-440; số bit-identical 262, giống nhau cả 3 run.
- (b) **Tone 0/56 ĐẠT, chuỗi 17 → 18.** Max 0,051036 dB, biên 0,003964 dB.
  VID 0/28 ĐẠT (max 0,054872 dB); VID cửa sổ đầu 3/4 sạch, chuỗi GIỮ 0.
- (c) **Đồng hồ (ii): KHÔNG ĐẠT theo luật chữ, chuỗi GIỮ 0** (2 pass yên đầu q1 2/4 +
  q4 4/4). **Ngã rẽ q4+q5+q6** (3 pass yên liên tiếp đều 4/4): nếu parent đọc (ii)
  theo "có 2 pass yên liên tiếp đều 4/4" thì ĐẠT, chuỗi 0 → 1. 23/44 case ≥0,90×.
- (d) **Volkey 8/8 v2, max 0,1613 dB.** W1' 4/4 ĐẠT, max 0,0296 dB;
  **chuỗi ≤0,0315 dB 1 → 2.**
- (e) **Postfix flat/nested KHÔNG byte-identical — chuỗi sạch 8 → 0 (GÃY).**
  Aligned Δ vẫn ≤0,0121 dB — không phải lỗi nghe được; nguyên nhân chưa xác minh
  (nghi phạm: apt replay libav/gstreamer 04:04–04:10Z, reboot #54, nhánh phụ thuộc môi
  trường trong render.js).
- (f) **(A) KHÔNG ĐẠT, chuỗi GIỮ 0** (1 mẫu pass a idx 640, khoang đói 3.046,9 ms).
- (g) **DECODE: 2 cách đọc — parent phán** (xem §2.7): đọc cơ học 129 → 130 (1 F: T9
  qua D1); đọc tiền lệ daemon append GIỮ 129 (0 F).
- (h) **84l10-clean: TRANH CHẤP — parent phán** (xem §7.6/§7.7): T8 FAIL trên #235 →
  GÃY 1 → 0; T56 PASS trên cùng boot #235 (sau verify PASS) → GIỮ 1.
- (i) **O8 FULL PASS — chuỗi 12 → 13. 86n2-clean 8 → 9. Stall 85m4: đợt sạch thứ 9.**
- (j) **Sampler v2 KHÔNG CHẠY (early-rate 0/15); chuỗi BẬT GIỮ 0.**
- (k) **Yên #128: 1 lượt hợp lệ; P3' 80 → 81; chuỗi lượt hợp lệ 3 → 4.**
  Sổ 218/221 GIỮ, occ →345/364, valid_rounds_p3 77 → 78. Median n 76, mean 48,2763,
  gap 5. Labellag (b) GIỮ 10 (caveat 11); lag5 (b) GIỮ 0 (caveat 1).
- (l) **(m) #232 = 1 FINAL, #233 = 1 FINAL, #234 = 0 FINAL (đề xuất, T2-263);
  (m) #235 RAW = 1.** n (m): T2 đề xuất 120/142 → 122/145; T8 đề xuất 122/144 —
  lệch ở cách đếm #234=0 FINAL (xem §7.3/§7.6); parent phán.
- (m) **ENOSPC #231/#232 = UNDETERMINED FINAL (đề xuất, T2-263); chuỗi 133 → 135,
  set 78 → 80, consecutive 68 → 70.** ENOSPC #233/#234/#235 → T2-264.
  **Replay #230 = FULL FINAL (đề xuất; chuỗi FULL 5 → 6); Replay #231 = UNDETERMINED**
  (2 cách đọc — T5 là thẩm quyền).
- (n) **CA #94 KHÔNG TÍNH** (cf 18 s); nhạy 6 → 7; SUCCEEDED 17 → 18; F-218 46 → 47;
  (c2) GIỮ 11. **CA #95 CHƯA PHÁN** (run 73bcb82d đang chạy).
- (o) **OUTAGE KHÔNG MỚI** (tổng 23).
- (p) **POSTBOOT #232 = PASS FINAL; #234 = PASS FINAL; #235 = PASS (chưa FINAL);
  #233 CHƯA PHÁN** (T56-263). **STALE 24 → 25** (T56-263). **Marker 153 → 154**
  (T01/T56-263). **E-247 GIỮ 11** (T9-263; T5 phán pin #232 FINAL — T5-263 DRAFT: KĐDK).
  **Pin #231 KHÔNG GHIM** (T5-263 DRAFT; T5 phán FINAL khi nộp chính thức).
  **Pin #234 → T5-264** (T9 đề xuất KHÔNG GHIM). **Pin #235 → T9-264.**
  **RAM-min 263 frozen 316.780/382.476 kB** (T9-263); **RAM-min 262 đầy đủ 311.584/316.380**
  (T9-263). **B2 #74 frozen 395; live #82 KHÔNG ĐẠT, tổng live 8.752** (T9-263).
  **Reboot #53 + #54: parent phán THẬT/KHÔNG** (xem §7.9).
- (q) **(q) parent-263 — parent quyết** (neo parent-262 (q) = 59).
- (r) **H1 VẪN MỞ** (arm F bị bác bỏ; B tốt nhất 17,4114 pooled).

## §10. Nộp cờ + bằng chứng + nợ cho 264

- **3 cờ nộp:** (1) `docs/PHASE9_ROUND263_P4_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND263_P4_LIMITS.md.done` (0 byte, tạo SAU khi LIMITS chốt);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round263-p4.txt` (NUL-delimited,
  đường dẫn TƯƠNG ĐỐI từ repo root, trailing NUL, chỉ file text đã đổi/thêm — 6 entry:
  LIMITS + .done + 4 script mới).
- **Đếm paths-loop 263 (P4 đếm, T10 đối chiếu):** 11 luồng đã nộp paths (P1 4, P2 1, P3 3,
  T01 2, T1 1, T2 2, T4 2, T56 2, T7 2, T8 1, T9 1) = **23 entry / 23 đường dẫn distinct
  (0 trùng)**; + P4 6 entry → **29 entry / 29 distinct** (T5 chưa nộp paths lúc P4 chốt).
- **Bằng chứng (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-p4/`):**
  `parity263-report-runrun{1,2,3}.json` (N2a 3 run) + `parity263-report-runrun{1,2,3}-attempt1.json`;
  `scratch/` — final263-p4-out.txt, analyze263-p4-out.txt, clamp-scan263-p4-out.txt,
  n11b263-p4-out.txt, early-rate263-p4-out.txt, drift263-p4-out.txt, decode-scan263-out.txt,
  means-263-p4-out.txt (`f7618a28...`), compare-263-p4-p1runF1/F2-out.txt,
  reseed-scan263-p4-out.txt, tone263-p4-fresh-out.txt, clock263-p4-out.txt,
  volkey263-p4-out.txt, kfvol263-p4-out.txt, audiomix263-p4-out.txt,
  duck263-p4-out.txt, oneclip263-p4b-out.txt, playfalse263-run-out.txt,
  playfalse-ab263-run-out.txt, failstop263-test.log, tsc263-fromroot.log,
  tsc263-appsweb.log, parity263-test.log, wide-rederive-263.log,
  batch263-progress.log, wait-batch263-novite.sh, status263-p4.md, check-gate263.sh,
  gate-run263.sh; `headed-parity-p1runF1/`, `headed-parity-p1runF2/` (copy run F của P1).
- **Nợ cho 264:** T5-264 phán pin #234 FINAL + Replay #232/#233/#234/#235 FULL + pin
  #232/#233/#234/#235 + RAM-min 263 đầy đủ + B2 #74 / live #82; T2-264 phán (m) #235
  FINAL + ENOSPC #233/#234/#235 + Replay #232/#233/#234/#235; T7-264 phán CA #95 khi
  run 73bcb82d kết thúc; T8-264 đối chiếu harness T56-263 đầy đủ + kiểm lại E4 webkit +
  O8 trên bundle cuối 264; T9-264 phán pin #235 + theo dõi daemon lan 2; parent phán
  Reboot #53 + #54, DECODE 129/130, 84l10-clean GIỮ 1/GÃY 1 → 0, ngã rẽ đồng hồ q4+q5+q6,
  cách đếm n (m) 122/144 hay 122/145, (q) parent-263.
- **Bài học đợt này (ghi lại để 264 tránh):**
  1. Sed-copy 262→263 làm hỏng dữ liệu: N11b base (n=80 stale), decode-scan WINDOWS
     (cửa 262), means RUNS pool, fielddiff PAIRS, compare script paths. Sau sed-copy
     PHẢI sửa tay windows/pool/pairs và kiểm lại với dữ liệu thật của đợt nguồn.
  2. Preview JSON volkey run4–8 là bản copy 262 cho tới khi P2 sinh lại 04:13–04:21Z;
     mọi tính toán trên chúng trước đó là SỐ 262 — phải hủy và chạy lại.
  3. Lần chạy tone lúc 02:42:37Z trên dữ liệu P2 stale đã hủy; lần chạy tươi 04:11:13Z
     mới là đúng. Mọi file đối chiếu phải kiểm mtime + startedZ trước khi tin.
  4. Docstring `means-263-p1.py` ghi "pooled 261+263" là stale (code đúng 261+262+263);
     nhãn "FPS SACH TONG (261+263)" trong log P1 cũng stale (đúng 261+262+263, 1 run
     sạch 0,85×).
  5. T4 nói "KHÔNG reboot giữa đợt" là stale theo #54 (xảy ra sau poll cuối của T4).
  6. File pan-c attempt 1 của P2 (ghi 03:54:23Z, 36 s sau boot mới, dù run bắt đầu
     trước reboot) là dị thường runtime chưa giải thích được; attempt 1 đã loại đúng.
  7. `flatAligned` trong measure JSON postfix là phép so sánh đã dịch chuyển theo
     start_time (không phải raw Δ); ở 262 raw Δ = 0,0000 (byte-identical), ở 263 raw Δ
     lớn còn flatAligned Δ nhỏ — đừng nhầm hai thứ.
  8. Quét W1 chỉ theo birth time sẽ bỏ sót file ghi trong cửa — cần quét theo mtime
     như DECODE (tiền lệ F-261-P4-1, F-262-T4-1; nay thêm F-263-T9-1? đang trình parent).
  9. /tmp wipe 2 lần trong đợt theo #53/#54 — mọi report/note phải ở kit (bền) hoặc
     tái tạo được; P4 không mất gì đợt này vì đã lưu ở kit.
  10. T5-263 chưa nộp lúc P4 chốt (04:44Z) — P4 ghi số T5 DRAFT qua T9-263 §10 và
      đánh dấu rõ "chưa nộp chính thức"; parent/T10 dùng LIMITS chính thức khi có.
