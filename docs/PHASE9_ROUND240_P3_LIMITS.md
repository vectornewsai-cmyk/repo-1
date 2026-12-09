# PHASE9 ROUND 240 — P3 LIMITS (J live / J15 / N11b / drift / playFalse / RMS=0 (A) / PFR / re-decode)

Đợt 240 = đợt thứ 48 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Cron run `fd0e55a1-38cc-420c-8f63-7d4b3b00a075`, mở 03:35
+07 06/12/2026 = 20:35:51Z 05/12/2026. Hạn cứng 23:35:51Z 05/12/2026
(epoch 1796513751) = 06:35:51 +07 06/12/2026 — brief ghi nhầm "23:35:51Z
06/12" (lỗi ngày của điều phối; T56-240 phát hiện, F-240-T56-8). Cờ nộp
trước ~23:00Z 05/12/2026. KHÔNG PUSH.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-237: 98.487 B / `53e243bd649850e84addff94f9f08c00`** — parent
  đóng, 17 bullet (a)–(q), ĐỢT SẠCH #23. P3 kiểm md5 lúc mở đợt ~20:41Z và
  kiểm lại trước khi viết LIMITS này (21:43:20Z): **KHÔNG ĐỔI**.
- **GAP: `dec055a5` (1.692.759 B) lúc mở đợt.** T01-240 append §166 + §167
  lúc 20:44:55Z → nay **1.707.830 B /
  `744207185bd9e69a1de02f709e7e8851`** (kiểm 21:43:20Z). Đổi md5 là hợp lệ
  (T01, trong đợt); §-1 GAP không đổi (P1-240 §6 xác nhận; P2-240 ghi nhận
  cùng).
- **Boot #191** (btime 1796502339 = 20:25:39Z, boot_id
  `360415f3-bbac-4cfc-bccf-27a701b07ad0`). Mọi pass đo + suite + smoke chạy
  trên #191. **REBOOT #191→#192 lúc 21:34:33Z** (btime 1796506473,
  boot_id `1dfd773f-9817-4575-93ec-6f84d5c759b1`); #191 sống **4.134 s**,
  lần thứ 11 liên tiếp. Reboot xảy ra SAU khi driver đo xong (21:24:56Z),
  GIỮA lúc analysis lần 1 — giết lần 1 giữa bước flush-pool (file
  flush-pool240-out.txt còn 0 B lúc chết). Analysis lần 2 chạy lại trên
  #192, xong 21:40:18Z, exit=0 — chỉ đọc lại JSON của #191 nên số không
  đổi (điểm N11b/median/flush kiểm lại khớp lần 1 từng số).
- **Bundle: `index-ybuJUXAO.js`, md5 `53f34cc505acf1661a8f1cb7fb64d15f`** —
  ĐỔI so với đợt 237 (`index-Be6dw1tm.js`). Dist rebuild 12:56:10Z
  05/12/2026, sau khi P4-237 đo xong; P4-240 xác nhận dist KHÔNG đổi trong
  đợt 240 (vite PASS, bundle không đổi). Cả 6 JSON probe ghi bundleBefore
  = bundleAfter = `index-ybuJUXAO.js`.
- Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`
  (60.176.543 B, tồn tại lúc mở đợt).
- Chờ push 204–237 = 440/2.296/2.218/2.189 + 1 file oversize 6,4 MB chưa
  quyết (agg-237).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

| # | Hạng mục | Kết quả |
|---|---|---|
| 1 | J live ph1 | 29/29 rebuild, 0 trượt + smoke 1/1 — ĐẠT (§2) |
| 2 | J15 | 0/848, biên 0,318 s KHÔNG ĐỔI (đợt thứ 5 liên tiếp) — ĐẠT (§3) |
| 3 | N11b | n 44→46, median 2,502→2,474 s (ĐỔI), ĐẠT 42/46 — ĐẠT (§4) |
| 4 | playFalse | 1 hit long ph2 @270,5333 — hit thứ 8 tại cùng mép — ĐỀ XUẤT NÂNG THÀNH NỢ SỬA (§7) |
| 5 | RMS=0 (A) | 0 mẫu mọi pass — SẠCH, chuỗi sạch 0→1 (§8) |
| 6 | PFR | 0/213 — ĐẠT (§11) |
| 7 | Sampler v2 | TẮT (early-rate 0,0%) — chuỗi BẬT 1 đợt (237) ĐỨT (§5) |
| 8 | Drift | 65 cụm / 528 overBar — CẢI THIỆN RÕ so với 237 (114/767) (§10) |
| 9 | Re-decode [270,300] | 5/5 nhanh hơn; lũy kế 80/110 (§9) |
| 10 | Flush ≥6 s | 0/34 ph1, 0/49 mọi pha (237: 18/39, 26/57) (§6) |
| 11 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (§13) |
| 12 | Reboot giữa đợt | #191→#192 21:34:33Z, sau driver — analysis lần 1 bị giết, chạy lại xong (§0, §13) |

**FULL PASS: KHÔNG** — P4 harness N2a vẫn trượt (lần 42) đã đủ loại;
T2/T8/T9 chưa nộp lúc P3 viết.

**Điều kiện:** (1) playFalse 1 hit — parent quyết có nâng thành nợ sửa
không (§7); (2) N11b median ĐỔI 2,502→2,474 s (§4); (3) (A)(4) pass a
chờ poll tải 6m18s > 5m — KHÔNG ĐẠT (§14); (4) reboot giữa đợt (sau
driver, không ảnh hưởng số đo); (5) P4-240 ghi flush-pool240-out.txt
RỖNG — ĐÃ LỖI THỜI lúc P3 viết (§12).

## §2. J live (rebuild ph1) — 29/29, 0 trượt

- **Suite: tsc 0 lỗi; 139/139 PASS, 0 bad, exit=0** (20:44:58–20:48:13Z,
  không mở DECODE).
- **Smoke 1/1, exit=0** (20:48:22–20:51:28Z): decode đầu 4.913 ms;
  rebuild max 5.574 ms; re-decode 4.613 ms (nhanh hơn −300 ms); flush đầu
  4.398 ms; loadPreClick 5,29.
- **Driver `run-all240.sh` (pid 50692, BOOT_NUM=191, 20:51:39–21:24:56Z):**
  5 pass đều OK ngay attempt 1, exit=0, không chạy lại.

| Pass | Rebuild ph1 | Decode đầu (ms) | Decode ph1 max (ms) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 9/9 | 2.507 | 4.785 (#8) | 10,215 s |
| a | 5/5 | 2.276 | 2.905 (#1) | 12,095 s |
| b | 5/5 | 2.395 | 2.872 (#5) | 12,128 s |
| c | 5/5 | 2.858 | 3.697 (#4) | 11,303 s |
| d | 5/5 | 2.214 | 2.941 (#5) | 12,059 s |

- **Tổng 29/29 rebuild ph1, 0 trượt; smoke 1/1.**
- Decode NHANH hơn hẳn 237: decode đầu 2,2–2,9 s (237: 3,6–4,6 s); max
  ph1 4.785 ms (237: 11.042 ms). Máy nhẹ tải hơn: loadPreClick a–d
  0,93–1,81 (long 5,29 — long không poll tải vì không phải điểm N11b).
- Chờ poll tải giữa các pass (xem §14 (4)): long OK 20:56:51 → a launch
  21:03:09 = 6m18s; a OK 21:07:05 → b 21:08:07 = 1m02s; b OK 21:12:01 →
  c 21:15:03 = 3m02s; c OK 21:18:59 → d 21:21:01 = 2m02s. Cả 5 pass att1.

## §3. J15 — 0/848, biên 0,318 s KHÔNG ĐỔI (đợt thứ 5 liên tiếp)

- Pool 145 file, **848 rebuild (819 + 29 mới đợt 240)**. Tất cả 29 rebuild
  mới PASS D12/H3/H2 — 0 miss mới.
- **J15: 0/848.** Biên tối thiểu **0,318 s KHÔNG ĐỔI** — đợt thứ 5 liên tiếp
  ở 0,318 s (236: 0,318; 237: 0,318; 240: 0,318).
- J15>15 s: **350 (+1 — long #9:** decode-trước 4,785 s → J15 15,355 s,
  decode-sau 2,763 s, chưa phân biệt), phân biệt thật **5 (KHÔNG ĐỔI)**.
- J12>12 s: **436 (+5)**, phân biệt thật **16 (KHÔNG ĐỔI)**.
- **D12 2/848** (0 mới — 2 miss cũ: 224-a #1 12,484 s; 226-c #7 17,497 s);
  **D15 1/848; D18 0/848**.
- Ứng viên r2p (848 rebuild): A 28, B 10, C 15, D 2, E 25, F 9, G 10,
  H 9, I 4, J 0, J15 0 — biên tối thiểu khi đủ: 0,318 s cho J/J15.
- Tỉ lệ vọt decode sau/trước: >2×: **53 cặp (+0 mới trong 240)**; >3×: 7;
  >4×: 2; >7,5×: 0; max **6,61×** (213-a #2, cũ: 1,013 s → 6,691 s).
- H2 0/848; H3 0/848.

## §4. N11b — n 44→46, median 2,502→2,474 s (ĐỔI), ĐẠT 42/46

- Nền 237 (CHUẨN): n=44, tổng 137,791, median 2,502, mean 3,132,
  ĐẠT 40/44.
- Đợt 240 (CHUẨN, 2 điểm mới hợp lệ): **n=46, tổng 142,400, median 2,474,
  mean 3,096, ĐẠT 42/46.**
- **Median: 2,502 → 2,474 s — ĐỔI** (giảm 0,028 s). Mean: 3,132 → 3,096 s
  (giảm 0,036 s).
- Điểm mới: **b 2,395 s** (loadPreClick 0,93 < 1,2 — HỢP LỆ, ĐẠT);
  **d 2,214 s** (1,17 < 1,2 — HỢP LỆ, ĐẠT). Loại: a 2,276 ms (1,81 ≥ 1,2);
  c 2,858 ms (1,75 ≥ 1,2); long 2,507 ms (5,29 — long không eligible theo
  thiết kế N11b).
- P4-240 đối chiếu: N11b CHUẨN khớp tuyệt đối (n=46, median 2,474, mean
  3,096, ĐẠT 42/46, sorted giống hệt). P4 THAM CHIẾU n=49/median
  2,473/45/49 — P3 không tính tham chiếu này (long-240 không eligible;
  final240.py chỉ tính tham chiếu khi long eligible); P3 ghi nhận số P4,
  không đối chiếu vì khác cách xây dựng.

## §5. Sampler v2 — TẮT

- Early-rate watcher (bản fix setsid/nohup, pid 50638, PPID 1):
  20:51:37–21:07:08Z, chỉ long + a (mẫu đầu ph1 của 2 pass đầu — theo
  thiết kế watcher).
- Early-rate: long 0/10, a 0/6 → **0/16 = 0,0% ≤ 15%** → watcher quyết
  KHÔNG chạy sampler v2 (21:07:08Z).
- Không cờ `SAMPLER240-ON`; không log concurrency; flush-pool
  correlations n=0 (sampler không chạy).
- **Chuỗi BẬT 1 đợt (237) ĐỨT tại 240.** P4-240 xác nhận sampler TẮT (khớp).

## §6. Flush / playClamped / playOk

- **Flush ≥6 s: ph1 0/34, mọi pha 0/49** (237: 18/39, 26/57). Flush max
  ph1 (ms): long 4,218, a 2,359, b 2,328, c 3,116, d 2,493. Smoke flush đầu
  4,398 ms.
- Flush pool (140 file): first (cold) ph1 n=122 med 2,428 mean 3,108 max
  12,685; rebuild ph1 n=764 med 3,370 mean 4,274 max 16,669; re-decode
  ph2 n=117 med 1,988 mean 2,661 max 11,486; all ph1 n=886 med 3,138 mean
  4,113 max 16,669.
- Tương quan: flush~load1mean r=+0,238 (n=1.283); flush~cpumean r=+0,381.
- **Demux >900 ms: 0 trong đợt 240; lũy kế pool 41 (không đổi).**
- **playClamped:** ph1 28 (long 7, a 1, b 6, c 7, d 7); ph2 30 (long 9,
  a 6, b 6, c 6, d 3); smoke ph1 2, ph2 4. (237: ph1 20, ph2 15.)
- **playOk:** ph1 1.438 (long 421, a 258, b 254, c 255, d 250); ph2 617
  (long 118, a 131, b 124, c 118, d 126); smoke 100/117. (237: ph1 1.294,
  ph2 559.)
- partialFail = 0 mọi pass/pha.
- P4-240 khớp: flush ≥6 s 0/34 ph1, 0/49 mọi pha; playClamped/playOk khớp
  (xem §12).

## §7. playFalse — 1 hit long ph2 @270,5333 (hit thứ 8 tại cùng mép)

- **1 hit duy nhất trong 6 file:** long ph2, idx 1652, t=234177,
  ctxT=159,1118, ph=270,53333333333336, rms=0,3007, rb=11.
- Bối cảnh: rebuild rb 10→11 tại ph2-idx 1646 (t=233987, ctxT=159,002,
  ph=270,5333, lastDecode 2.002 ms); hit xảy ra **190 ms sau đó**
  (idx 1652). Cùng mẫu hit: playFalse 0→1, holdBranchRestart 0→1,
  playOk 508→509 — tự khôi phục ngay (giống mọi hit trước). rms giữ
  0,30–0,35 xuyên hit.
- Tất cả pass/pha khác: 0 hit (a/b/c/d ph1+ph2, long ph1, smoke ph1+ph2).
- Chuỗi theo đợt: 231:1, 232:1, 233:1, 234:1, 235:1, 236:1, 237:0, 240:1
  (238/239 mất lượt). **Tổng: 8 hit, tất cả tại ph≈270,5/270,5333 — mép
  dưới cửa sổ [270,6, 300,16].** Hit này ở ph2.
- **Đề xuất:** theo (6) §7.2 P3-237 — "Nếu 238 lại hit ở cùng ph, cân nhắc
  nâng thành nợ sửa" — 240 đã hit lại đúng ph đó (sau 1 đợt sạch 237) →
  P3 **ĐỀ XUẤT parent NÂNG THÀNH NỢ SỬA** (đích: cơ chế hold-branch
  restart tại mép cửa sổ). Parent quyết.
- P4-240 khớp tuyệt đối (1 hit long ph2 @270,5333; hits tuple giống hệt).

## §8. RMS=0 (A) — 0 mẫu mọi pass — SẠCH

- **(A) 0 mẫu rms==0 trong mọi pass/pha (6/6 file).** (B) chuỗi ≥3 mẫu
  liên tiếp: 0 mọi pass.
- First-sound idx: long 123, a 158, b 112, c 162, d 160, smoke 204.
- **Chuỗi sạch (A): 0 → 1** (237 đứt với 2 mẫu). Nợ (1)-224 vẫn mở (cần
  chuỗi dài hơn).
- Sample interval (analyze): a median 13,4 ms, max 452,8, n>100ms 29;
  b 12,8/498,3/23; c 13,5/470,9/25; d 13,3/424,1/25; long 14,9/711,2/83;
  smoke 16,9/589,9/65.
- P4-240 khớp: RMS=0 SẠCH (0 mẫu).

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −196 ms, a −785 ms, b −488 ms, c −447 ms, d −71 ms.
- **Lũy kế: 75/105 (qua 237) + 5/5 = 80/110.**
- Smoke: re-decode 4.613 ms vs decode đầu 4.913 ms = −300 ms (không tính
  vào 5 pass chính).
- P4-240 khớp (5/5; lũy kế 80/110).

## §10. Drift S2 — cải thiện rõ so với 237 (cluster 65, over-bar 528)

- **Cluster: 65 (long 20, a 10, b 8, c 9, d 18)** — giảm 49 so với 114
  đợt 237.
- **Over-bar mẫu S2: 528 (long 185, a 65, b 115, c 56, d 107)** — giảm 239
  so với 767 đợt 237.
- THO med/p90/max: long 0,085/0,333/0,926; a 0,126/0,322/0,652;
  b 0,122/0,322/0,893; c 0,111/0,267/0,604; d 0,119/0,322/0,670;
  smoke 0,122/0,415/0,619.
- Analyze FROZEN over-bar: long 180, a 65, b 112, c 56, d 104 (tổng 517);
  MOVING over-bar: long 6, a 0, b 3, c 0, d 3 (tổng 12). FROZEN+MOVING =
  529, S2 = 528 — chênh 1 mẫu do lọc lag (cùng hướng như 237: S2 thấp hơn
  thô 11 mẫu).
- S2 kept: long 6.116 (stale 9, lag 15), a 4.471 (11, 13), b 4.805 (5, 7),
  c 4.335 (6, 11), d 4.439 (5, 7); nInPass long 6.131, a 4.484, b 4.812,
  c 4.346, d 4.446.
- holdMax: long 2,400 s, a 1,980, b 2,011, c 1,640, d 1,779, smoke 2,879.
- P4-240 §7: d max|drift| 0,670 KHỚP S2 đợt này; chỉ long MOVING chênh
  1 mẫu lagging-peak (P3 ghi nhận — xem §12).
- Nhận xét: cải thiện đồng bộ với máy nhẹ tải (decode nhanh 2–4×, flush
  ≥6 s 0/34, sample interval median ~13 ms). Chưa kết luận nguyên nhân
  nhân quả — ghi nhận để theo dõi.

## §11. PFR — 0/213

- **0 record pfr trong cả 6 JSON** (40.078 record theo recCount: smoke
  3.211, long 8.437, a 6.916, b 7.473, c 6.795, d 7.246). analyze đếm
  40.083 bản ghi (chênh 1/file do record cuối ghi sau snapshot recCount —
  không ảnh hưởng PFR=0).
- **Lũy kế: 207 (qua 237) + 6 lần load đợt 240 = 213.**
- P4-240 khớp (quy ước +6/đợt).

## §12. Đối chiếu P4-240 — khớp (trừ 2 điểm đã ghi)

P4-240 nộp LIMITS 21:41Z (trước khi P3 viết). Đối chiếu theo LIMITS
P4-240 + số P3:

- **Khớp tuyệt đối:** N11b CHUẨN (n=46, median 2,474, mean 3,096,
  ĐẠT 42/46, sorted giống hệt); J live 29/29; J15 0/848 (pool 848,
  D 2/848, J15>15s 350/5, J12 436/16); playFalse 1 hit (long ph2
  @270,5333, hits tuple giống hệt); RMS=0 SẠCH; drift (clusters
  20/10/8/9/18, overBar 185/65/115/56/107, nInPass khớp); flush ≥6 s 0/34
  ph1, 0/49 mọi pha; re-decode 5/5 + lũy kế 80/110; PFR 0/213; holdMax
  khớp; bundle ybuJUXAO (md5 53f34cc505acf1661a8f1cb7fb64d15f) khớp.
- **Điểm khác (1):** d max|drift| — P3 thô 0,670 = P4 S2 0,670 đợt này
  (KHỚP — khác 237); chỉ long MOVING chênh 1 mẫu lagging-peak (P4 §7) —
  P3 ghi nhận, không ảnh hưởng verdict.
- **Điểm khác (2) — QUAN TRỌNG, đã lỗi thời:** P4-240 ghi "P3
  flush-pool240-out.txt RỖNG (0 B)". Đúng lúc P4 đọc (~21:39Z) — analysis
  lần 1 của P3 bị reboot giết giữa bước flush-pool (21:34:30–21:34:33Z),
  file còn 0 B. P3 chạy lại lần 2, flush-pool xong 21:40:14Z, file nay
  ĐẦY ĐỦ (pool 140 file, xem §6). **T10/parent KIỂM LẠI bằng file hiện
  tại, không dùng ghi nhận của P4.** (P4-240 cũng ghi nhận reboot
  #191→#192 21:34:33Z sau khi đo xong — khớp.)
- P4 THAM CHIẾU N11b n=49/median 2,473/45/49: P3 không tính tham chiếu này
  (xem §4).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE

- **Cửa marker DECODE của P3:** smoke 20:48:22–20:51:28Z; driver
  20:51:39–21:24:56Z (marker đặt 1 lần lúc driver khởi động, gỡ khi toàn
  bộ driver xong + trap; driver đặt/gỡ marker đúng luật). T4 poller quan
  sát 1 cửa DECODE 20:48:57–21:25:08Z (~2.171 s — gộp smoke+driver do khe
  11 s giữa hai cửa nhỏ hơn chu kỳ poll).
- **Lần kiểm gate của P3:** suite 20:44:58–20:48:13Z (không mở DECODE;
  kiểm marker 20:42:15Z + 20:47:13Z đều CLEAR, không marker nào hiện);
  smoke CLEAR 20:48:22Z (chuỗi `&&`); watcher+driver CLEAR 20:51:3xZ
  (chuỗi `&&`); analysis lần 1 CLEAR 21:32:21Z (chuỗi `&&`); analysis
  lần 2 CLEAR 21:38:10Z (chuỗi `&&`); ghi LIMITS này CLEAR (kiểm lúc
  21:47:43Z).
- **Cửa W1 (T4-240 — 1 cửa duy nhất trong đợt): W1a 21:25:08–21:28:41Z**
  (attempt1, rc=0). P3 KHÔNG ghi file nào trong W1a (driver xong 21:24:56Z;
  lần ghi tiếp theo của P3 là analysis lần 1 lúc 21:32:21Z).
- **Quét cửa DECODE** (`find -newermt`, chạy lại 21:49:38Z với biên tường
  minh; đồng hồ các luồng lệch ~±33 s):
  - Cửa smoke 20:48:22–20:51:28Z: **11 file ngoài round240-p3 — TẤT CẢ
    của luồng khác, KHÔNG file nào của P3:** P2
    `volkey240-preview-ATTEMPT1-VOID.json` (F-240-P2-1, P2 TỰ BÁO VOID —
    attempt1 chạy 20:47:56–20:49:47Z, cờ DECODE mở 27 s sau khi chạy bắt
    đầu); T2 8 script (`blind240-content.py`, `blind240-gen.py`,
    `blind240-merged.py`, `blind240-sessions.py`, `eperm-probe240.py`,
    `evidence-check240.py`, `gate-write-240.py`, `witness240.py`); P1 2
    file scratch (`scratch/specs240.mjs`, `scratch/render240-flat.mjs`).
  - Cửa driver 20:51:39–21:24:56Z: **0 file ngoài round240-p3.**
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 240.** (Khác
  237: 2 vi phạm W1 tự báo — fix 240 có tác dụng: khởi động analysis
  trong chuỗi `&&` sau gate CLEAR + kiểm W1 sau mỗi bước analysis; log
  analysis lần 2 không có dòng "W1 MO GIUA BUOC".)
- Ghi chú reboot: analysis lần 1 bị reboot giết giữa flush-pool — KHÔNG
  phải vi phạm gate (không W1 nào mở lúc đó; file flush-pool 0 B lúc
  chết). Chạy lại lần 2 xong 21:40:18Z.

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 3; ĐỒNG HỒ KHÔNG ĐẠT → ĐIỀU KIỆN CẦN, CHƯA ĐỦ

- (A) là lệ đứng: **KHÔNG mở DECODE trong 10 phút đầu đợt** (khe
  20:35:51–20:45:51Z). Marker DECODE đầu tiên của P3: **20:48:22Z
  (12m31s sau khi đợt mở)**. Suite chạy 20:44:58–20:48:13Z KHÔNG mở
  DECODE (tsc + node test, không probe, không marker).
- Tiêu chí:
  - (1) 0 lần chạy nặng P2 chồng lấn DECODE — **ĐẠT** (P2-240 §4.3: 5 lần
    nặng chính 0 chồng lấn; 4 lần pan 20:42:16–20:45:54Z đều trước khi P3
    mở DECODE 20:48:22Z. Ngoại lệ duy nhất: volkey attempt1
    20:47:56–20:49:47Z chồng cửa DECODE smoke — KHÔNG phải 1 trong 5 lần
    nặng chính; P2 tự báo VOID F-240-P2-1).
  - (2) 0 phút P2 chờ DECODE — **ĐẠT** (P2-240).
  - (3) cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (đồng hồ media
    0,57–1,00× toàn đợt; chỉ a/b ĐẠT ≥0,90× mọi case, c/d KHÔNG — 2/4
    pass; CẢI THIỆN so với 237: 0,47–0,88×, 0/4) → F-227-P2-2 GIỮ MỞ.
  - (4) tiêu chí phía P3: 0 pass P3 chờ >5 phút vì tải luồng khác —
    **KHÔNG ĐẠT** (pass a chờ poll tải 6m18s (20:56:51→21:03:09); b 1m02s,
    c 3m02s, d 2m02s — đều < 5m; thời gian chờ là poll tải máy
    (load1<1,2 giữ 3×15s), không phải tranh DECODE — parent phán (4) có
    tính là đứt không, như (k)-237).
- **Kết luận: (A) thành công về mặt CƠ CHẾ lần 3** (P2 đo nặng sạch, không
  tranh DECODE; P3 đo sạch, 0 vi phạm), **nhưng KHÔNG đủ để đóng
  F-227-P2-2** (đồng hồ P2 chậm do nguyên nhân khác, không phải DECODE; P3
  chờ poll tải vượt 5 phút ở 1 pass). P3 đề xuất **GIỮ (A) làm lệ đứng** —
  parent quyết.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **P1-240:** nested clips phase 1 — render = timeline phẳng ĐẠT (MP4
  byte-identical, audio MD5 giống hệt); ducking remap ĐẠT (17/17 unit +
  MP4 thật); parity preview↔render 1 lá ĐẠT (0,0175 dB), nhiều lá KHÔNG
  ĐẠT (4,72 dB — 2 bug render có sẵn, đã chứng minh bằng repro tối thiểu
  + control phẳng). KHÔNG số E mới (theo §0 P1-240; P3 chưa đọc hết file
  P1).
- **P2-240:** tone 0/56 ĐẠT (max 0,048686 dB, chuỗi 0/56 1→2); vid 0/28
  ĐẠT (max 0,047530 dB); volkey case A ĐẠT (max 0,225 dB ≤0,30); case B
  khớp P1 (max 0,075 dB); đồng hồ 0,57–1,00× (F-227-P2-2 GIỮ MỞ);
  F-240-P2-1 volkey attempt1 VOID (chồng DECODE, tự báo); reboot 21:34:33Z
  làm mất bằng chứng /tmp (kfvol-xcheck lần 1 chạy lại lần 2).
- **P4-240:** harness 55/56 ×3 (N2a lần 42); tsc 0 lỗi (sau bổ sung
  attempt21 — F-240-P4-1: tsc-fromroot EXHAUSTED 20 attempt trong batch
  chính); vite PASS (bundle ybuJUXAO không đổi); parity 40/40; wide
  20/20 trên fallback round206 (F-240-P4-8).
- **T01-240:** survey boot #191 12/12 khớp; reboot #190→#191 20:25:39Z
  (lần thứ 10); #190 sống 10.257 s; GAP §166+§167 append 20:44:55Z.
- **T4-240:** yên #105 1/1 ĐẠT (att1); P3' 66→67; sổ 192/195 CHƯA THĂNG
  CẤP; W1a 21:25:08–21:28:41Z; DECODE 0 vi phạm; reboot sau khi đo xong.
- **T5-240:** Replay #187 = REPLAY KHÔNG CHẠY (0/172, không repair) — đề
  xuất, parent quyết CHÍNH THỨC hay KHÔNG ĐỦ DỮ KIỆN; pin #188 53/53
  MATCH; pin #189 48/60 MATCH + 12 chênh giải thích được; fold
  byte-identical; E-247 VẪN MỞ.
- **T56-240:** watcher-240 chạy (pid 46977, START 20:47:14Z,
  MONITOR-ONLY); POSTBOOT #188/#189/#190 UNDETERMINED; quan sát #191
  check-only exit 0 (KHÔNG phải POSTBOOT chính thức); prune 109; STALE
  15; điều tra watcher-236 ĐÃ ĐÓNG; phát hiện lỗi ngày hạn cứng trong
  brief (F-240-T56-8).
- **T7-240:** CA #69/#70/#71 đều KHÔNG TÍNH (NHẠY; cf-cuối 17/8/14 s);
  họ CA GIỮ 53; OUTAGE #19 MỚI (gap 6.601,551 s, cửa sổ 238/239);
  (m) thô #189 43,046/43,108/43,171 ms (MỚI); #190 RỖNG; #191 SƠ BỘ
  RỖNG; #188 RỖNG FINAL; DR VẪN TẮT.
- **T2/T8/T9-240: CHƯA nộp LIMITS lúc P3 viết (21:5xZ).**
- **FULL PASS đợt 240: KHÔNG** (P4 harness N2a CHƯA ĐẠT đã đủ loại; chờ
  T2/T8/T9 — T4 đã nộp: yên ĐẠT).

## §16. Evidence + giao phẩm

- **Giao phẩm:** `docs/PHASE9_ROUND240_P3_LIMITS.md` + `.done` (0 B) +
  `repo-1-push/paths-loop/phase9-round240-p3.txt` (3 entry: LIMITS +
  .done + `benchmarks/reverse240/audio-probe-240.mjs`).
- **JSON đo (6 file, hidden_files/round240-p3/):** smoke 3.787.285 B /
  3.211 record; long 9.974.370 B / 8.437 record; a 8.143.597 B /
  6.916 record; b 8.802.037 B / 7.473 record; c 8.008.672 B / 6.795 record;
  d 8.532.410 B / 7.246 record. Tất cả ghi bundle `index-ybuJUXAO.js`,
  abortedW1=false, wroteDuringW1=false, boot.num=191, btime=1796502339.
- **Scratch:** scripts `*240.py`/`*.sh`/`*.mjs` + `driver-240.log` +
  `probe-240-longA-normal-*.log` + `early-rate240.log` + `analysis240.log`
  + `*-out.txt` (jlive/pf/extract/analyze/drule/r2p/final/flush-pool) +
  5 dive cluster JSON + `suite240-run.log` + `suite240/` (17 log).
- **Probe:** `repo-1/benchmarks/reverse240/audio-probe-240.mjs`. Video:
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`. Profile:
  `~/workspace/tmp-round240-p3-profiles/`.
- **Nguồn đối chiếu:** `docs/PHASE9_ROUND237_LIMITS.md` (98.487 B /
  53e243bd, kiểm 20:41Z + kiểm lại 21:43:20Z),
  `docs/PHASE9_ROUND237_P3_LIMITS.md`,
  `docs/PHASE9_ROUND240_P1/P2/P4/T01/T4/T5/T56/T7_LIMITS.md`,
  `hidden_files/round240-t4/decode-windows-240.txt` + `chain-t4.log`.
- **Đồng hồ:** đồng hồ các luồng lệch ~±33 s (ghi chú đứng) — mọi so sánh
  mtime giữa luồng mang sai số này; riêng btime/boot_id không phụ thuộc
  đồng hồ tường.
- **Reboot:** #191→#192 21:34:33Z (btime 1796506473, boot_id
  1dfd773f-9817-4575-93ec-6f84d5c759b1); #191 sống 4.134 s; lần thứ 11
  liên tiếp.
