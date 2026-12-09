# PHASE9 ROUND 241 — P3 LIMITS (J live / J15 / N11b / drift / playFalse / RMS=0 (A) / PFR / re-decode)

Đợt 241 = đợt thứ 49 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Cron run `a3171908-59a8-447c-8aa1-81055e603595`, mở 06:35
+07 06/12/2026 = 23:35:51Z 05/12/2026. Hạn cờ ~02:00Z 06/12/2026, hạn
cứng 02:35:51Z 06/12/2026 (epoch 1796523351). Cờ nộp ~01:20Z
06/12/2026. KHÔNG PUSH.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-240: BẢN PARENT 85.735 B / `f22e49f2`, 17 bullet (a)–(q)**
  — parent đóng lượt main-chat 06:37 +07 06/12/2026; **§14.2-240 TRỐNG khi
  T10 đóng và khi parent đọc — ĐỢT SẠCH #24, KHÔNG phải điền sẵn; tổng
  điền sẵn GIỮ 38; (q) parent-240 = 15.** P3 đọc TRỰC TIẾP toàn văn
  §14.2-240 lúc viết LIMITS này (01:20Z): verdict CHẤP NHẬN CÓ ĐIỀU
  KIỆN, FULL PASS KHÔNG; số đếm ADOPTED đợt 240 = 13/32/31/28 (parent
  KHÔNG nhận số PLAIN 32/29 của T10 — entry hỏng của T2); chờ push
  204–240 = **453/2.328/2.248/2.217**.
- **Quyết parent dùng trong LIMITS này:** (l) **playFalse NÂNG THÀNH NỢ
  SỬA** (parent CHẤP NHẬN đề xuất P3/P4-240 — giao P3/P4-241; xem §7);
  (k) **(A)(4): poll tải máy KHÔNG phải tranh DECODE — KHÔNG tính là
  đứt cơ chế (A), nhưng tiêu chí (4) như đã viết thì KHÔNG ĐẠT** (phán
  như (k)-237); **F-227-P2-2 GIỮ MỞ; (A) GIỮ làm lệ đứng** (CHƯA áp
  dụng (B)); (q) parent-240 = 15 (T10-240 = 14).
