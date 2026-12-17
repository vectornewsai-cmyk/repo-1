# PHASE9_ROUND268_P4_LIMITS — P4-268 (N2a / recon P1 / guards / DECODE / đối chiếu P3 + P2)

> Lane P4 đợt 268. Đợt mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z
> (03:35:51 +07 10/12); hạn mềm 19:35:51Z — ĐÃ LỠ (P1 nộp muộn vì J rep1 bị reboot #65
> giết giữa chừng, phải chạy lại; xem §3). Boot lúc mở đợt: #242 (btime 1796837706 =
> 17:35:06Z, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8; T1-268 xác minh độc lập).
> Boot lúc nộp: #247 (btime 1796846081 = 19:54:41Z, boot_id
> 9018aeb3-3a0e-4a0e-9709-98e82104ac5d; kiểm 19:58:08Z, up 3 phút).
> KHÔNG PUSH, KHÔNG release/tag. Chỉ stage.

## §0. Lane P4-268 — phạm vi

- N2a: tiếp tục lane N2a theo LIMITS-266 (§2).
- Recon P1-268 (arm J, estimator — trục (2) theo (j)-266): đối chiếu độc lập số đo MAE
  stab10 của P1 tới 4 chữ số thập phân; xác nhận hoặc bác verdict arm J.
- Guards: kiểm tra các guard/revert đứng (frame-2 + tracked=1 + −3, dung sai 4,
  MODE cuối `frame`; bundle 266 BxpVwgFl md5 d02b0425, 1.814.120 B).
- DECODE-268: quét độc lập theo quy trình 266 (P3 scan-2 + P4 + T4 khớp nhau từng
  nhóm từng cửa); đối chiếu với P3 + T4 trước khi nộp.
- Đối chiếu P3 + P2.

Bài học 266 được áp dụng: P4 KHÔNG viết gì trong G1 và trong các GAP trap-GO
(không lặp lại lỗi nhầm marker rỗng thành GO — 266 P4 tự vi phạm G1 1 file,
0 F theo tiền lệ). Mọi lần ghi đều gate-check trước (script gate268-p4.sh,
kiểm đủ 9 marker; check-gate268.sh chỉ kiểm 3 marker chính — dùng gate268-p4.sh
làm chuẩn khi cần chắc chắn).

## §1. Tóm tắt (lane P4)