- **Aggregate-237: 98.487 B / `53e243bd`** (parent, đợt sạch #23) —
  KHÔNG ĐỔI (kiểm lúc mở đợt + kiểm lại trước khi viết LIMITS này).
  GAP: `74420718` (1.707.830 B, tới §167) lúc mở đợt — KHÔNG ĐỔI
  trong lúc P3 đo. **T01-241 append §168 lúc 00:49:45Z** (sau khi
  parent viết §14.2-240; gate CLEAR) → nay **1.722.760 B /
  `09cc6649bb0bcc3f61651c0e49d5aa55`** (kiểm lúc P3 viết). §168 theo
  đúng §14.2-240 bản parent (agg-240 85.735 B / `f22e49f2`, swap
  00:36:56Z) — KHÔNG cần đính chính GAP.
- **Boot #193** (btime 1796513794 = 23:36:34Z 05/12, boot_id
  `08813499-8b50-4d93-9c66-53719ca7cbf2`). Reboot #192→#193 lúc
  23:36:34Z, KHÔNG lên kế hoạch, **lần thứ 12 liên tiếp**; #192 sống
  7.321 s. Reboot xảy ra 43 s SAU khi đợt mở — đợt 241 chạy trên #193
  gần như từ đầu (T01-241 survey 12/12 khớp). **KHÔNG reboot giữa
  đợt** (boot vẫn #193 lúc P3 viết, up ~6.206 s).
- **Bundle TRONG LÚC P3 ĐO: `index-ybuJUXAO.js`, md5
  `53f34cc505acf1661a8f1cb7fb64d15f`** — KHÔNG ĐỔI so với đợt 240.
  Cả 6 JSON probe ghi bundleBefore = bundleAfter =
  `index-ybuJUXAO.js`, abortedW1=false, wroteDuringW1=false,
  boot.num=193, btime=1796513794. **Dist ĐỔI SAU KHI P3 ĐO XONG:**
  vite build của luồng khác (P2 §5 — P1 nested phase 2 đổi code
  giữa đợt) tạo bundle mới **`index-D7z4UeLj.js`** (md5
  `91886556ef2a3fff6b1ff64b29e568ad`, mtime 00:53Z 06/12) — số đo P3
  đo trên ybuJUXAO nên KHÔNG bị ảnh hưởng; P4-241 chạy harness sau
  00:53Z đo trên bundle MỚI — T10 ghi nhận khi đối chiếu P3/P4.
- Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`
  (60.176.543 B, tồn tại lúc mở đợt).
- Chờ push 204–240 = 453/2.328/2.248/2.217 + 1 file oversize 6,4 MB
  chưa quyết (theo (q)-240).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

| # | Hạng mục | Kết quả |
|---|---|---|
| 1 | J live ph1 | 28/28 rebuild, 0 trượt + smoke 1 pass (2/2 rebuild) — ĐẠT (§2) |
| 2 | J15 | 0/876, biên 0,318 s KHÔNG ĐỔI (đợt thứ 6 liên tiếp) — ĐẠT (§3) |
| 3 | N11b | n 46→47, median 2,474→2,473 s (ĐỔI 0,001 s), ĐẠT 43/47 — ĐẠT (§4) |
| 4 | playFalse | **3 hit, tất cả ph1 @270,5333** (c, d, smoke) — NỢ SỬA ĐÃ ĐƯỢC PARENT NÂNG Ở (l)-240; ĐIỀU TRA SÂU + ĐỀ XUẤT SỬA (§7) |
| 5 | RMS=0 (A) | **1 mẫu** (b ph1 idx 720, sau khoảng trống lấy mẫu 2.893 ms) — chuỗi sạch 1 → 0 (§8) |
| 6 | PFR | 0/219 — ĐẠT (§11) |
| 7 | Sampler v2 | TẮT (early-rate 0/15 = 0,0%) — chuỗi BẬT GIỮ 0 (§5) |
| 8 | Drift | 71 cụm / 413 overBar — cụm TĂNG 6, overBar GIẢM 115 so với 240 (§10) |
| 9 | Re-decode [270,300] | 5/5 nhanh hơn; lũy kế 85/115 (§9) |
| 10 | Flush ≥6 s | 0/33 ph1, 0/49 mọi pha (như 240) (§6) |
| 11 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (§13) |
| 12 | (A)(4) | 4 lần chờ poll tải đều < 5m (max 4m02s) — ĐẠT đợt này (§14) |
| 13 | Reboot giữa đợt | KHÔNG — boot #193 suốt đợt (§0) |

**FULL PASS: KHÔNG** — playFalse 3 hit + RMS=0 (A) 1 mẫu đã đủ loại;
P4-241 chưa nộp lúc P3 viết (N2a lần 43 chưa biết); T2/T8/T9/P1/P2
chưa nộp lúc P3 viết.

**Điều kiện:** (1) playFalse 3 hit — nợ sửa parent đã nâng (l)-240,
P3/P4-241 điều tra + đề xuất sửa (§7); (2) N11b median ĐỔI
2,474→2,473 s (§4); (3) RMS=0 (A) 1 mẫu, chuỗi sạch đứt (§8);
(4) đính chính số đếm playFalse của P3-240 (§7.4); (5) P4-241 chưa
nộp — T10 đối chiếu chéo khi P4 nộp (§12).

## §2. J live (rebuild ph1) — 28/28, 0 trượt

- **Suite: tsc 0 lỗi; 139/139 PASS, 0 bad, exit=0** (23:44:51–23:47:38Z,
  chạy TRƯỚC khi code nested phase 2 của P1 gây 4 lỗi tsc giữa đợt;
  P1 đã sửa, tsc 0 lỗi lại lúc 01:17Z — xem §15).
  không mở DECODE).
- **Smoke 1/1, exit=0** (23:47:42–23:50:43Z): decode đầu 3.004 ms;
  rebuild max ph1 3.149 ms; re-decode 2.973 ms (nhanh hơn −31 ms);
  flush đầu 2.538 ms; loadPreClick 1,37.
- **Driver `run-all241.sh` (pid 8743, BOOT_NUM=193, 23:50:48–00:26:51Z):**
  5 pass đều OK ngay attempt 1, exit=0, không chạy lại. Marker
  DECODE đặt 1 lần lúc driver khởi động, gỡ khi toàn bộ driver xong
  + trap (đúng luật FIX 240).

| Pass | Rebuild ph1 | Decode đầu (ms) | Decode ph1 max (ms) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 8/8 | 2.158 | 5.306 (#1) | 9,694 s |
| a | 5/5 | 2.647 | 2.793 (#4) | 12,207 s |
| b | 5/5 | 2.531 | 3.605 (#1) | 11,395 s |
| c | 5/5 | 2.050 | 2.604 (#2) | 12,396 s |
| d | 5/5 | 2.338 | 3.243 (#4) | 11,757 s |

- **Tổng 28/28 rebuild ph1, 0 trượt; smoke 1 pass, exit=0 (2/2
  rebuild ph1: 3.149 ms + 1.435 ms).** (240: 29/29 — long
  đợt này 8 rebuild thay vì 9; không phải trượt, chỉ ít hơn 1 lần
  rebuild trong cửa sổ 150 s.)
- Decode đầu 2,0–2,6 s (240: 2,2–2,9 s — tương đương); max ph1
  5.306 ms (long #1). Máy nặng tải hơn 240: loadPreClick a/b/c
  2,83/2,00/3,16 (xem §4 — cả ba LOẠI khỏi N11b).
- Chờ poll tải giữa các pass (xem §14 (4)): long OK 23:55:56 → a
  launch 23:59:58 = 4m02s; a OK 00:04:54 → b 00:07:26 = 2m32s;
  b OK 00:11:54 → c 00:14:56 = 3m02s; c OK 00:20:23 → d 00:22:25 =
  2m02s. Cả 5 pass att1.

## §3. J15 — 0/876, biên 0,318 s KHÔNG ĐỔI (đợt thứ 6 liên tiếp)

- Pool 150 file, **876 rebuild (848 + 28 mới đợt 241)**. Tất cả 28
  rebuild mới PASS D12/H3/H2 — 0 miss mới.
- **J15: 0/876.** Biên tối thiểu **0,318 s KHÔNG ĐỔI** — đợt thứ 6 liên
  tiếp ở 0,318 s (234, 235, 236, 237, 240, 241 — 238/239 mất lượt).
- J15>15 s: **351 (+1 — long #2:** decode-trước 5,306 s → J15 16,918 s,
  decode-sau 1,640 s, chưa phân biệt), phân biệt thật **5 (KHÔNG ĐỔI)**.
- J12>12 s: **437 (+1)**, phân biệt thật **16 (KHÔNG ĐỔI)**.
- **D12 2/876** (0 mới — 2 miss cũ: 224-a #1 12,484 s; 226-c #7 17,497 s);
  **D15 1/876; D18 0/876**.
- Ứng viên r2p (876 rebuild): A 28, B 10, C 15, D 2, E 25, F 9, G 10,
  H 9, I 4, J 0, J15 0 — biên tối thiểu khi đủ: 0,318 s cho J/J15
  (KHÔNG ĐỔI so với 848 rebuild — 0 miss mới dưới mọi ứng viên).
- Tỉ lệ vọt decode sau/trước: >2×: **56 cặp (+3 mới trong 241:** a #4
  2,24×, long #1 2,46×, long #5 2,19×); >3×: 7 (KHÔNG ĐỔI); >4×: 2
  (KHÔNG ĐỔI); >7,5×: 0; max **6,61×** (213-a #2, cũ).
- H2 0/876; H3 0/876.

## §4. N11b — n 46→47, median 2,474→2,473 s (ĐỔI 0,001 s), ĐẠT 43/47

- Nền 240 (CHUẨN, theo (b)-240 + P3-240 §4): n=46, tổng 142,400,
  median 2,474, mean 3,096, ĐẠT 42/46.
- Đợt 241 (CHUẨN, 1 điểm mới hợp lệ): **n=47, tổng 144,738, median
  2,473, mean 3,080, ĐẠT 43/47.**
- **Median: 2,474 → 2,473 s — ĐỔI** (giảm 0,001 s — đổi nhỏ nhất có
  thể ghi; do điểm mới 2,338 s chèn vào giữa phân phối). Mean: 3,096
  → 3,080 s (giảm 0,016 s).
- Điểm mới: **d 2,338 s** (loadPreClick 0,29 < 1,2 — HỢP LỆ, ĐẠT).
  Loại: a 2,647 s (2,83 ≥ 1,2); b 2,531 s (2,00 ≥ 1,2); c 2,050 s
  (3,16 ≥ 1,2); long 2,158 s (1,66 — long không eligible theo thiết
  kế N11b).
- **Ghi nhận:** 3/4 pass thường bị loại vì tải máy cao lúc click
  (loadPreClick 2,00–3,16) — đợt này các luồng khác đo nặng song song
  (P2 pan/volkey, P4 harness, T8); chỉ d bắt được máy rảnh
  (loadPreClick 0,29). N11b đợt này gần như không có thông tin mới
  (n +1) — không kết luận xu hướng từ 1 điểm.
- P4-241 đối chiếu: ĐÃ NỘP — KHỚP TỪNG SỐ (§12.1).

## §5. Sampler v2 — TẮT

- Early-rate watcher (setsid/nohup, 23:50:48–00:05:04Z): long 0/9,
  a 0/6 → **0/15 = 0,0% ≤ 15%** → watcher quyết KHÔNG chạy sampler v2
  (00:05:04Z).
- Không cờ `SAMPLER241-ON`; không log concurrency; flush-pool
  correlations n=0 (sampler không chạy).
- **Chuỗi BẬT GIỮ 0** (lần BẬT gần nhất: 237; 240 + 241 đều TẮT).

## §6. Flush / playClamped / playOk

- **Flush ≥6 s: ph1 0/33, mọi pha 0/49** (240: 0/34, 0/49 — như nhau;
  ít hơn 1 decodeEnd ph1 vì long đợt này 8 rebuild thay vì 9).
  Flush max ph1 (ms): long 4.637, a 2.393, b 3.100, c 2.296, d 2.890.
  Smoke flush đầu 2.538 ms, max ph1 2.720 ms.
- Flush pool (145 file — đã sửa lỗi range, xem §12.3): first (cold)
  ph1 n=127 med 2.402 mean 3.059 max 12.685; rebuild ph1 n=792 med
  3.162 mean 4.191 max 16.669; re-decode ph2 n=122 med 1.912 mean
  2.611 max 11.486; all ph1 n=919 med 3.028 mean 4.035 max 16.669.
- Tương quan: flush~load1mean r=+0,227 (n=1.332); flush~cpumean
  r=+0,380.
- **Demux >900 ms: 0 trong đợt 241; lũy kế pool 41 (không đổi).**
- **playClamped:** ph1 32 (long 9, a 8, b 3, c 6, d 6); ph2 26 (long 5,
  a 6, b 2, c 6, d 7); smoke ph1 4, ph2 4. (240: ph1 28, ph2 30.)
- **playOk:** ph1 1.416 (long 417, a 262, b 242, c 254, d 241); ph2 614
  (long 124, a 126, b 122, c 122, d 120); smoke 102/120. (240: ph1
  1.438, ph2 617.)
- partialFail = 0 mọi pass/pha.
- P4-241 đối chiếu: ĐÃ NỘP — KHỚP TỪNG SỐ (§12.1).

## §7. playFalse — 3 hit, tất cả ph1 @270,5333 (c, d, smoke) + ĐIỀU TRA SÂU + ĐỀ XUẤT SỬA

### 7.1. Đợt 241 — 3 hit

- **c ph1 idx 1629**, t=52.022, ctxT=37,0126, ph=270,53333333333336,
  rms=0,3411. **d ph1 idx 1663**, t=51.589, ctxT=36,4118,
  ph=270,53333333333336, rms=0,3543. **smoke ph1 idx 1672**,
  t=53.448, ctxT=35,4714, ph=270,53333333333336, rms=0,2791.
- **Chữ ký đồng nhất cả 3 hit** (kiểm trực tiếp từng record JSON
  quanh hit): trong CÙNG MỘT mẫu, playFalse 0→1 + holdBranchRestart
  0→1 + playOk +1 + playClamped +1, holdLoopRestart KHÔNG ĐỔI
  (c: po 94→95, pc 5→6, hlr 21; d: po 87→88, pc 5→6, hlr 17; smoke:
  po 88→89, pc 3→4, hlr 17). ph đóng băng ở 270,5333 nhiều mẫu liền
  trước/sau hit; rms giữ 0,28–0,35 xuyên hit (đang có tiếng).
- d: rebuild rb 1→2 xảy ra ĐÚNG TẠI mẫu hit (idx 1663); c/smoke: rb
  đã 2 từ trước hit ~740 mẫu (rebuild 1→2 lúc ctxT ~22,3–22,7 s,
  hit lúc ctxT ~35,5–37,0 s).
- Tất cả pass/pha khác: 0 hit (a/b/long ph1+ph2, c/d ph2, smoke ph2).
  Đây là đợt nhiều hit nhất kể từ 233 (3 hit).

### 7.2. Tổng kết 10 đợt — 13 hit, tất cả tại cùng một mép

| Đợt | ph1 | ph2 | Tổng | Ghi chú |
|---|---|---|---|---|
| 231 | 1 (d) | 1 (c) | 2 | @270,5 |
| 232 | 1 (long) | 1 (smoke) | 2 | @270,5333 |
| 233 | 1 (b) | 2 (a, smoke) | 3 | @270,5 / @270,5333 |
| 234 | 0 | 0 | 0 | Đợt sạch |
| 235 | 1 (c) | 0 | 1 | @270,5333 |
| 236 | 1 (long) | 0 | 1 | @270,5333 |
| 237 | 0 | 0 | 0 | Đợt sạch |
| 240 | 0 | 1 (long) | 1 | @270,5333 |
| 241 | 3 (c, d, smoke) | 0 | 3 | @270,5333 |
| **Tổng** | **8** | **5** | **13** | Tất cả @270,5 / 270,5333 |

- 13 hit / 9 đợt có đo (231–237, 240, 241); 2 đợt sạch (234, 237);
  tần suất ~1,4 hit/đợt; 100% hit tại ph 270,5 hoặc 270,5333 — mép
  dưới cửa sổ [270,6, 300,16] trừ đúng 1 quantum 1/30 s.
- playFalse KHÔNG nằm trong định nghĩa J live (decode > preload)
  nên J live vẫn 0 trượt — nhưng 3 hit/đợt là tín hiệu xấu nhất kể
  từ 233.

### 7.3. Điều tra sâu — NGUYÊN NHÂN XÁC ĐỊNH TỚI DÒNG CODE (bổ sung (l)-236/(l)-237)

P3-237 đã xác định: cửa sổ thật đầu tiên là [270,6, 300,16]
(`reverseAudioWiring.ts:1068` — audio thật hết ở 300,16 s, stts
khai 300,64 s); hit khi playhead ngược chạm mép dưới 270,6.
Đợt 241 xác định thêm **ĐÚNG DÒNG CODE gây ra lần false**:

1. Có **3 nơi** `playFalse++` trong `apps/web/src/lib/
   reverseAudioWiring.ts`: (i) C3-LOOP restart trong hold
   (~dòng 612); (ii) hold-branch restart (~dòng 706); (iii)
   tickEntry đường không-hold (~dòng 999).
2. Chỉ (ii) và (iii) có **clamp về mép cửa sổ trước khi gọi
   `playSegment`** (khi `windowJustRebuiltAtCtxSec` còn tươi ≤3 s
   và offset ngoài cửa sổ ≤1 s → `clampSampleOffsetToWindow` +
   `playClamped++`, các dòng 662–680 và 936–967). **(i) C3-LOOP
   KHÔNG clamp** — nó phát LẠI cùng đoạn (`slot.segStartSample`
   giữ nguyên, dòng ~592–600) mà không kiểm tra cửa sổ.
3. **Bằng chứng (i) là nơi gây hit:** cả 3 hit đợt 241 (và 2 hit
   đã kiểm lại 235-c, 236-long) đều có playClamped +1 TRONG CÙNG
   MẪU với playFalse +1 — nghĩa là trong cùng một tick, lần thử
   (i) thất bại (false, không clamp) rồi nhánh hold-branch (ii)
   clamp (pc+1) và phát thành công ngay (po+1, hbr+1).
   `holdLoopRestart` KHÔNG tăng tại mẫu hit — lần lặp (i) thất
   bại nên không được đếm là loop-restart thành công.
4. **Vì sao đoạn cũ ngoài cửa sổ:** playhead ngược đóng băng tại
   270,5333 — tức 0,0667 s (= 2 khung hình 30 fps) DƯỚI mép dưới
   270,6 của cửa sổ đã decode. Đoạn đang lặp (bắt đầu từ lúc
   playhead còn trong cửa sổ) có `segStartSample` nằm ngoài cửa sổ
   hiện tại sau khi cửa sổ rebuild (rb 1→2); lần lặp lại (i) gọi
   `playSegment` với offset ngoài cửa sổ → false 1 lần.
5. **KHÔNG phải lỗi nội dung / KHÔNG phải dropout:** rms giữ
   0,28–0,35 xuyên hit; khôi phục trong cùng mẫu (~10–17 ms);
   không mẫu RMS=0 nào đi kèm; không PFR. Đây là **1 lần gọi
   `play()` thừa bị đếm** (thử lặp đoạn đã ngoài cửa sổ), không
   phải khoảng lặng nghe được.

### 7.4. Đính chính — P3-240 §7 ĐẾM SAI TỔNG SỐ HIT (F-241-P3-1)

- P3-240 §7 ghi "Chuỗi theo đợt: 231:1, 232:1, 233:1, 234:1, 235:1,
  236:1, 237:0, 240:1" + "Tổng: 8 hit". **Cả hai đều SAI** (kiểm lại
  trực tiếp `pf*-out.txt` các đợt trên đĩa): 234 có **0 hit** (không
  phải 1); số hit thật theo đợt là 231:2, 232:2, 233:3, 234:0,
  235:1, 236:1, 237:0, 240:1 → **tổng qua 240 là 10 hit, không phải
  8**. P3-236 đã đếm đúng 9 hit qua 236; P3-240 đếm sai khi tổng
  hợp. (l)-240 của parent trích "hit thứ 8" theo P3-240 — con số
  đúng là **hit thứ 10** (240) và **hit thứ 13** (241). **Quyết
  nâng thành nợ sửa (l)-240 VẪN ĐỨNG** — bằng chứng còn mạnh hơn
  (10 hit, không phải 8; 241 thêm 3 hit nữa).

### 7.5. Đề xuất sửa (nợ sửa parent đã nâng ở (l)-240 — P3/P4-241)

- **Hướng sửa (đích: cơ chế hold-branch restart tại mép cửa sổ,
  theo đúng (l)-240):** áp cùng logic clamp đã có ở (ii)/(iii)
  vào nhánh C3-LOOP restart (i) trong `tickInner` — trước khi gọi
  `playSegment(slot.segStartSample, ...)` ở dòng 592–612, nếu
  `windowJustRebuiltAtCtxSec` còn tươi (≤3 s) và `segStartSample`
  ngoài cửa sổ ≤1 s thì clamp về mép (`clampSampleOffsetToWindow`
  + `playClamped++`) và CẬP NHẬT `slot.segStartSample` thành giá
  trị đã clamp (để các lần lặp sau dùng offset trong cửa sổ). Nếu
  ngoài cửa sổ >1 s thì BỎ QUA lần thử lặp này (không đếm
  playFalse) và để nhánh hold-branch xử lý.
- **Kỳ vọng:** playFalse về 0 ở mép 270,6 (thành playClamped +1
  như hành vi đã có của nhánh (ii)); không đổi âm thanh nghe được
  (khôi phục vốn đã xảy ra trong cùng tick). **Rủi ro thấp** — dùng
  đúng hàm clamp + ngưỡng đã chứng minh ở 2 nhánh còn lại.
- **Kiểm chứng sau sửa:** chạy lại bộ probe P3 đủ 6 pass/pha;
  playFalse phải 0 mọi pass/pha trong đợt sửa + đợt sau; J15/N11b/
  drift/flush không đổi ngoài sai số đo. P3 KHÔNG tự sửa code trong
  đợt này (nhiệm vụ đợt 241 là đo + điều tra; sửa thuộc đợt riêng
  theo (m)-240 — P1/P4 sửa render.js cũng đang chờ đợt riêng).
- **P4-241:** đối chiếu §7.3/§7.5 khi P4 nộp (P4 có harness + code
  review; T10 ghi nhận).

## §8. RMS=0 (A) — 1 mẫu (b ph1 idx 720) — chuỗi sạch 1 → 0

- **(A) 1 mẫu rms==0: b ph1 idx 720** (t=30.084, ctxT=19,322,
  ph=290,4667, rb=0). Các pass/pha khác: 0 mẫu. (B) chuỗi ≥3 mẫu
  liên tiếp: 0 mọi pass.
- Bối cảnh: mẫu 720 nằm SAU **khoảng trống lấy mẫu dài 2.893 ms**
  (t 27.191 → 30.084; ctxT 16,660 → 19,322 — main thread đói
  2,66 s); mẫu ngay trước rms 0,3189, mẫu ngay sau khôi phục
  0,3184. Đây là mẫu đơn lẻ sau main-thread đói — cùng mẫu với
  2 mẫu đợt 237 (đơn lẻ sau khoảng trống dài), KHÔNG phải dropout
  kéo dài. ph=290,4667 KHÔNG nằm ở mép 270,6 (không liên quan
  playFalse §7).
- First-sound idx: long 130, a 168, b 170, c 179, d 175, smoke 185.
- **Chuỗi sạch (A): 1 (240) → 0.** Nợ (1)-224 vẫn mở.
- Sample interval (analyze): a median 12,5 ms, max 518,1, n>100ms 29;
  b 13,8/2.892,9/28; c 13,7/404,0/39; d 13,2/1.203,0/33; long
  13,7/603,8/58; smoke 14,0/380,8/14.
- P4-241 khớp: ĐÃ NỘP — KHỚP TỪNG SỐ (§12.1).

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −606 ms, a −912 ms, b −374 ms, c −54 ms, d −323 ms.
- **Lũy kế: 80/110 (qua 240) + 5/5 = 85/115.**
- Smoke: re-decode 2.973 ms vs decode đầu 3.004 ms = −31 ms (không
  tính vào 5 pass chính).
- P4-241 khớp: ĐÃ NỘP — KHỚP TỪNG SỐ (§12.1).

## §10. Drift S2 — cụm tăng, over-bar giảm (71 cụm / 413 over-bar)

- **Cluster: 71 (long 13, a 13, b 10, c 21, d 14)** — tăng 6 so với
  65 đợt 240.
- **Over-bar mẫu S2: 413 (long 96, a 76, b 50, c 111, d 80)** — giảm
  115 so với 528 đợt 240.
- THO med/p90/max (probe KET LUAN): long 0,104/0,300/0,926;
  a 0,144/0,348/0,893; b 0,130/0,348/0,670; c 0,130/0,370/0,637;
  d 0,130/0,367/1,089 (S2 max 0,685 — đã lọc lagging-peak);
  smoke 0,137/0,448/0,763.
- Analyze FROZEN over-bar: long 86, a 74, b 50, c 110, d 80 (tổng
  400); MOVING over-bar: long 10, a 2, b 0, c 1, d 1 (tổng 14).
  FROZEN+MOVING = 414, S2 = 413 — chênh 1 mẫu ở d do lọc lag (cùng
  hướng như 240: S2 thấp hơn thô 1 mẫu).
- S2 kept: long 6.991 (stale 13, lag 17), a 4.618 (6, 9), b 4.223
  (5, 8), c 4.139 (4, 6), d 4.281 (5, 8); nInPass long 7.008, a 4.627,
  b 4.231, c 4.145, d 4.289.
- holdMax: long 2,331 s, a 2,101, b 3,579, c 2,229, d 1,869, smoke
  1,959 (probe countersEnd; analyze ghi smoke 1,930 — chênh 0,029 s,
  cùng lớp F-230-P4-10: một hold xảy ra sau record lấy mẫu cuối).
- Ghi nhận: long max|drift| THO 0,926 TRÙNG Y HỆT đợt 240 (0,926)
  — cùng một đỉnh lagging-peak ở cùng vị trí (đỉnh cấu trúc, không
  phải nhiễu mới); d max THO 1,089 là mẫu MOVING, S2 lọc còn 0,685
  (như tiền lệ d 237: thô 1,015 vs S2 0,893).
- P4-241 §7: ĐÃ NỘP — KHỚP (71 cụm / 413 overBar S2; max S2 long 0,796 — khác max THO thô của P3 do lọc lag, xem §12.1).

## §11. PFR — 0/219

- **0 record pfr trong cả 6 JSON** (40.646 record theo recCount:
  smoke 4.171, long 9.457, a 7.113, b 6.728, c 6.515, d 6.662).
  analyze đếm 40.651 bản ghi (chênh 5 do record cuối ghi sau
  snapshot recCount — không ảnh hưởng PFR=0).
- **Lũy kế: 213 (qua 240) + 6 lần load đợt 241 = 219.**
- P4-241 khớp: ĐÃ NỘP — KHỚP TỪNG SỐ (§12.1).

## §12. Đối chiếu P4-241 + sửa lỗi script pool (F-241-P3-2)

### 12.1. Đối chiếu P4-241 — ĐÃ NỘP, KHỚP TỪNG SỐ (trừ 2 điểm ghi chú)

P4-241 nộp LIMITS 01:17Z (22.059 B; chưa có `.done` lúc P3 viết
— P4 bổ sung sau). P4 đối chiếu với các file out của P3 và ghi
**"KHỚP TỪNG SỐ trừ drift thô-vs-S2 (§7) và THAM CHIẾU N11b
(§8)"**. P3 kiểm lại từ LIMITS P4-241:

- **N11b CHUẨN: n=47, median 2,473 s (ĐỔI 2,474 → 2,473), ĐẠT
  43/47** — KHỚP (P4: "Khớp P3 final241-out.txt TỪNG SỐ ở bản
  ghi CHUẨN"; 1 điểm mới d 2,338 s; long/a/b/c không eligible).
- **J live: 28/28 rebuild ph1 + smoke 2/2 rebuild ph1 = 30/30,
  0 trượt** — KHỚP (P3 ghi "smoke 1/1" = 1 pass smoke exit=0;
  smoke có 2 rebuild ph1: 3.149 ms + 1.435 ms — P4 đếm theo
  rebuild, P3 đếm theo pass; cùng dữ liệu).
- **J15: 0/876, biên 0,318 s; J15>15s 351/5, J12>12s 437/16;
  >2× 56 (3 mới), >3× 7, >4× 2** — KHỚP (P4: "pool đầy đủ
  208–241: 876 rebuild (150 file) — KHỚP P4").
- **playFalse: 3 hit (c ph1, d ph1, smoke ph1, ph=270,5333)** —
  KHỚP số lượng + vị trí + ph. **LỆCH SỐ THỨ TỰ:** P4 ghi "hit
  thứ 9, 10, 11" (theo (l)-240 "hit thứ 8" — tức theo tổng SAI
  8 hit của P3-240 §7); số đúng theo §7.2 là **hit thứ 11, 12,
  13** (tổng thật qua 240 = 10, không phải 8). P4 cũng xác định
  độc lập cùng cơ chế C3-loop (`reverseAudioWiring.ts` ~587–612)
  và đề xuất hướng sửa (A) — KHỚP §7.3/§7.5 của P3.
- **RMS=0 (A): 1 mẫu (b idx 720, t=30084, ph=290,47)** — KHỚP;
  chuỗi sạch 1 → 0 (P4 đồng ý).
- **Sampler v2 TẮT (early-rate 0/15)** — KHỚP; P4 ghi thêm
  "chuỗi TẮT 2 đợt liên tiếp (240, 241)".
- **Drift: 71 cụm / 413 overBar S2** — KHỚP. P4 ghi max|drift|
  theo S2 (long 0,796; a 0,604; b 0,585; c 0,637; d 0,626) —
  KHÁC max THO thô của P3 (long 0,926; a 0,893; b 0,670; c
  0,637; d 1,089) do lọc lag; P4 ghi chú chênh 1 mẫu ở d
  (lagging-peak idx 223, drift +1,089) — KHỚP ghi chú §10 của
  P3 (FROZEN+MOVING 414 vs S2 413).
- **Flush ≥6 s: 0/33 ph1, 0/49 mọi pha** — KHỚP; P4 xác nhận
  flush-pool241-out.txt CÓ SỐ (9.582 B).
- **Re-decode: 5/5 NHANH hơn, lũy kế 85/115; smoke −31 ms** —
  KHỚP.
- **PFR: 0/219** — KHỚP (P4 dùng cùng quy ước đếm (p)(5)-234).
- **Harness: 55/56 ×3, chỉ N2a (lần 43, bit-identical)** —
  không thuộc mảng P3 nhưng P4 ghi nhận; tsc ĐỎ 4 lỗi
  `nestedPreview.ts` của P1 (xem §15).
- **Bundle: P4 kiểm lúc 00:36:56Z — ybuJUXAO** (trước khi dist
  đổi 00:53Z; xem §0).

### 12.2. Sửa lỗi script pool do sed 240→241 (F-241-P3-2)

Khi dựng kit 241 từ kit 240 bằng `sed s/240/241/g`, 3 script pool
bị lỗi vì số đợt nằm trong `range()`/danh sách liệt kê (không chứa
chuỗi "240" nên sed không đổi): **drule241.py** `range(208, 241)`
(thiếu 241 — chạy lần 1 ra pool cũ 848 rebuild, "rebuild mới 0"),
**r2p241.py** mất dòng glob round240 (sed đổi dòng 240 thành 241 —
chạy lần 1 ra 847 rebuild, thiếu cả đợt 240), **flush-pool241.py**
tuple thiếu 240 (chạy lần 1 ra 140 file). P3 phát hiện khi đối
chiếu drule/r2p/flush-pool với final241 (final đã sửa range trước
khi analysis chạy): sửa cả 3 script (drule → `range(208, 242)`;
r2p → thêm lại dòng glob round240; flush-pool → tuple thêm 240)
và **chạy lại 3 bước sau gate CLEAR 00:38:05Z** — số sau sửa:
drule pool 150 file / 876 rebuild, 28 rebuild mới; r2p /876,
J15>15s 351, J12>12s 437 (khớp final241 từng số); flush-pool 145
file. **Bài học:** sed đổi tên đợt KHÔNG đủ — phải kiểm `range()`
+ danh sách liệt kê trong mọi script pool trước khi chạy analysis;
lần sau P3 kiểm bằng diff kit mới vs kit cũ ngay sau sed.

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| Smoke | 23:47:42 | 23:50:43 | smoke | exit=0; load gate 1,37 |
| Driver | 23:50:48 | 00:26:51 | long+a+b+c+d | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- T4 poller quan sát 1 cửa DECODE 23:48:24–00:27:34Z (~2.350 s —
  gộp smoke+driver do khe 5 s giữa hai cửa nhỏ hơn chu kỳ poll
  45 s).
- **(A): marker DECODE đầu tiên của P3: 23:47:42Z (11m51s sau khi
  đợt mở 23:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 23:44:51–23:47:38Z KHÔNG mở DECODE (tsc + node test).
- **Lần kiểm gate của P3:** suite 23:44:51Z CLEAR; smoke CLEAR
  23:47:42Z (chuỗi `&&`); watcher+driver CLEAR 23:50:48Z (chuỗi
  `&&`); analysis CLEAR 00:28:58Z (chuỗi `&&`, mọi bước kiểm lại
  W1 sau bước — log analysis241.log không có dòng "W1 MO GIUA
  BUOC"); chạy lại drule/r2p/flush-pool CLEAR 00:38:05Z (chuỗi
  `&&`); ghi LIMITS này CLEAR (kiểm lúc 01:20Z).
- **Cửa W1 trong đợt 241: 0 cửa tính tới lúc P3 viết**
  (`chain-t4.log` 0 lần nhắc W1; không marker W1 nào tồn tại lúc
  kiểm). P3 không gặp W1 nào trong driver/probe/analysis (mọi probe
  ghi abortedW1=false, wroteDuringW1=false; không dòng "cho W1
  xoa" nào trong log driver/probe).
- **Quét cửa DECODE** (`find -newermt`, biên tường minh; đồng hồ
  các luồng lệch ~±33 s):
  - Cửa smoke 23:47:42–23:50:43Z: **1 file ngoài round241-p3:**
    T56 `round241-t56/t5-postboot-poll0-08813499.log` (mtime
    23:48:09Z — 27 s sau khi marker mở, TRONG độ bất định đồng hồ
    ±33 s nên KHÔNG kết luận được vi phạm; nội dung là log poll
    postboot check-only của T56). P3 KHÔNG gán số vi phạm — T10/
    parent phán.
  - Cửa driver 23:50:48–00:26:51Z: **2 file ngoài round241-p3:**
    parent `round240-parent-verify/my142-240-parent.md` (mtime
    23:54:30Z) + `write142-240-parent.py` (mtime 23:55:07Z) — bản
    nháp §14.2-240 + script swap của parent. Parent ghi trong
    AGENTS.md: swap HOÃN tới khi marker gỡ (kiểm VẮNG lúc
    00:36:40Z) rồi mới swap; bản nháp/script sửa lúc 23:54–23:55Z
    rơi vào cửa driver của P3. P3 chỉ ghi nhận sự kiện (file của
    parent, parent tự phán khi đóng); P3 KHÔNG gán số vi phạm.
    Lưu ý: marker gỡ theo driver log P3 là 00:26:51Z, parent ghi
    00:36:40Z — chênh 9m49s (có thể marker được luồng khác đặt lại
    sau 00:26:51Z, hoặc parent kiểm muộn; T4 poller thấy cửa đóng
    00:27:34Z — T10 đối chiếu nếu cần).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 241.**

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 4, ĐỒNG HỒ KHÔNG ĐẠT (P2 ĐÃ NỘP)

- (A) là lệ đứng: **KHÔNG mở DECODE trong 10 phút đầu đợt** (khe
  23:35:51–23:45:51Z). Marker DECODE đầu tiên của P3: **23:47:42Z
  (11m51s sau khi đợt mở)**. Suite chạy 23:44:51–23:47:38Z KHÔNG
  mở DECODE.
- Tiêu chí:
  - (1) 0 lần chạy nặng P2 chồng lấn DECODE — **ĐẠT** (P2-241:
    "DECODE: 1 cửa (P3-241 smoke+driver, 23:47:42–00:26:51Z) — 0
    lần chạy nặng/ghi nào chồng lấn"; 5 lần nặng chính chạy
    00:29:54–00:43:49Z, sau khi DECODE gỡ).
  - (2) 0 phút P2 chờ DECODE — **KHÔNG ĐẠT** (P2-241: 5 lần nặng
    chính KHÔNG chạy trong khe vì "P2 spawn muộn + setup sửa lỗi +
    **chờ DECODE gỡ**"; lần nặng chạy 00:29:54–00:43:49Z sau khi
    DECODE gỡ — P2 có chờ DECODE gỡ, dù một phần trễ do spawn/
    setup của chính P2).
  - (3) cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (P2-241:
    đồng hồ media 0,73–1,00×; chỉ pass a ĐẠT ≥0,90× mọi case,
    1/4 — CẢI THIỆN so với 240: 0,57–1,00×, 2/4) → F-227-P2-2
    GIỮ MỞ.
  - (4) tiêu chí phía P3: 0 pass P3 chờ >5 phút vì tải luồng khác —
    **ĐẠT** (chờ lâu nhất 4m02s: long OK 23:55:56 → a launch
    23:59:58; b 2m32s, c 3m02s, d 2m02s — đều < 5m; thời gian chờ
    là poll tải máy (load1<1,2 giữ 3×15s), không phải tranh DECODE
    — theo phán (k)-240, loại chờ này KHÔNG tính là đứt cơ chế
    (A)).
- **Kết luận: (A) CƠ CHẾ ĐẠT LẦN 4** (P3 KHÔNG mở DECODE trong 10
  phút đầu đợt; 0 chồng lấn DECODE), **NHƯNG thí nghiệm KHÔNG
  chạy đúng khe** (5 lần nặng P2 chạy sau khi DECODE gỡ, không
  trong khe — do P2 spawn muộn + setup + chờ DECODE) **và đồng
  hồ KHÔNG ĐẠT lần 4** → F-227-P2-2 GIỮ MỞ. P3 đề xuất **GIỮ (A)
  làm lệ đứng** — parent quyết (theo (k)-240).

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-241:** survey boot #193 12/12 khớp; reboot #192→#193
  23:36:34Z (lần thứ 12); #192 sống 7.321 s; GAP §168 CHƯA append
  (chờ parent viết §14.2-240 — nay parent đã viết).
- **T5-241:** Replay #188 ĐẦY ĐỦ 172/172 (đề xuất) + #189 ĐẦY ĐỦ
  (caveat tập cài) + #190 KHÔNG CÓ DỮ LIỆU + #191 ĐẦY ĐỦ (đề xuất)
  + #192 KHÔNG CHẠY (đề xuất, caveat đuôi mù 5.861 s); pin #189/
  #190 → T5; fold GIỮ #17. Lưu ý: T5-241 viết khi §14.2-240 còn
  trống — parent nay đã quyết (f)-240: Replay #187 = KHÔNG ĐỦ DỮ
  KIỆN, chuỗi replay đầy đủ GIỮ 3.
- **T7-241:** CA #72 KHÔNG TÍNH (đề xuất — NHẠY, cf-cuối 6 s;
  chuỗi nhạy 5 → 6, dài nhất từ trước); họ CA GIỮ 53; OUTAGE
  KHÔNG CÓ MỚI (tổng GIỮ 19); reboot #192→#193 KHÔNG phải outage
  (gap 84,339 s).
- **P2-241:** tone 0/56 ĐẠT (max 0,045284 dB — chuỗi 0/56 2 → 3,
  đợt sạch thứ 3 liên tiếp; biên +0,003716 dB, RỘNG HƠN 240);
  vid 0/28 ĐẠT (max 0,048471 dB); volkey case A ĐẠT (0,297/0,101 dB
  — lần 2 SÁT giới hạn 0,30 dB, biên 0,003 dB) + case B ĐẠT
  (0,064/0,051 dB, render byte-identical P1-237); đồng hồ media
  0,73–1,00× (chỉ pass a ĐẠT ≥0,90× — F-227-P2-2 GIỮ MỞ); (A) cơ
  chế ĐẠT lần 4 nhưng 5 lần nặng KHÔNG chạy trong khe; F-241-P2-1:
  watcher mất do sed copy — chạy lại toàn bộ có watcher. **Code
  repo ĐỔI giữa đợt:** `render.js` + `preview.tsx` +
  `nestedPreview.ts` + `store.ts` + `nestUtils.ts` + `nested.js`
  (P1 nested phase 2); tsc **4 LỖI ở `nestedPreview.ts`** (file
  của P1, đang sửa giữa đợt); vite build PASS → dist mới
  `index-D7z4UeLj.js` (00:53Z — SAU khi P3 đo xong; xem §0).
- **T8-241:** harness 6/6 ĐẠT trên #193; **O8 WebKit FAIL ×2**
  (S1 + Target crashed, y hệt 236/240) / Chromium 21/21 PASS;
  chuỗi O8 0 → 0 (GIỮ 0); tương quan cell trần ↔ O8 WebKit FAIL
  3/3 (#187, #192, #193) vs 1/1 PASS trên cell khỏe (#189); probe
  S1 tìm ra nguyên nhân gốc (lỗi phân giải `ROOT` trong bản copy
  probe); 0 kẹt live mới (cộng dồn GIỮ 41). T8 ghi nhận cùng mâu
  thuẫn thời gian marker như P3 (§13).
- **T2-241:** đã nộp LIMITS (P3 chưa đọc chi tiết — không thuộc
  mảng P3).
- **P1-241:** HOÀN THÀNH — nested phase 2 (drill-in timeline, kéo
  chữ trong nested, dịch mask keyframes/motion track) +
  **R-240-1/R-240-2 ĐÃ FIX: parity nhiều lá 4,72 dB → 0,013 dB
  ĐẠT** (max |Δ| 0,013 dB ≤ 0,1 dB; nested↔flat 0,0000 dB);
  hồi quy render 24/24 + 43/43 + 28/28 + 55/55; nestUtils 32/32;
  video-spec nested 64/64. **MÂU THUẪN tsc (T10/parent xác minh
  lúc đóng):** P2-241 + P4-241 ghi tsc **4 lỗi** trong
  `nestedPreview.ts` (P4 batch fail-stop đúng thiết kế, F-240-P4-1
  ĐÃ SỬA; P2 không sửa code của P1); P1-241 ghi **tsc 0 lỗi**
  lúc 01:17Z (đã sửa 2 lỗi type do code mới; file mtime
  01:09:17Z) — P4 bổ sung batch sau khi P1 sửa (F-241-P4-3).
  **tsc của P3 (23:47Z, 0 lỗi, 139/139 PASS) chạy TRƯỚC khi
  code nested của P1 gây lỗi** — số đo P3 không bị ảnh hưởng
  (probe `reverseAudioWiring.ts` không đổi; xem §2).
- **T4/T9-241: CHƯA nộp LIMITS lúc P3 viết.**
- **FULL PASS đợt 241: KHÔNG** (playFalse 3 hit + RMS=0 (A) 1 mẫu
  đã đủ loại từ phía P3; chờ các luồng còn lại).

## §16. Evidence + giao phẩm

- **Giao phẩm:** `docs/PHASE9_ROUND241_P3_LIMITS.md` + `.done` (0 B) +
  `repo-1-push/paths-loop/phase9-round241-p3.txt` (3 entry: LIMITS +
  .done + `benchmarks/reverse241/audio-probe-241.mjs`).
- **JSON đo (6 file, hidden_files/round241-p3/):** smoke 4.900.486 B /
  4.171 record; long 11.176.472 B / 9.457 record; a 8.378.408 B /
  7.113 record; b 7.931.022 B / 6.728 record; c 7.690.685 B / 6.515
  record; d 7.858.095 B / 6.662 record. Tất cả ghi bundle
  `index-ybuJUXAO.js`, abortedW1=false, wroteDuringW1=false,
  boot.num=193, btime=1796513794.
- **Scratch:** scripts `*241.py`/`*.sh`/`*.mjs` + `driver-241.log` +
  `probe-241-longA-normal-*.log` + `early-rate241.log` +
  `analysis241.log` + `*-out.txt` (jlive/pf/extract/analyze/drule/
  r2p/final/flush-pool) + 5 dive cluster JSON + `suite241-run.log` +
  `suite241/` (17 log + tsc241.log).
- **Probe:** `repo-1/benchmarks/reverse241/audio-probe-241.mjs`.
  Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`.
  Profile: `~/workspace/tmp-round241-p3-profiles/`.
- **Nguồn đối chiếu:** `docs/PHASE9_ROUND240_LIMITS.md` (85.735 B /
  `f22e49f2`, bản parent — đọc trực tiếp §14.2 lúc viết),
  `docs/PHASE9_ROUND240_P3_LIMITS.md`,
  `docs/PHASE9_ROUND231_P3_LIMITS.md` …
  `docs/PHASE9_ROUND237_P3_LIMITS.md` (chuỗi hit playFalse),
  `docs/PHASE9_ROUND241_T01/T5/T7_LIMITS.md`,
  `hidden_files/round241-t4/chain-t4.log`,
  `apps/web/src/lib/reverseAudioWiring.ts` (dòng 592–612, 662–680,
  706, 936–967, 999, 1068).
- **Đồng hồ:** đồng hồ các luồng lệch ~±33 s (ghi chú đứng) — mọi so
  sánh mtime giữa luồng mang sai số này; riêng btime/boot_id không
  phụ thuộc đồng hồ tường.
- **Reboot:** KHÔNG reboot giữa đợt 241 (boot #193 suốt đợt).