| Hạng mục | Kết quả 268 |
|---|---|
| N2a #69 | **HOLD UNMET lần 69** — 55/56 (3 run, chỉ pitch-artifact-440 CHƯA ĐẠT; số bit-identical 265/266) |
| Recon P1 arm J | **J TỐT NHẤT TỪ TRƯỚC TỚI NAY nhưng CHƯA ĐẠT mục tiêu ≤15** — pooled stab10 J = **16.9342** (tốt nhất 10 arm); J−B −1.53, J−I −2.71, J−G −1.06 (pooled); cùng đợt J−B −2.5733 (J 16.9342 vs B 19.5075); lặp lại chặt (rep1 17.0028 / rep2 16.8655, lệch 0.1373); field-diff 0 field; reseed sạch (0 mid-play drop) |
| Guards | tsc apps/web PASS (rc=0, log rỗng); parity-test PASS 40; wide 20/20; playfalse FIX (A) đã kiểm chứng; playfalse-ab PASS; **bundle live ĐỔI** BxpVwgFl → QY2RDq0S (1.859.263 B, md5 7e086c23) — source consts = trạng thái revert, parent phán guard bundle |
| DECODE-268 | Quét xong (278.873 file, rc=0). Số F TÙY QUY TẮC (parent phán): P3 đề xuất **0 F (139→139)**; T56 tự báo 1 F; **P4: att-only 2 F (139→141), whole-phase 6 F (139→145)**. 3 lần quét khớp nhau về mặt file, khác nhau ở định nghĩa cửa + file P3 + phạm vi quét (xem §6.4) |
| Đối chiếu P2 | Tone 0/56 ĐẠT (max 0.049051 dB, pan −0.5); vid 0/28 ĐẠT (max 0.070592); vid cửa sổ đầu 3/4 SẠCH (lần c vượt 0.118365); volkey 8/8 ĐẠT (max 0.2189); clock 10/44; audiomix IDENTICAL 4 chữ số; duck −1,2 dB đúng cửa voice; preview 0.0151 dB; kfvol STALE (P2 chưa chạy lại 268). P2 LIMITS chưa nộp lúc P4 chốt |
| Đối chiếu P3 | §13.2 ĐÃ NỘP 19:47Z (xem §5): (A) ĐẠT chuỗi 3→4; sampler v2 CHẠY chuỗi BẬT 1→2; drift CẢI THIỆN 67/435/430 chuỗi 0→1; N11b n 86→88; J live 33/33; DECODE P3 đề xuất 0 F. **P3 SAI BOOT HIỆN TẠI (#245 thay vì #246 — bỏ sót reboot #65)** |
| Reboot | #61–#66 (6 lần; #65 19:26:23Z giết J rep1 lần 1 + scan của P4 đang chạy; #66 19:54:41Z trong lúc P4 sửa LIMITS). Parent phán THẬT/KHÔNG cho từng lần |
| W1 | Chưa quan sát được lúc chốt (xem §6.5) |

## §2. N2a #69 — HOLD UNMET lần 69 (55/56)

3 run qua `run-parity268.sh`, đều rc=1, **55/56**:

| Run | Thời gian (Z) | md5 report |
|---|---|---|
| run1 | 17:44:10 | `be414398c653d3434ac902a56dd0d775` |
| run2 | 17:46:05 | `d6ca8bd0c27b12e0a13118b789c5df28` |
| run3 | 17:48:00 | `8ed8073d5818b6f24e752288f2550ec8` |

- Chỉ FAIL: pitch-artifact-440 (CHƯA ĐẠT). Số đo bit-identical 265/266:
  worst_err_st 0.39800236722239146, worst_AM_depth 0.533859756390392,
  worst_sideband_ratio 0.16009137668798298.
- Chỉ khác nhau giữa các run: 4 thời gian decode wall-clock của ffmpeg trong N11b.
- Cả 3 run TRƯỚC S1 (17:51:55Z), gate CLEAN ở mọi lần kiểm.
- File: `hidden_files/round268-p4/parity268-report-runrun{1,2,3}.json`
  (+ bản `-attempt1`, cùng md5). Md5 đã kiểm lại không đổi sau reboot #62/#63/#64.
- Verdict: **HOLD UNMET lần 69**.

## §3. Recon P1-268 — arm J (frame-2-no-delay-stride1) [ĐỦ — J rep1 + J rep2 + B rep1 + B rep2]

Trục (2) theo (j)-266: estimator — arm J, giữ delay-0 làm base. P1 order thực tế:
B rep1 (xong 19:21Z) → J rep1 lần 1 (19:22–19:26Z, bị reboot #65 giết giữa phase
seek) → J rep1 lần 2 (19:30–19:36Z, xong) → B rep2 (19:37–19:45Z, xong, merge
26/26) → J rep2 (bắt đầu 19:45Z).

### §3.1 Số đo độc lập từ compare JSON của P1 (đọc trực tiếp, chưa qua means)

J rep1 (lần 2, `headed-parity-runJ/compare-268-p1-results.json`, 19:35Z):

| Slot | MAE | RMSE | max |
|---|---|---|---|
| stab10-t1 | 16.9513 | 34.8319 | 246 |
| stab10-t2 | 16.4241 | 34.5620 | 250 |
| stab10-t3 | 17.6330 | 36.5655 | 255 |
| **mean stab10 J rep1** | **17.0028** | — | — |

Đối chiếu: pooled stab10 266 = 19.6458 (I−B +2.23). J rep1 mean 17.0028 THẤP HƠN
pooled 266 (−2.6430) — hướng tốt, nhưng CHƯA KẾT LUẬN (cần J rep2 + B rep1/rep2
cùng đợt làm đối chứng tĩnh; 1 rep chưa đủ).

- bal-t1 SKIP (validity gate: tracked 4 < 5 sau 3 lần phát lại) — bình thường.
- Seek J rep1: 3 SKIP (comb720/deint-d05-seek1/2/3 không có snapshot) — bình thường.

### §3.2 means-268-p4.py (tính lại độc lập, pooled 21 run, rc=0)

RUNS = 261–266 (17) + ("268","B",1/2) + ("268","J",1/2) = 21 run. ARMNAME J =
`frame-2-no-delay-stride1`. Script sửa 1 lỗi trong lúc chạy: vòng in mean theo
arm ghi cứng `"ABCDEFGHI"` (thiếu J) trong khi diff pairs đã có J → KeyError 'J';
đã sửa thành `"ABCDEFGHIJ"` và chạy lại rc=0. Output đầy đủ:
`scratch/means268-p4-out.txt` (316 dòng).

Số đo từng rep (đọc trực tiếp compare JSON, tới 4 chữ số):

| Run | stab10 t1 / t2 / t3 | Mean stab10 |
|---|---|---|
| B rep1 | 23.8411 / 16.1447 / 19.1625 | **19.7161** |
| B rep2 | 23.4547 / 17.5227 / 16.9194 | **19.2989** |
| J rep1 | 16.9513 / 16.4241 / 17.6330 | **17.0028** |
| J rep2 | 17.5197 / 18.4163 / 14.6606 | **16.8655** |

- **Pooled stab10 (gộp mọi rep): J = 16.9342** (sd 1.30, khoảng 14.66–18.42,
  n=6); stab9v J = 17.88 (sd 2.19); bal 18.19; none 4.18. **J là arm tốt nhất
  về stab10 trong 10 arm** (G 17.9915; B 18.4595; I 19.6458 — khớp số 266 tới
  4 chữ số; A 20.8142; C 20.7572; D 20.5541; E 20.2561; F 19.0596; H 19.9425).
- **Chênh lệch pooled: J−B = −1.53; J−I = −2.71; J−G = −1.06**
  (stab9v: J−B −0.74; J−I −1.26; J−G +0.42).
- **Cùng đợt 268 (đối chứng sạch nhất): B mean = 19.5075, J mean = 16.9342
  → J−B = −2.5733.** J tốt hơn B ở cả 2 rep (rep1 −2.7133; rep2 −2.4334).
- **Lặp lại: J rep1 17.0028 vs rep2 16.8655, lệch max 0.1373** (chặt nhất;
  B lệch 2.95 qua các round; I lệch 1.26).
- **Mục tiêu stab10 ≤ 15: KHÔNG arm nào ĐẠT** (J 16.93 gần nhất).
- Đối chứng tĩnh cùng đợt (slot `shaky720/none`): rep1 B 4.07 / J 4.13
  (spread 0.06); rep2 B 4.20 / J 4.23 (spread 0.04) — chặt, không nhiễu pipeline.
- FPS run sạch (off ≥ 18 paints/s): **0 run sạch ở 268** (cả 4 run SAP:
  B rep1 off 10.73, B rep2 8.51, J rep1 3.05, J rep2 10.28 — J rep2 FAIL dòng
  FPS, off 10.28 paints/s, không có dòng paints/s chuẩn nên means ghi "?").
  Tổng 261–266+268: chỉ 1 run sạch (261-B rep3, tỉ lệ 0.85).
- Seek-compare J rep1/rep2: 3 SKIP (comb720/deint-d05-seek1/2/3 không có
  snapshot) — như B; không có số seek để đối chiếu.
- Reseed (`reseed-scan268.py` của P1, rc=0): B rep1 27 drop, B rep2 42 drop,
  J rep1 55 drop, J rep2 17 drop — **TẤT CẢ ở biên playId, GIỮA LƯỢT PHÁT = 0**;
  trajReseeds n>0 = []; bước lùi cùng playId = 0. Sạch, không có bất thường
  reseed ở J.
- P1 LIMITS + means-268-p1.log CHƯA NỘP lúc P4 chốt (19:54Z) — các số trên là
  P4 tính độc lập từ compare JSON thô của P1; parent đối chiếu với số P1 khi có.

### §3.3 Field-diff (mae-fielddiff268-p4.py) — 0 field (THIEU P4)

rc=0. `TONG: fields=0 diffs=0 hook-diffs=0`. Cả J rep1 và J rep2 đều THIEU file
compare phía P4 (`headed-parity-p1runJ1/J2` không tồn tại) — vì (q)-266 "chạy
headed-parity phía P4 TRƯỚC khi DECODE mở" không thực hiện được như viết ở 268:
không có dữ liệu J trước S1 (P1 chưa build J; base-verify build là trạng thái
revert). Means/reseed/seek cross-check ở §3.2 là phương án thay thế (như
265/266). Báo cáo trung thực: không có field-diff độc lập ở 268.

### §3.4 Verdict arm J (P4)

**J CẢI THIỆN RÕ so với I/B/G (J−I −2.71 pooled, J−B −2.5733 cùng đợt, lặp lại
chặt 0.1373), nhưng CHƯA ĐẠT mục tiêu stab10 ≤ 15 (16.9342).** H1 VẪN MỞ.
P4 đề xuất: J là arm mạnh nhất tới nay — giữ J làm base cho trục tiếp theo
(hoặc parent phán giữ I/B làm base nếu muốn thêm bằng chứng). P4 KHÔNG đề xuất
đổi revert base (frame-2 + tracked=1 + −3, MODE `frame`) — J là biến thể
estimator, không phải thay đổi revert.

## §4. Đối chiếu P2-268 (P4 tính lại độc lập từ file tươi của P2)

P2 chạy tươi post-GO: pan268a–d startedZ 19:23:42–19:28:06Z; render268 19:14:29Z;
clock268 + analyze268 viết lại 19:36Z; bundle `index-QY2RDq0S.js` (khớp §7).

### §4.1 Tone (tone268-p4.py, từ pan268a–d + render268)

- TONE ngoài cửa sổ đầu: n=56, vượt 0.055: **0/56 — ĐẠT**. Max CHÍNH XÁC
  **0.049051 dB** (lần b, stereo-mp3-steps, pan −0.5, delta +0.049051).
  Top 5: b −0.5 +0.049051; c −0.5 +0.048634; a −0.5 +0.047320;
  b −0.5 +0.046480; c −0.5 +0.045394.
- TONE gồm cửa sổ đầu: n=64, vượt 0.055: 0/64, max 0.049051.
- VID ngoài cửa sổ đầu: n=28, vượt 0.12: **0/28 — ĐẠT**. Max CHÍNH XÁC
  0.070592 dB (lần c, vid-mp4-steps-long, pan 0, delta +0.070592).
- VID gồm cửa sổ đầu: n=32, vượt 0.12: 0/32, max 0.118365.
- VID cửa sổ đầu từng lần (ngưỡng chuỗi 0.05): a dL −0.036403 ĐẠT;
  b −0.008442 ĐẠT; **c dL −0.118365 VƯỢT**; d −0.012635 ĐẠT → **3/4 SẠCH**
  (266: 0/4 SẠCH — 268 tốt hơn nhưng chưa 4/4).
- Sweep dropout thực [0, 0, 0, 0] (thô [0, 0, 1, 0]).
- Đối chiếu P2 (analyze268-results.txt, viết lại 19:36Z): P2 ghi max stereo
  a 0.047 / b 0.049 / c 0.049 / d 0.045; vid lần c max ngoài 0.071 / gồm
  0.118 — KHỚP số P4 tới 3 chữ số (P4: 0.049051 → 0.049; vid c 0.070592 →
  0.071; 0.118365 → 0.118).
- Lưu ý: max tone 0.049051 sát ngưỡng 0.055 (dư 0.006 dB), và đúng ở pan −0.5
  (điểm P2-267 handoff nhắc xem lại gain smoothing ở pan −0.5). Vẫn ĐẠT.

### §4.2 Volkey (volkey268-p4.py)

8/8 run ĐẠT (ngưỡng 0.30 dB). Max ngoài cửa sổ đầu từng run: run1 0.1333;
**run2 0.2189** (cửa [1,2) dL +0.2189 — outlier giống hệt 266: run2 [1,2) L
+0.219 dB; P4 tính lại 0.2189, khớp 4 chữ số); run3 0.1482; run4 0.1614;
run5 0.1449; run6 0.1457; run7 0.1540; run8 0.1453. Run9–11 không có file
(volkey268-preview-run9/10/11.json thiếu — như 266, chỉ 8 run).

### §4.3 Clock (clock268-results.txt tươi, P2 viết 19:36Z)

11 pass (a/b/c/d/q1–q7), tổng **10/44 case ≥ 0,90×**: a 0/4, b 0/4, c 0/4,
d 4/4 (cả 4 case 0.99–1.00× DAT), q1 4/4, q2 1/4, q3 0/4, q4 1/4, q5 0/4,
q6 0/4, q7 0/4. Bundle toàn `index-QY2RDq0S.js`. (266: 0/44 — 268 tốt hơn
rõ rệt nhờ 2 pass 4/4; vẫn KHÔNG ĐẠT chuẩn (ii) theo phán của P2/parent.)

### §4.4 Audiomix / duck / preview

- Audiomix (audiomix268-p4.py): JSON 268 vs 264 **IDENTICAL 4 chữ số**
  (r268-p0/p0.5/p1/pm0.5/pm1/vid-p-05). RMS đo lại từ WAV gốc khớp JSON
  (vd p0 L −27.1095 vs −27.10951028969746).
- Duck (duck268-p4.py): duck240 ON vs OFF — cửa voice 1–3 s giảm ~−1,2 dB
  (dL −1.2028/−1.2034/−1.2336/−1.2248); ngoài cửa ~0.0000–0.0018.
  Ducking HOẠT ĐỘNG đúng cửa.
- Preview (preview268-p4.py): nested240.wav, maxAbsDeltaAlignedDb
  **0.015143392072587858**; W1 dLa +0.0070 / dRa −0.0094; W2 +0.0135/−0.0025;
  W3 +0.0151/+0.0086. PASS.

### §4.5 Kfvol — STALE (không phải số 268)

`kfvol268-xcheck-results-run{1..4}.json` có startedZ 13:25:09–13:27:07Z = dữ liệu
266, P2 CHƯA chạy lại ở 268 (giống tình trạng 266). Số P4 tính lại
(W1' max 0.0330 dB, run4 R −0.0330) chỉ là dữ liệu 266 tính lại — KHÔNG dùng
làm kết luận 268. Dùng số cuối của P2 khi P2 chạy lại/nộp.

## §5. Đối chiếu P3-268 (P3 LIMITS nộp 19:47Z, 33.291 B)

### §5.1 Số P3 (trích §13.2 + bảng tóm tắt P3-268; P4 không đo lại các số này,
chỉ đối chiếu tính nhất quán với dữ liệu P4 có)

| Hạng mục | P3-268 |
|---|---|
| (A) RMS=0 | **ĐẠT, chuỗi 3→4** — 0 mẫu RMS=0 mọi pass (long/a/b/c/d/smoke, ph1, sau first sound); first-sound idx long 139, a 171, b 192, c 162, d 157, smoke 466; 0 chuỗi ≥3 |
| Sampler v2 | **CHẠY, chuỗi BẬT 1→2** — early-rate long+a 15/17 = 88,2% > 15%; SAMPLER268-ON 18:10:56Z; conc long/a/b/c/d đủ mẫu |
| Drift S2 | **CẢI THIỆN, chuỗi 0→1** — 67/435/430 (clusters/raw/kept), cải thiện cả 3 số so với 266 (98/570/558); P3 kiểm độc lập bằng Python heredoc, khớp analyze268-out.txt + dive logs + clusters JSON |
| N11b | **n 86→88** — 2 điểm mới (b 3.202, c 2.692), median 2.388, mean 2.992, ĐẠT 80/88 |
| J live ph1 | **33/33, 0 trượt** (smoke ph1 n=1 không tính vào 33) |
| J15 | **0/1.700, biên 0.318 s KHÔNG ĐỔI (lần thứ 32)** |
| Clamp (i) | **(i)=0, chuỗi 0-(i) 1→2** — driver 33 bước Δ44, toàn (iii) |
| Re-decode [270,300] | **5/5 nhanh hơn → 186/245** |
| PFR | **0/375** (369+6); luật ph1-only giữ nguyên |
| Demux >900 ms | **pool GIỮ 85** (0 sự kiện mới) |
| Flush ≥6 s | **ph1 19/38, mọi pha 30/58 — TỆ HƠN NHẸ** (tỷ lệ ~50% ≈ 266) |
| Yên #132 | **0 lượt hợp lệ; chuỗi GIỮ 0; P3' GIỮ 82** — 0 attempt, gate không mở tới hạn 20:00:00Z; poller chết 19:26:40Z (theo #65) không restart |
| DECODE | P3 đề xuất **139→139 (0 F)** — xem §6.4 |

- SAMPLER268-ON tồn tại (P3). P3 chạy xong D1c GO THẬT 19:11:29Z, 5/5 OK att1.
- Long #244 (D1b, bảo toàn trong `boot244/`, KHÔNG tính vào (A) chính thức):
  **235 mẫu RMS=0 liên tiếp (idx 1524–1758), im lặng 13,7 s giữa pass, playhead
  đóng băng ~250,37, do rebuild #3 decode 43.654 ms** — sự kiện (A) thật đầu tiên
  sau nhiều đợt (266: 0 mọi pass; 265: 0), xảy ra dưới tải nặng (loadPreClick
  5,42). Không tính vào (A) 268 theo quy ước đứng (chỉ JSON tại chỗ mới tính;
  tiền lệ long #239 ở 266). Ghi nhận để T1/T5/T01 đối chiếu.
- P3 ghi nhận: mất poll do LOG_BUF (tái phát F-264-T4-1, lần thứ 3) — poll #11+
  trong D1b và poll trong D1a không có trong poll-t4.log (log chỉ checkpoint khi
  marker sạch). P3 không tự sửa poller của T4.
- P3 watcher: kiếp 1 pid 118360 start 17:48:49Z, chết theo #62; kiếp 2 pid 4768
  restart 17:58:39Z, kết thúc 18:10:56Z sau "normal-a OK". KHÔNG dùng `pkill -f`.
- P3 xác nhận lệch đồng hồ giữa các boot ~40 s (đồng hồ mới chậm hơn; tiền lệ
  266 ~35 s). Mỗi cửa DECODE tự nhất quán trên đồng hồ của nó.
- P3 ghi D1a BOOT_NUM=242 là NHÃN SAI (driver lần 1 chạy trên #243; JSON
  bootId/btime đúng là #243; không script phân tích nào dùng boot.num — chỉ
  metadata). D1b BOOT_NUM=244 đúng; D1c BOOT_NUM=245 đúng.

### §5.2 LỖI CỦA P3: sai boot hiện tại — bỏ sót reboot #65

P3-268 LIMITS (viết ~19:47Z) ghi: "Boot lúc viết LIMITS vẫn **#245** (btime
1796841382, boot_id `b7c32f06...`, kiểm 19:12Z và 19:40Z)" và "**BA REBOOT
trong đợt: #62, #63, #64**". **SAI.** P4 kiểm trực tiếp /proc/stat + boot_id
lúc 19:31:18Z VÀ 19:50:24Z: btime **1796844383 = 19:26:23Z**, boot_id
**71f03a97-180d-4196-a33b-d688baac104f** — boot **#246**, up 24 phút lúc 19:50:24Z.
Reboot #65 xảy ra 19:26:23Z, 14 phút TRƯỚC lần kiểm 19:40Z mà P3 viện dẫn.
P3 đã bỏ sót #65 hoàn toàn (cũng là lý do P3 không biết J rep1 lần 1 của P1 bị
giết giữa chừng, và poller yên chết 19:26:40Z không restart — P3 ghi yên #132
đúng về sự kiện nhưng sai về boot). Có thể P3 đọc boot từ giá trị cache/nhãn
driver (BOOT_NUM=245 của D1c) thay vì /proc/stat trực tiếp. **Dùng numbering
boot/reboot của P4 (§8) làm chuẩn.** Parent yêu cầu P3 sửa lại §-đầu LIMITS-268
của mình (boot hiện tại #246; tổng reboot trong đợt: #61–#65, trong đó #62–#65
cắt driver/P1).

### §5.3 P3 giải thích file mjs trong gap S1

P3 xác nhận `benchmarks/reverse268/audio-probe-268.mjs` (mtime 17:53:49Z) là
**P3 sửa tay probe của mình** (không sửa code sản phẩm): `clickTransport` chọn
theo aria-label i18n vi ("▶"→"Phát (Space)", "⏸"→"Tạm dừng (Space)") vì Giai
đoạn 1 UI đổi glyph text sang icon Lucide SVG; `node --check` OK sau sửa.
P3 cho rằng file "nằm trong khe marker HẠ (17:52:14–17:53:54Z) — không nhiễm
DECODE" (định nghĩa S1 att-only của P3). P4 ghi nhận lý do sửa là chính đáng
(sửa lỗi khiến att1 thất bại), nhưng việc có tính F hay không vẫn tùy định nghĩa
S1 — parent phán (xem §6.3–§6.4).

## §6. DECODE-268

### §6.1 Cửa (P4, nửa-mở [a, b); giây biên: a vào, b ra)

| Cửa | Khoảng (Z) | Epoch | Boot | Ghi chú |
|---|---|---|---|---|
| S1 (whole-phase) | 17:51:55 – 17:57:12 | (1796838715, 1796839032) | #242 → #243 | att1 + gap + att2; reboot #62 trong gap |
| S1a (att1) | 17:51:55 – 17:52:14 | (1796838715, 1796838734) | #242 | exit=1, "không bấm được nút phát xuôi" |
| S1b (att2) | 17:53:54 – 17:57:12 | (1796838834, 1796839032) | #243 | exit=0 |
| G1 | 17:57:12 – 17:57:34 | (1796839032, 1796839054) | #243 | 22 s; P4 không viết gì |
| D1a | 17:57:34 – 18:25:14 | (1796839054, 1796840714) | #243 | long OK, a OK, b đang chạy; chết theo #63; trap GO 18:25:52Z là ARTIFACT (lệch đồng hồ ~38 s, khớp mẫu 266: 35–40 s) |
| GAP-D1ab | 18:25:14 – 18:27:55 | (1796840714, 1796840875) | — | marker vắng; G1-like |
| D1b | 18:27:55 – 18:36:22 | (1796840875, 1796841382) | #244 | long redo OK 18:33:18Z, a redo đang chạy; chết theo #64; trap GO 18:36:55Z là ARTIFACT |
| GAP-D1bc | 18:36:22 – 18:38:03 | (1796841382, 1796841483) | — | marker vắng; G1-like |
| D1c | 18:38:03 – 19:11:29 | (1796841483, 1796843489) | #245 | long OK 18:43:07Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d OK ~19:10Z; **GO THẬT 19:11:29Z**, driver kết thúc bình thường; cả 2 marker đã gỡ; gate CLEAR 19:18:41Z (gate268-p4.sh, đủ 9 marker vắng) |

Marker đặt ở CẢ `hidden_files/DECODE-MEASURING` và `repo-1/DECODE-MEASURING`
(mới ở 268). P3 bảo toàn chứng cứ D1a → `round268-p3/boot243/`, D1b →
`round268-p3/boot244/`.

### §6.2 Quét P4 (decode-scan268.py, chạy 19:23:39–~19:27Z, 278.873 file, rc=0)

Quét SPAN reboot #65 (19:26:23Z) — dump `birth-scan268-all.txt` đầy đủ
278.873 dòng, khớp tổng số file; mọi cửa đều kết thúc 19:11:29Z (trước reboot)
nên reboot không làm mất file trong cửa. Output: `scratch/decode-scan268-out.txt`;
dump: `scratch/birth-scan268-all.txt`. Các số dưới ĐÃ LOẠI file của P3/P4
(không tính file lane mình + lane đo).

| Cửa | mtime | birth | File (ngoài P3/P4) |
|---|---|---|---|
| S1 whole-phase | 3 | 4 | mtime: 3 file T4 (blockers-ps-9.txt, blockers-list-9.txt, postboot-t4-268-gate0wait-i1-9.log; mtime+birth 17:52:46–47Z, trong gap, poll #9 của T4, sau #62). birth: 3 file trên + `round268-t56/smoke/test-waiter-glob-268t56.log` (birth 17:53:40Z trong gap, mtime 19:24:07Z — daemon log ghi liên tục, theo luật daemon ghi nhận bỏ sót, KHÔNG cộng F). Repo-1 mtime: 1 file — `benchmarks/reverse268/audio-probe-268.mjs` (mtime 17:53:49Z trong gap, birth 17:46:53Z — nghi P3 sửa tay giữa 2 attempt để sửa lỗi click att1; ứng viên F theo định nghĩa whole-phase) |
| S1a att1 | 0 | 0 | — |
| S1b att2 | 0 | 0 | — |
| G1 | 0 | 0 | — |
| D1a | 0 | 0 | — |
| GAP-D1ab | 1 | 0 | 1 file T4 (postboot-t4-268-gate0wait-i4-10.log, 18:27:41Z — T4 BOOT-DOI RESUME poll #10; marker vắng, G1-like, 0 F theo tiền lệ) |
| D1b | 1 | 0 | `round268-t56/replay-watch-268-spawn.log` (mtime 18:29:35Z, birth 17:49:58Z, 0 B — spawn-log truncate/append khi watcher gen-16 spawn sau #63; daemon/restart artifact, mơ hồ; T56 TỰ BÁO là F-268-T56-1, xem §6.3) |
| GAP-D1bc | 0 | 0 | — |
| D1c | 3 | 0 | `round268-t56/replay-watch-268.sh` (mtime 18:38:15Z, birth 17:45:27Z, 21.436 B — script EDIT 12 s sau khi D1c mở, nghi T56 sửa tay khi restart sau #64, gồm fix F-265-T56-2 log(); ứng viên F, cần T56/P3 xác nhận); `round268-t4/poll-t4.err.log` (mtime 18:39:32Z, 0 B) + `monitor-268.log` (mtime 18:39:35Z, 0 B) — truncate 0 B khi T4 poller restart sau #64 (`2> poll-t4.err.log`; monitor-268.sh FIX F-244-T4-13); daemon restart artifact, 0 F theo tiền lệ daemon |
| dist/ | 0 | 0 | — |
| repo-1 birth | 0 | 0 | mọi cửa |

### §6.3 Ứng viên F (P4 ghi nhận, P3 + parent phán)

1. **F-268-T56-1 (T56 TỰ BÁO; P3 PHẢN ĐỐI):** `round268-t56/replay-watch-268-spawn.log`
   truncate 0 B, mtime 18:29:35Z trong D1b. Header của `replay-watch-268.sh`
   (viết lại 19:29:38Z) ghi rõ: "spawn.log bị truncate trong cửa — F-268-T56-1,
   xem LIMITS §10". T56 tự nhận. **P3 (§13.2-268) xếp file này là "daemon
   replay-watch append" → 0 F theo bài học 7-264.** P4 giữ quan điểm: file 0 B
   là truncate (lần spawn xóa sạch log spawn trước), không phải append (append
   log phải còn nội dung cũ); T56 là lane sở hữu và tự báo F. Parent phán
   (T56 vs P3).
2. **F-268-T56-2 (ứng viên, P4 đề xuất):** `round268-t56/replay-watch-268.sh`
   EDIT, mtime 18:38:15Z trong D1c (12 s sau marker D1c), size lúc quét 21.436 B.
   File sau đó được viết lại lần nữa 19:29:38Z (22.543 B, ngoài mọi cửa — ghi
   header kiếp 18 sau #65). Lần ghi trong cửa là sửa tay của T56 khi restart
   watcher sau #64. Cùng loại với file T4 D1a ở 266 (đã tính F). **BẰNG CHỨNG
   DUY NHẤT là quét của P4:** P3 quét lúc 19:30:09Z — SAU lần viết lại 19:29:38Z
   (mtime lúc đó đã là 19:29:38Z, ngoài mọi cửa) nên quét P3 không thấy lần ghi
   18:38:15Z; T4 quét cửa MW-5 bắt đầu 18:38:18Z (sau lần ghi 3 s) nên cũng
   không thấy. Quét lại bây giờ cũng không thấy (mtime hiện tại 19:29:38Z).
   Dump `birth-scan268-all.txt` của P4 (ghi 19:26:39Z, 278.873 dòng) + output
   quét (19:27:02Z) là bản ghi duy nhất của mtime 18:38:15Z / size 21.436 B.
   Header hiện tại của file (ghi kiếp 17/18) corroborate việc T56 sửa script
   quanh lúc restart D1c. Cần T56 xác nhận nội dung lần sửa; parent phán.
3. **Ứng viên S1 (tùy định nghĩa S1):**
   - Định nghĩa att-only (chỉ att1 + att2): S1 = 0 file (att1 0/0, att2 0/0).
   - Định nghĩa whole-phase [17:51:55, 17:57:12]: +3 file T4 (poll #9 snapshots,
     mtime 17:52:46–47Z trong gap) +1 file repo-1 `benchmarks/reverse268/
     audio-probe-268.mjs` (mtime 17:53:49Z trong gap). Daemon log T56
     (birth 17:53:40Z) ghi nhận bỏ sót, KHÔNG cộng.
   - Lưu ý biên: log smoke của P3 (`probe-268-longA-normal-smoke.log`,
     birth 17:51:55 = a, mtime 17:57:12 = b) — P3 tính vào S1 (biên đóng), P4
     loại theo nửa-mở [a, b) (mtime = b → ra). Xem §6.4.
4. **File của P3 trong cửa (P3 tự liệt kê, P4 KHÔNG cộng):** driver logs,
   conc logs, audio JSONs, SAMPLER268-ON, bản sao bảo toàn boot243/boot244
   (birth = giây marker restart). Đây là đầu ra của phép đo / bảo toàn chứng cứ
   — P4 coi là 0 F theo tiền lệ (driver phải ghi log mới đo được), parent/P3
   phán cuối. Số lượng P3 tự liệt kê: S1a 1, S1 2, G1 4, D1a 10, D1b 4,
   G2 3, D1c 21 (xem §6.4).

### §6.4 Đối chiếu 3 lần quét (P4 vs P3 scan-2 vs T4)

- **P3** (decode-scan268-out.txt, quét 19:30:09Z, 256.395 file): dùng cửa
  D1a kết thúc ở trap-GO 18:25:52Z (1796840752) thay vì reboot 18:25:14Z, D1b
  kết thúc ở trap-GO 18:36:55Z (1796841415) thay vì reboot 18:36:22Z, và biên
  ĐÓNG (mtime = b vẫn tính). P3 liệt kê cả file của chính mình. P3 KHÔNG liệt
  kê `replay-watch-268.sh` (edit 18:38:15Z trong D1c) — **đã rõ lý do: P3 quét
  lúc 19:30:09Z, sau khi T56 viết lại file lúc 19:29:38Z (xem §6.3 điểm 2);
  không phải do phạm vi quét thiếu `round268-t56/`** (P3 có quét thư mục này —
  P3 liệt kê spawn.log trong D1b). Tổng file P3 quét 256.395, ít hơn P4 278.873
  — khác gốc quét (P3 quét hẹp hơn), nhưng không ảnh hưởng các file trong cửa
  trừ trường hợp timing trên. P3 cũng không liệt kê
  `benchmarks/reverse268/audio-probe-268.mjs` (S1 của P3 chỉ tính att2,
  mjs 17:53:49Z nằm trước att2 — và P3 giải thích ở §5.3). P3 kết luận
  "T01/T1/T2/T5/T7/T8/T9/P1/P2/P4/T10/T56 (trừ 1 file T56 ở D1b) vắng mặt mọi
  cửa" — **SAI ở phần T56** (còn script edit D1c mà P3 bỏ sót vì timing);
  các lane còn lại đúng là vắng mặt theo cả 3 lần quét.
- **T4** (scan-windows-268-out.txt, quét 19:30–19:32Z, mtime 279.116 /
  birth 279.118 file): dùng cửa marker-watch MW-1..MW-5 (khác cửa DECODE),
  LOẠI file của chính mình (round268-t4). Kết quả khớp P4 về mặt file:
  MW-2 thấy 2 file P3 trong gap S1; MW-4 thấy spawn.log T56; MW-5 (bắt đầu
  18:38:18Z) không thấy script T56 (edit 18:38:15Z — trước MW-5 3 s) và không
  thấy file T4 (đã loại). File T4 trong gap S1 (17:52:46–47Z) rơi vào khoảng
  trống giữa MW-1 (hết 17:52:28Z) và MW-2 (bắt đầu 17:55:06Z) — T4 không quét
  được nhóm này.
- **Kết luận đối chiếu:** 3 lần quét KHỚP NHAU về mặt file (không có file nào
  1 lần quét thấy mà 2 lần còn lại phủ nhận, trừ script T56 mà P3 bỏ sót).
  Khác nhau chỉ ở: (a) định nghĩa S1 (whole-phase vs att-only), (b) quy tắc
  biên ([a, b) vs đóng), (c) cửa D1a/D1b kết thúc ở reboot hay trap-GO,
  (d) file của P3 có tính không, (e) phạm vi quét của P3. Parent phán cuối
  theo 5 điểm này.

### §6.5 W1

Chưa quan sát được lúc P4 chốt (không có marker W1-ACTIVE nào xuất hiện tới
19:46Z; FREEZE 19:35:51Z). Nếu W1 mở sau khi P4 nộp, T9/parent phán riêng.
P4 không viết gì trong W1 (mọi lần ghi đều gate-check trước).

## §7. Guards

### §7.1 Bundle live ĐỔI — parent phán guard bundle

- dist/ hiện chỉ còn `index-QY2RDq0S.js` (1.859.263 B, md5
  `7e086c23e9f85cb70736fa73ef5fdf9d`), dist/index.html mtime 17:48:36Z;
  `BxpVwgFl` đã mất. Nguyên nhân: P1-268 base-verify build vào
  `/tmp/dist268-base-verify/` rồi copy sang live dist ~17:48:36Z (trước S1);
  không có script nào trong kit ghi lại bước base-verify (run268.sh chỉ copy
  khi COPY_DIST=1).
- Source consts đã kiểm = trạng thái revert: MODE `frame`
  (stabilizePreview.ts dòng 283), STRIDE 2, MIN_INTERVAL_MS 33,
  RESEED_MAX_BACKSTEP 4, CENTER false, GAUSSIAN false, WINDOW_H false,
  NO_DELAY_I false, STRIDE1_J false, BLUR_HALF_RES true.
- P3 smoke + driver đã load QY2RDq0S. P2 đo trên QY2RDq0S (§4.3).
- **Parent phán:** source consts ĐỨNG nhưng bundle hash đổi — guard bundle
  (BxpVwgFl / d02b0425 / 1.814.120 B) có còn giữ không, hay cập nhật sang
  QY2RDq0S. P4 không tự phán.

### §7.2 Guards chạy (sau GO thật, gate-check trước mỗi bước)

| Guard | Kết quả |
|---|---|
| fail-stop | rc=3 (17:50:11Z, trước S1; log `scratch/failstop268-test.log`) — PASS (đúng mã fail-stop) |
| tsc apps/web | rc=0, log rỗng (`scratch/tsc268-appsweb.log`, 0 B) — PASS |
| tsc từ repo root | rc=1, log 4.794 B — CHỈ LÀ HELP TEXT của tsc (không có tsconfig.json ở repo root nên `npx tsc --noEmit` in help và thoát 1; 0 lỗi kiểu). Không phải lỗi code. Ghi chú: LIMITS-266 ghi "tsc fromroot rc=0 (log rỗng)" — P4-268 không tái tạo được rc=0 với cùng lệnh (do thiếu tsconfig ở root); phán guard tsc dựa trên apps/web PASS |
| parity-test | rc=0, **PASS 40 test** (`scratch/parity268-test.log`) |
| wide | rc=0, **KẾT HỢP 20/20 \| band 20/20 \| WIDE 20/20** (`scratch/wide268-p4-out.txt`); non-m12 band-only 70/70; −12 maxAM 0.240 max\|errSt\| 0.030 |
| playfalse | rc=0, **FIX (A) ĐÃ KIỂM CHỨNG** — fingerprint=CO, unitControl=OK, negativeControl=OK (`scratch/playfalse268-run.log`) |
| playfalse-ab | rc=0, **PASS** — fix (A) đổi chu kỳ 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học (`scratch/playfalse-ab268-out.txt`) |
| vite | KHÔNG CHẠY (như 264/265/266) |

## §8. Reboot #61–#65 (P4 đo trực tiếp /proc/stat + boot_id; parent phán THẬT/KHÔNG)

| # | Thời gian (Z) | Chuyển | Boot mới | Boot cũ sống | Ghi chú |
|---|---|---|---|---|---|
| #61 | 17:35:06 | #241 → #242 | b062a815 | 13.485 s | ~45 s TRƯỚC khi đợt mở; T1 không phán THẬT/KHÔNG |
| #62 | 17:52:26 | #242 → #243 | eece0fe8 | 1.040 s | trong gap S1 giữa 2 attempt; /tmp bị xóa; vite dev server P1 (pid 170589) chết; T9 marker-watch chết (gap poll 17:53:08–17:55:06Z); T4 poll #9 17:52:46Z vẫn ghi boot cũ b062a815 (poller đọc cache/log tail; T4 xác nhận ở poll #10 18:27:41Z "BOOT-DOI RESUME... boot-trong-log-cuoi=b062a815 (doi boot: b062a815 -> e2b6becf)", bỏ qua #243) |
| #63 | 18:25:14 | #243 → #244 | e2b6becf | 1.968 s | giết driver P3 giữa D1a (normal-b đang chạy) |
| #64 | 18:36:22 | #244 → #245 | b7c32f06 | 668 s | giết driver giữa D1b (normal-a redo đang chạy) |
| #65 | 19:26:23 | #245 → #246 | 71f03a97 | 3.571 s | giết J rep1 lần 1 của P1 giữa phase seek; quét DECODE của P4 đang chạy (span qua reboot, dump đầy đủ — xem §6.2); T56 kiếp 17 chết, kiếp 18 spawn 19:29:38Z |
| #66 | 19:54:41 | #246 → #247 | 9018aeb3 | 1.698 s | xảy ra TRONG LÚC P4 đang sửa LIMITS (giữa lần sửa §5 và §6.3); không mất dữ liệu (các lần sửa đều ghi đĩa thành công); P1/P2 LIMITS vẫn chưa nộp sau #66 |

- Boot lúc nộp: #247 (btime 1796846081 = 19:54:41Z, boot_id 9018aeb3; kiểm
  19:58:08Z, up 3 phút). Tổng cộng **6 reboot** trong/quanh đợt (#61–#66).
- **Lưu ý numbering:** T56 đánh số boot/reboot THẤP HƠN P4 đúng 1 (T56 gọi boot
  hiện tại "#245", reboot 19:26:23Z là "#64"; T56 bỏ sót #62 trong đếm của mình
  nên mọi số sau đó lệch 1; header `replay-watch-268.sh` còn ghi sai reboot
  nào giết kiếp nào — vd kiếp 15 chết theo #62 lúc 17:52:26Z chứ không phải
  18:25:14Z). Dùng numbering của P4 (§8) làm chuẩn; T56 cần sửa lại số của mình.
- T56 đo lệch đồng hồ ~41 s ở #65 (poll 19:27:04Z vs btime 19:26:23Z) — khớp
  mẫu lệch 35–40 s của 266.
- POSTBOOT #242: `round268-t56/POSTBOOT_PASS-b062a815`, 1.231 B, md5 `29d9f5aa`,
  mtime 17:51:35Z.

## §9. Handover / việc còn lại cho parent + T10

1. **Phán guard bundle (§7.1):** source consts ĐỨNG nhưng bundle đổi sang
   QY2RDq0S — giữ guard cũ hay cập nhật.
2. **Phán DECODE F cuối (§6.3–§6.4):** 5 điểm — (a) S1 whole-phase hay
   att-only; (b) biên [a, b) hay đóng (moot với log smoke của P3 — file của P3,
   0 F theo cả 2 cách); (c) D1a/D1b kết thúc ở reboot hay trap-GO (chỉ đổi
   file của P3, 0 F theo cả 2 cách); (d) file của P3 (driver logs / bản sao
   bảo toàn) có tính không; (e) 2 file T56: spawn.log (T56 báo F, P3 báo 0 F
   daemon-append) + script edit D1c (chỉ quét P4 thấy — xem §6.3 điểm 2).
   Số F: P3 0 F (139→139); T56 tự báo 1 F; **P4: att-only 2 F (139→141),
   whole-phase 6 F (139→145 = 2 T56 + 3 T4 gap S1 + 1 mjs)**.
3. **Phán arm J (§3):** J tốt nhất tới nay (pooled 16.9342, J−I −2.71) nhưng
   CHƯA ĐẠT ≤15 → H1 VẪN MỞ. Parent quyết trục tiếp theo (giữ J làm base hay
   đổi hướng). P1 LIMITS chưa nộp lúc P4 chốt — parent đối chiếu số P1 với
   §3.2 khi có (P4 tính độc lập từ JSON thô).
4. **Phán reboot #61–#66 THẬT/KHÔNG** (parent; T1 không phán). Lưu ý P3 sai
   boot hiện tại (§5.2) — yêu cầu P3 sửa LIMITS-268 của mình.
5. **P2 LIMITS** chưa nộp lúc P4 chốt — parent đối chiếu tone/volkey/clock
   với §4 khi có (P4 tính lại độc lập từ file tươi của P2).
6. **P2 kfvol** chưa chạy lại ở 268 — dùng số cuối của P2.
7. **(m) #241 / CA #99/#100 / OUTAGE #24:** theo T1-268 + T2-268 đã nộp
   (T2 đề xuất (m) #241 = 1 FINAL, n 127/151 → 128/152; ENOSPC #240 = 0 FINAL;
   OUTAGE cửa sổ 266 KHÔNG MỚI, tổng 23; OUTAGE ứng viên #24 cho cửa sổ 267 —
   T2 không phán, chuyển parent). Parent phán.

## §10. Ghi chú / sự cố trong lane

1. **/tmp bị xóa 2 lần (reboot #62, #64):** mất `/tmp/decode-scan268-prep.py`,
   `/tmp/mae-fielddiff268-p4-prep.py`, `/tmp/limits268-skeleton.md`. Bài học:
   đừng để file làm việc duy nhất ở /tmp khi reboot liên tục; skeleton LIMITS
   đã viết lại từ context (bản này).
2. **Lệnh `sed ... > kit/decode-scan268.py` làm trunc file kit về 0 B**
   (redirect tạo output trước khi sed đọc input thiếu): đã khôi phục bằng
   copy lại từ round266-p4 + patch lại với assert. Bài học: không redirect
   lên file kit khi input có thể thiếu; stage qua temp đã kiểm trước.
3. **T56 tự báo F-268-T56-1 trong header script** (xem §6.3) — P4 ghi nhận
   nguyên văn, không tự thêm/bớt.
4. **T4 poll #9 ghi sai boot** (17:52:46Z vẫn ghi b062a815, 20 s sau #62) —
   poller đọc cache; T4 đã tự xác nhận ở poll #10. Không ảnh hưởng cửa DECODE
   (P4 dùng /proc/stat trực tiếp).
5. **T01-268 draft** `gap-append-268-draft.md` birth+mtime 17:45:02Z — TRƯỚC S1,
   không nằm trong cửa nào (khác 266).
6. **Marker-watch T9:** PRESENT 17:52:08Z (att1), CLEAR 17:52:28–17:53:08Z,
   gap 17:53:08–17:55:06Z (watcher chết theo #62), PRESENT từ 17:55:06Z;
   b2watch-gated.sh chạy từ 17:55Z. Lưu ý: `round265-t9/marker-watch.sh`
   vẫn chạy (pid 2898) — có thể là watcher cũ sót lại.
7. **Kit P4:** 32 script sed-copy từ round266-p4, 0 leftover "266" trong code;
   repo scripts `parity268-run.mjs`, `parity268-run-test.mjs`,
   `playfalse268-run.mjs`, `playfalse-trigger268.test.ts` (sed-copy, 0 leftover 266).

## Phụ lục A. Md5 các file làm việc chính (P4-268)

Md5 của LIMITS / `.done` / paths file xem báo cáo nộp của P4 (tính sau lần ghi
cuối cùng — không tự ghi md5 của chính file này vào trong nó). Kit P4:
`hidden_files/round268-p4/` (32 script); scratch: `hidden_files/round268-p4/scratch/`.

| File | md5 | Ghi chú |
|---|---|---|
| scratch/means268-p4-out.txt (25.933 B, 19:53:03Z) | `ce1cbacf5147d8efa7a7b8657394c2df` | means 21 run, rc=0 |
| scratch/decode-scan268-out.txt (3.813 B, 19:27:02Z) | `46fb58b55013ba1f0081377b3d69f6e9` | quét DECODE 278.873 file |
| scratch/birth-scan268-all.txt (41.717.359 B, 19:26:39Z) | `7fdc483f5da16ab34d5c2cfdd0e244dc` | dump stat toàn bộ file (bằng chứng duy nhất mtime 18:38:15Z của script T56) |
| scratch/tone268-p4-out.txt | `1f7b0d37993f27af6a56e979f2b618a9` | tone 0/56, vid 0/28 |
| scratch/volkey268-p4-out.txt | `43bed47bb16075714845e4b4dee07333` | volkey 8/8, max 0.2189 |
| scratch/kfvol268-p4-out.txt | `3b185fdc945a98196f93bcf41d367d0a` | STALE (dữ liệu 266) |
| scratch/audiomix268-p4-out.txt | `aa8141024fd590f0854e73d82ada34db` | IDENTICAL 4 chữ số |
| scratch/duck268-p4-out.txt | `765e0de90890934e40ea7d836676e867` | duck −1,2 dB |
| scratch/preview268-p4-out.txt | `27f798027ab5324b0ffaa2dbf4ed85b0` | preview 0.0151 dB |
| scratch/wide268-p4-out.txt | `e4eaa9a55d1e01583addcce62e2d15c3` | wide 20/20 |
| scratch/parity268-test.log | `acdd03f113eef8459f1cc45c9f84ed11` | PASS 40 test |
| scratch/playfalse268-run.log | `92fc7b6d5a08dfa9d85e0745ed772808` | FIX (A) đã kiểm chứng |
| scratch/playfalse-ab268-out.txt | `5368df02cfbf27e9d54b6c0ed2d9c86b` | PASS |
| scratch/tsc268-appsweb.log (0 B) | `d41d8cd98f00b204e9800998ecf8427e` | tsc apps/web rc=0 |
| scratch/tsc268-fromroot.log (4.794 B) | `75b3947c4c337d060aed9a8480a74636` | help text (không có tsconfig ở root) |
| scratch/reseed268-p4-out.txt | `6041c7fb98bc3ea0ce0d674b39e9dd8f` | reseed sạch |
| scratch/mae-fielddiff268-p4-out.txt | `bc8a8d79f6dc6a5c3e47df427e66caae` | 0 field (THIEU P4) |
| parity268-report-runrun1.json | `be414398c653d3434ac902a56dd0d775` | N2a run1, 55/56 |
| parity268-report-runrun2.json | `d6ca8bd0c27b12e0a13118b789c5df28` | N2a run2, 55/56 |
| parity268-report-runrun3.json | `8ed8073d5818b6f24e752288f2550ec8` | N2a run3, 55/56 |

Repo scripts nộp kèm (stage trong paths file): `scripts/parity268-run.mjs`,
`scripts/parity268-run-test.mjs`, `scripts/playfalse268-run.mjs`,
`scripts/playfalse-trigger268.test.ts` (sed-copy từ 266, 0 leftover "266").
