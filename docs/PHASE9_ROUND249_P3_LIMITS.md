# PHASE9 ROUND 249 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2 + flush/drift)

Đợt 249 = đợt thứ 57 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 08:35:51Z 07/12/2026 (15:35:51 +07). Hạn cờ ~10:35Z,
hạn cứng 11:35:51Z 07/12/2026 (18:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) guard (A) follow-up trên driver thật: đếm clamp
(i) tại mép dưới — có tái diễn sau 1 lần ở 248 không — playFalse,
RMS=0 (A); (2) J live / J15 / N11b / PFR tiếp; (3) đối chiếu P4-249.
Kết quả: **guard (A) 1 clamp (i) tại mép dưới — TÁI DIỄN đợt thứ 2 liên
tiếp (c ph2 idx 6658, ph 270,5, rebuild trước đó 0,287 s ctx); playFalse
0**; **J live 29/29**; **J15 0/1136, biên 0,318 s KHÔNG ĐỔI (đợt thứ
14)**; **N11b +1 điểm mới — n 62 → 63, median 2,502 → 2,475 s, ĐẠT
55/62 → 56/63**; **RMS=0 (A) 0 mẫu CẢ 6 PASS — LẦN ĐẦU SẠCH CẢ 6 KỂ
TỪ 244 (chuỗi 5-pass-driver 0 → 1, toàn-6-pass 0 → 1)**; **flush 0/34
≥6 s — NHANH HƠN NỮA (248: 1/34)**; **sampler v2 KHÔNG CHẠY
(early-rate 0/16 = 0,0% ≤ 15%) — tắt đợt thứ 2 liên tiếp**; **drift
TỆ HƠN (63 cụm / 469 thô / 467 lọc, từ 56/391/387)**.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-248 bản parent THẬT: 109.300 B / `a1ce72bd`, 381 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp (§14.2-248 đầy đủ, parent viết);
  **§14.2-248 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #31;
  tổng điền sẵn GIỮ 39; (q) parent-248 = 31.** Quyết parent liên quan
  trực tiếp P3: (b) J live / J15 / N11b / PFR / re-decode / drift;
  (k) (A) cơ chế ĐẠT lần 11 + đồng hồ WATCH → (A) KHÔNG đạt cả hai
  tiêu chí đợt 248, (A) GIỮ làm lệ đứng; P3↔P4 17/17 KHỚP (đối chiếu
  do P4-248/T10 thực hiện sau khi P3-248 viết — xem §12-248);
  (n) đính chính STALE neo "20 → 21" là ĐẾM ĐÔI (STALE GIỮ 20);
  (m) #206 FINAL + Replay #206 FULL + pin #206 KĐDK + E-247 ghìm #10.
- **Đính chính (n)-248 đối với P3-248 (parent ghi — P3 ghi nhận để
  không lặp lại):** (1) P3-248 §7.1 ghi replay split "(ph1 239 /
  ph2 21)" — **SAI**; đúng là **(ph1 215 / ph2 45)** (239 là số ph1
  của đợt 247). Đợt 249 P3 đếm split trực tiếp từ JSON bằng script
  riêng (ph1 266 / ph2 58 — xem §7.1/§12) và đối chiếu với
  clamp-scan, không dùng lại số cũ. (2) P3-248 §10 ghi "1 cụm tại
  ph 270,5333 (pass d: n=13)" — **SAI**; đúng là **2 cụm** (cum 8
  n=11 + cum 9 n=13). Đợt 249 P3 tính cụm lớn nhất bằng script từ
  clusters JSON (xem §10) và kiểm riêng cụm tại ph 270,5x bằng
  script (kết quả: 0 cụm).
- **GAP lúc P3 viết: §176 đã append** — T01-249 append 08:42Z
  (gate CLEAR) → 1.912.569 B / `9fa56c74`, 3.244 dòng; P3 thấy dòng
  nguồn §176 trong GAP lúc đọc tail. §176 ghi: aggregate-248
  109.300 B / `a1ce72bd`, 381 dòng; ĐỢT SẠCH #31; tổng điền sẵn
  GIỮ 39; (q) parent-248 = 31 — KHỚP số P3 tự kiểm.
- **Boot lúc mở đợt: #208** (btime 1796629185 = 07:39:45Z 07/12,
  boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3` — P3 kiểm trực tiếp
  /proc/stat + driver log). **REBOOT #207→#208 lúc 07:39:45Z** (btime
  mới 1796629185), **lần thứ 27 liên tiếp, 56m06s TRƯỚC khi đợt mở**;
  **#207 sống 8.006 s** (T01-249/T5-249/T56-249/T7-249 đồng thuận).
  **KHÔNG có reboot mới trong đợt 249** (btime vẫn 1796629185 lúc
  P3 viết 09:33Z; T56-249 xác nhận tới 09:31Z). Build + mock + suite
  + smoke + driver + analysis đều chạy trên #208.
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  08:39Z + ngay trước build 08:40:40Z + sau driver 09:35:38Z, không
  đổi): guard freshness ≤3 s + gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622` (mtime nguồn 2026-12-06 06:57:47Z).
- **Bundle: 2 bundle trong đợt — P3 build 1, P1-249 build 1.**
  (1) P3 build lần 1 duy nhất 08:42:07Z (`npm run build`:
  tsc 0 lỗi + vite build ✓ 20,82 s) → `index-7ohiJXov.js`
  (1.796.996 B, md5 `deb42152337008d1d65f1d74db8fe52e` — trùng tên +
  trùng byte với bundle đo đợt 248, tức cùng nội dung).
  (2) **P1-249 build lại dist 09:29:04Z — SAU khi driver của P3
  xong 09:25:50Z** (3m14s sau) → **`index-D12CiP6r.js`
  (1.800.364 B, md5 `7c94716b30cc2947df70da91c34a7cce`) — BUNDLE MỚI
  SAU ĐO; KHÔNG ảnh hưởng đo của P3.** **Smoke + driver chạy trên
  bundle `7ohiJXov`** (bundleBefore = bundleAfter = `7ohiJXov` ở
  cả 6 JSON; guard đã xác minh TRONG bundle đo: xem §7.2).
  File `7ohiJXov.js` nay KHÔNG còn trong `apps/web/dist/assets/`
  (vite build của P1 đã thay bằng `D12CiP6r.js`) — P3 ghi rõ để
  không ai tưởng bundle đo bị mất bằng chứng: bằng chứng bundle
  nằm trong 6 JSON probe (bundleBefore/After) + build log của P3.
  **Bài học đợt 247 đã áp dụng:** P3 ghi rõ mtime bundle + file
  nguồn lúc build (xem trên) thay vì "không xác định được có trong
  bundle không".

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 249 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **1 clamp (i) tại mép dưới — TÁI DIỄN đợt thứ 2 liên tiếp (c ph2 idx 6658, ph 270,5, rebuild trước đó 0,287 s ctx); 324 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0; mock A/B/C 3/3 PASS + AB-NOFIX PASS** — guard vẫn đứng (§7) | 248: 1; 247: 0; 246: 1 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **29/29 rebuild, 0 trượt + smoke 2/2 ph1** — ĐẠT (§2) | Bằng 248 (29) |
| 4 | J15 / J12 | **0/1136, biên 0,318 s KHÔNG ĐỔI (đợt thứ 14)**; J15>15 s: 475, phân biệt thật 5 (KHÔNG ĐỔI); J12>12 s: 588, phân biệt thật 20 (KHÔNG ĐỔI) (§3) | Pool 1107 → 1136 |
| 5 | N11b | **n 62 → 63, median 2,502 → 2,475 s, ĐẠT 55/62 → 56/63 — +1 điểm mới (c 1,688 s)** (§4) | Sau +2 ở 248 |
| 6 | RMS=0 (A) | **0 mẫu CẢ 6 PASS (driver + smoke)** — lần đầu sạch cả 6 kể từ 244; chuỗi 5-pass-driver 0 → 1; toàn-6-pass 0 → 1 (§8) | Xem §8 |
| 7 | PFR | **0/267** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (k)-244 |
| 8 | Re-decode [270,300] | **3/5 nhanh hơn**, lũy kế 114/150 → 117/155 (§9) | c/d chậm lại |
| 9 | Drift S2 | **63 cụm / 469 over-bar (thô) / 467 (lọc)** — TỆ HƠN so với 248 (56/391/387) (§10) | Cụm +7, over-bar +78 |
| 10 | Flush ≥6 s | **ph1 0/34, mọi pha 0/49** — NHANH HƠN NỮA so với 248 (1/34, 1/49) (§6) | Không decode nào chạm ≥6 s |
| 11 | Sampler v2 | **KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%)** — tắt đợt thứ 2 liên tiếp (§5) | Sampler n=0 mẫu mọi pass |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 12**; đồng hồ CHỜ P2-249 (§14) | Marker DECODE đầu 08:46:05Z |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 6 file trong S1 + 1 sự kiện mtime trong D1 — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa |
| 14 | Boot / reboot | **KHÔNG reboot mới trong đợt**; toàn bộ đo trên #208 | #207→#208 trước đợt 56m06s |

**FULL PASS: CHƯA QUYẾT** — T8-249/P4-249/P2-249 chưa nộp lúc P3 viết
(~09:36Z) nên P3 không phán thay; phần đo của P3: J live / J15 /
playFalse / RMS=0 đều ĐẠT, N11b +1 điểm, clamp (i) tái diễn 1 lần
(dù playFalse vẫn 0), nhưng drift TỆ HƠN (cụm +7, over-bar +78).

## §2. J live (rebuild ph1) — 29/29, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 1); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy ~08:42–08:44:29Z — xem `suite249-run.log`;
  248: 142/142 — bằng nhau; file test mới `reverseAudio249P3.test.ts`
  3/3 PASS).
- **Smoke (S1, BOOT_NUM=208 đúng):** exit=0 (08:46:05–08:49:07Z):
  decode đầu ph1 4,083 s (loadPreClick 8,89 — tải nặng); rebuild
  ph1 n=2 (max 4,897 s); rebuild ph2 n=2 (max 5,068 s); re-decode
  ph2 n=1 (2,911 s); playFalse 0/0; playOk 218 (ph1 101 + ph2 117);
  bundle `7ohiJXov` cả hai đầu; `playClamped` Δ=9 (ph1 6 + ph2 3);
  partialFail=0; holdLoopRestart Δ=41 (ph1 20 + ph2 21 — tính trực
  tiếp từ countersEnd JSON; KẾT LUẬN probe ghi "restart Δ=145" là
  counter `restart` khác, KHÔNG phải holdLoopRestart — P3 ghi rõ
  để không ai đọc nhầm); holdMaxSec 2,470 s.
- **Driver run 1 `run-all249.sh` (BOOT_NUM=208,
  08:49:12–09:25:50Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động,
  gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở:
  load 3,93/5,01/2,85; lúc kết thúc (09:25:50Z): 1,09/1,46/2,00
  (máy rảnh dần về cuối driver).

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 9/9 | 2,357 | 5,118 (#2) | 9,882 s |
| a | 5/5 | 2,201 | 3,597 (#5) | 11,403 s |
| b | 5/5 | 1,739 | 3,092 (#4) | 11,908 s |
| c | 5/5 | 1,688 | 2,733 (#4) | 12,267 s |
| d | 5/5 | 2,030 | 2,205 (#5) | 12,795 s |

- **Tổng 29/29 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (248: 29/29 — bằng nhau; long 9, a/b/c/d 5 mỗi pass, giống hệt
  248. Số rebuild trong một pass cố định thời lượng ghi (150 s long /
  90 s a–d) phụ thuộc số lần hold restart — đợt này holdMax thấp
  hơn nhưng số rebuild vẫn giữ 29; không phải trượt: mọi rebuild
  có đều ĐỦ preload, 0 trượt.)
- Decode ph1: long 1,794–5,118 s; a 1,663–3,597 s; b 1,739–3,092 s;
  c 1,473–2,733 s; d 1,225–2,205 s. Decode đầu long 2,357 s là cao
  nhất đợt nhưng thấp hơn hẳn 248 (8,067 s); các decode đầu còn
  lại đều ≤2,2 s — nhanh hơn hẳn 248 (2,360–8,067 s).
- Chờ poll tải giữa các pass: long OK 08:54:20 → a launch
  ~08:58; a OK 09:05:30 → b launch ~09:08; b OK 09:12:41 → c
  launch ~09:15; c OK 09:19:08 → d launch ~09:21; d OK 09:25:50
  (xem `driver-249.log` + `probe-249-longA-normal-{long,a,b,c,d}.log`).

## §3. J15 — 0/1136, biên 0,318 s KHÔNG ĐỔI (đợt thứ 14 liên tiếp)

- **J15: trượt 0/1136; preload trung bình 18,03 s; kích hoạt nhanh-3x
  0/1136 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (248: 0/1107, cùng biên 0,318 s.)
- **J15>15 s: 475 rebuild** (248: 474 → +1); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 588 rebuild** (248: 587 → +1); **phân biệt thật
  (decode-sau >12 s): 20 — KHÔNG ĐỔI, 0 mới.**
- **MISS MỚI đợt 249: 0** — cả 29 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule249-out.txt` ("tong rebuild moi dot 249:
  29", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1136 rebuild — xem `r2p249-out.txt` +
  `drule249-out.txt`): D12 trượt 2/1136 (cùng 2 cũ: 224-a #1
  decode-after 12,484 s; 226-c #7 decode-after 17,497 s — **ghi
  đúng nhãn decode-after theo đính chính (n)-247: "thiếu" thực chỉ
  0,484 s / 5,287 s**); D15 trượt 1/1136; D18 trượt 0/1136;
  J-max(12,3x+1) trượt 0/1136, biên 0,318 s;
  J15-max(15,3x+1) trượt 0/1136, biên 0,318 s; H2 trượt 0/1136, biên
  1,086 s; H3 trượt 0/1136, biên 0,639 s. P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 76 cặp, 1 mới đợt 249** — a #5 (1,663 → 3,597 s,
  2,16×). (248: 75 cặp, 1 mới.)

## §4. N11b — n 62 → 63, median 2,502 → 2,475 s, ĐẠT 55/62 → 56/63 (+1 điểm mới)

- a-249: decode-đầu 2,201 s, loadPreClick 2,51 → **KHÔNG tính**.
- b-249: decode-đầu 1,739 s, loadPreClick 2,08 → **KHÔNG tính**.
- c-249: decode-đầu 1,688 s, loadPreClick 0,21 → **TINH 1,688 s**.
- d-249: decode-đầu 2,030 s, loadPreClick 1,54 → **KHÔNG tính**.
- **+1 điểm mới trong đợt này, sau +2 ở 248** (247: +0,
  246: +4, 245: +1, 244: +3, 243: +2).
- **N11b: n=63; sorted=[1,296, 1,516, 1,608, 1,675, 1,688, 1,887,
  1,907, 1,974, 1,988, 2,005, 2,008, 2,074, 2,076, 2,078, 2,089,
  2,098, 2,134, 2,16, 2,187, 2,193, 2,211, 2,214, 2,219, 2,23,
  2,277, 2,278, 2,288, 2,338, 2,38, 2,395, 2,473, 2,475, 2,53,
  2,588, 2,592, 2,61, 2,64, 2,731, 2,851, 3,107, 3,286, 3,287,
  3,318, 3,491, 3,576, 3,795, 3,823, 3,958, 4,001, 4,048, 4,139,
  4,519, 4,539, 4,561, 4,621, 4,693, 5,005, 5,287, 5,999, 6,688,
  6,734, 7,007, 8,874];
  median=2,475 s** (giá trị giữa thứ 32); **mean=3,132 s;
  ĐẠT (≤5 s)=56/63** — xem `final249-out.txt`.
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final249-out.txt`).
- Long-249 THAM CHIẾU (không tính vào pool chính): decode-đầu
  2,357 s, loadPreClick 3,35 → KHÔNG eligible.
- Vì sao chỉ c tính được đợt này: driver chờ tải đúng luật trước mỗi
  pass (trip load1 < 1,2 VÀ load5 < 2,0, giữ 3 lần) — tới lúc click
  c load1 đã hạ xuống 0,21 (lần đầu kể từ 248 có loadPreClick < 1,2);
  a/b/d vọt lên 2,51/2,08/1,54 lúc click (sau khởi động Chrome +
  load trang). P3 KHÔNG đổi luật (ngưỡng 1,2 đứng).
- P4-249 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 duy nhất (pid
  90988, start 08:44:33Z) — khởi động TRƯỚC smoke, sống qua toàn bộ
  driver tới khi pass a OK; watcher chờ "normal-a OK" rồi chạy
  early-rate249.py lúc 09:05:34Z.
- **Quyết định sampler được xác minh từ log watcher:** long 0/10
  flush ≥6 s, a 0/6 → **EARLY-RATE long+a: 0/16 = 0,0% (ngưỡng
  15%) → QUYET: KHONG chay sampler v2** — đúng luật (f)-221.
  Cờ `SAMPLER249-ON` KHÔNG được tạo.
- Sampler chạy: **long/a/b/c/d n=0 mẫu** (`flush-pool249-out.txt`:
  "sampler v2 conc249-long/a/b/c/d n=0 mau"); decode 249 n=49 dòng,
  tất cả đều KHÔNG có mẫu sampler (các cột sampler đều "?").
- **Chuỗi BẬT: 0 (đã đứt ở 248) → GIỮ 0 (tắt đợt thứ 2 liên tiếp).**
  Lần TẮT này là đúng luật (flush càng nhanh — ph1 0/34 ≥6 s, xem
  §6), KHÔNG phải lỗi đo. (248: early-rate 6,2%; 247: 50,0%;
  246: 70,0% — đợt này chỉ 0,0%.) Không có dữ kiện mới để minh oan
  hay buộc tội sampler đợt này (n=0 mẫu) — tương quan flush~sampler
  KHÔNG tính được (xem §6).
- Ghi nhận: flush nhanh đợt thứ 2 liên tiếp cùng lúc với sampler
  TẮT và bundle đo KHÔNG ĐỔI (`7ohiJXov` — cùng bundle với 248).
  Bundle đã loại khỏi danh sách nghi phạm (không đổi giữa 248 →
  249 mà flush vẫn nhanh hơn nữa: 1/34 → 0/34). Còn lại 2 yếu tố:
  điều kiện đo (tải lúc click c chỉ 0,21; tải cuối driver 1,09)
  và sampler tắt. P3 KHÔNG kết luận nhân quả. Nợ chuyển tiếp:
  nếu flush vẫn 0 ở đợt 250 (sampler vẫn tắt), parent xem xét
  có phải sampler BẬT chính là nguyên nhân flush chậm 245–247
  hay không — nay đã có 2 đợt tắt liên tiếp để đối chiếu.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 0/34, mọi pha 0/49** (248:
  1/34 ph1, 1/49 mọi pha — **NHANH HƠN NỮA**; long ph1 0/10,
  a ph1 0/6, b ph1 0/6, c ph1 0/6, d ph1 0/6 — xem `final249-out.txt`
  và `flush-pool249-out.txt` (0 decode chạm flush ≥6.000 ms).
  max ph1 (ms): long 4.613, a 3.166, b 2.666, c 2.205, d 1.674.
  **Smoke RIÊNG (không tính vào 0/34 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 3.480 ms (load1 9,3), rebuild ph1
  4.482 / 2.469 ms.** P3 ghi rõ để không ai đọc nhầm "0/34"
  thành "smoke cũng vậy".
- Flush pool (185 file — đã gồm 248 + 249; xem lưu ý tuple dưới):
  first (cold) ph1 n=167 med 2,428 mean 3,201 max 17,898;
  rebuild ph1 n=1,052 med 3,376 mean 4,303 max 16,669; re-decode
  ph2 n=162 med 1,998 mean 2,566 max 11,486; all ph1 n=1,219 med
  3,154 mean 4,152 max 17,898.
  (248: files 180; first n=162 med 2,536; rebuild n=1,023 med
  3,456; re-decode n=157 med 2,029; all ph1 n=1,185 med 3,218 —
  median GIẢM ở mọi nhóm, cùng chiều 248.)
- Tương quan: flush~load1mean r=+0,186 (n=1,774); flush~cpumean
  r=+0,376. flush/tổng decode: n=1,774 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (249): n=0.
- **Demux >900 ms: 0 trong đợt 249**; **lũy kế pool GIỮ 63**
  (0 mới đợt 249).
- **LƯU Ý SỬA LỖI SCRIPT (trước khi chạy):** khi copy kit 248→249,
  sed 248→249 đã làm tuple `flush-pool249.py` MẤT đợt 248 (mục 248
  thành 249 — ĐÚNG mẫu lỗi của 248 khi tuple mất 247, xem §6-248)
  và làm `r2p249.py` MẤT cả 2 dòng glob 247 + 248 (danh sách nhảy
  từ 246 thẳng sang 249). P3 phát hiện TRƯỚC khi chạy (kiểm tuple/
  glob bằng mắt sau sed), sửa: tuple thêm 248; r2p thêm 2 dòng glob
  247 + 248; `final249.py`/`drule249.py` range (208,249) → (208,250);
  `final249.py` base N11b cập nhật n=60 (247) → n=62 (248, median
  2,502). Lần chạy flush-pool ra files: 185 / rebuild n=1,052 /
  demux 63 — ĐÚNG (tăng đúng 5 file JSON mới của 249 so với 180).
  Bài học đứng (từ 248, nay gặp lại): sau sed đổi đợt, kiểm tuple
  liệt kê rõ ràng + glob liệt kê rõ ràng, đừng chỉ tin range.
- **Sampler: KHÔNG có mẫu nào đợt này nên KHÔNG tính tương quan
  flush~sampler** (xem §5). Flush nhanh tồn tại ĐỘC LẬP với sampler
  (sampler TẮT cả đợt mà flush vẫn nhanh — ngược mẫu 245/246/247
  khi sampler BẬT và flush chậm; xem nợ §5).
- **playClamped: Δ tổng 69 (ph1 34, ph2 26, smoke 9): long 11
  (ph1 4 + ph2 7), a 11 (7+4), b 14 (8+6), c 14 (7+7), d 10 (8+2)
  + smoke 9 (6+3). Trong 69 lần Δ có 61 sự kiện (8 sự kiện +2:
  a ph1 idx 143/146, b ph1 idx 142/145 + ph2 idx 5026, c ph1 idx
  160 + ph2 idx 4983, long ph2 idx 7804); 59 sự kiện ở mép TRÊN
  300,2–300,5 (nhánh tickEntry (iii)); 1 sự kiện KHAC ở mép trên
  (a ph1 idx 149 @300,1667, ngoài khoảng phân loại [300,2, 300,5]
  của clamp-scan, vẫn vùng mép trên); 1 sự kiện ở mép DƯỚI
  (nhánh C3-LOOP (i)) — xem §7.3.**
  (248: ph1 26, ph2 23, tổng 49 — đợt này NHIỀU HƠN 20, do nhiều
  lần clamp +2 và b/c ph1 8/7 lần.)
- **playOk:** ph1 1,427 (long 412, a 240, b 263, c 256, d 256); ph2
  634 (long 126, a 121, b 129, c 134, d 124); smoke 218 (ph1 101 +
  ph2 117).
  (248: ph1 1,445, ph2 624; smoke 102/122 — ph1 driver thấp hơn
  18 dù driver 249 có nhiều record hơn (38,730 vs 34,803 ở 248);
  P3 ghi nhận chênh lệch, không giải thích — mọi pass đều exit=0,
  JSON đầy đủ, không partialFail.)
  partialFail = 0 mọi pass driver + smoke.
- P4-249 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12).

## §7. playFalse — 0 hit + 1 clamp (i) tại mép dưới + mock A/B/C PASS

### 7.1. Đợt 249 — 0 hit (kiểm trực tiếp `pf249-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 412 | 126 | 0 |
| a | 0 | 0 | 240 | 121 | 0 |
| b | 0 | 0 | 263 | 129 | 0 |
| c | 0 | 0 | 256 | 134 | 0 |
| d | 0 | 0 | 256 | 124 | 0 |
| smoke | 0 | 0 | 101 | 117 | 0 |

- **Tổng playFalse đợt 249 = 0 — tổng qua 231–249 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0, 246:0, 247:0, 248:0, 249:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 324 (ph1 266, ph2 58): a 46, b 58, c 58, d 56, long 91,
  smoke 15. Không lần nào hlr nhảy >1 giữa 2 record kề (đếm chính
  xác, không ước lượng).** Trong 324 lần: **1 lần có clamp tại mép
  dưới** (xem §7.3); 323 lần còn lại lặp thành công ngay vì đoạn nằm
  TRONG cửa sổ mới — giống 260 lần đợt 248 (trong đó 1 lần clamp
  tại mép). (248: P3 đếm độc lập 260 lần (ph1 215, ph2 45).)
- Đếm chéo: clamp-scan 324 = đếm trực tiếp 324 (ph1 266 / ph2 58)
  — khớp nhau (xem §12).

### 7.2. Bundle guard + mock A/B re-run + kịch bản C

- **Build bundle CỦA P3 (08:42:07Z, gate CLEAR):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc &&
  vite build): tsc 0 lỗi, vite ✓ built in 20,82 s; bundle
  `index-7ohiJXov.js` 1.796.996 B, md5
  `deb42152337008d1d65f1d74db8fe52e` — trùng tên + trùng byte với
  bundle đo đợt 248 (cùng nội dung; chỉ file test mới
  `reverseAudio249P3.test.ts` không vào bundle). **Bundle đo của
  đợt này là `7ohiJXov`** (smoke + driver đều chạy trên nó,
  bundleBefore = bundleAfter ở cả 6 JSON). Guard đã xác minh TRONG
  bundle đo `7ohiJXov` (P3 kiểm lại lúc 09:35Z trên file dist cũ
  đã bị thay — kiểm bằng JSON: bundleBefore/After `7ohiJXov` ở cả
  6 JSON + build log P3 08:42Z ghi md5 `deb42152…`; P1-249 build
  lại dist 09:29:04Z SAU khi driver xong nên không ảnh hưởng).
  Ghi rõ, không giấu: file `7ohiJXov.js` không còn trên đĩa dist
  lúc P3 viết (P1 build lại đã thay bằng `D12CiP6r.js` — xem §0);
  bằng chứng guard TRONG bundle đo vẫn còn trong 6 JSON probe.
- **Mock test trên bản GUARD** (`reverseAudio249P3.test.ts` — bản sao
  test 248, chỉ đổi 248→249; chạy 08:40:36Z — test chạy trên source
  guard, bundle build sau từ cùng source md5 đã xác minh):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi + ngoài 67 mẫu ≤ 1 s → clamp nổ đúng
    chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Kịch bản C (biên skip: ngoài mép 301 mẫu = 0,3010 s):**
    đoạn bắt đầu tại 270,8333, đóng băng tại 270,5333 (đi xuống 9
    tick = 0,3 s ctx, chưa chạm restart-exact ở 0,4 s); tổng qua
    các lần lặp (i) sau bước đi xuống: **pc=1, po=2, hlr=2, pf=0,
    hbr=0** (sau 12 tick poll) — **PASS**: ngoài 0,3 s (gần cực
    đại đạt được sạch qua đường hold) vẫn CLAMP, không skip, không
    false. Số giống hệt 247/248 (mock không đổi vì guard không đổi).
  - **Đối chứng không-fix** (`ab-nofix249.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 08:40:40Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245** (parent chấp nhận kết
  luận KHÔNG-THỂ-NỔ-QUA-HOLD của P3-245 + kịch bản C PASS). P3-249
  không mở lại nợ này; kịch bản C chạy lại đợt này để xác nhận
  guard không thoái hóa.
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy ~08:42–08:44:29Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 1 clamp (i) tại mép dưới (TÁI DIỄN)

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan249.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 69 = 61 sự kiện +
8 sự kiện +2): **69 lần clamp Δ, 61 sự kiện: 58 mép trên + 2 KHAC
+ 1 mép dưới**:

- a: 9 sự kiện Δ11 (ph1 idx 143/145/146/147/149 @300,47/300,43/
  300,37/300,33/300,17 — idx 149 KHAC @300,1667, ngoài khoảng phân
  loại [300,2, 300,5] của clamp-scan, vẫn vùng mép trên — và ph2
  idx 4857/4858/4859/4861 @300,43/300,40/300,37/300,27 — đều mép
  trên; idx 143 +146 dpc=+2).
- b: 11 sự kiện Δ14 (ph1 idx 89/90/141/142/143/145 @300,53/300,50/
  300,43/300,37/300,33/300,27 + ph2 idx 5026/5027/5028/5030/5031
  @300,47/300,40/300,37/300,30/300,27 — đều mép trên; idx 142 +
  145 + 5026 dpc=+2).
- c: 12 sự kiện Δ14 (ph1 idx 160/161/163/164/165/166 @300,43/
  300,40/300,37/300,33/300,30/300,23 + ph2 idx 4944/4945/4983/
  4985/4988 @300,53/300,50/300,30/300,27/300,20 — đều mép trên,
  idx 160 + 4983 dpc=+2 — và **ph2 idx 6658 @270,5 MEP-DUOI(i)
  dpc=+1 dhlr=+1 dpo=+1 dpf=+0 dhbr=+0 drb=+0, rms 0,3104→0,3042**
  — xem phân tích dưới).
- d: 10 sự kiện Δ10 (ph1 idx 161/164/166/167/171/172/174/175
  @300,50/300,47/300,43/300,40/300,37/300,33/300,30/300,27 + ph2
  idx 4736/4738 @300,43/300,30 — đều mép trên).
- long: 10 sự kiện Δ11 (ph1 idx 152/153/154/156 @300,43/300,40/
  300,33/300,30 + ph2 idx 7750/7798/7801/7804/7807/7810 @300,50/
  300,43/300,40/300,33/300,30/300,20 — đều mép trên; idx 7804
  dpc=+2).
- smoke: 9 sự kiện Δ9 (ph1 idx 210/213/215/216/218/219 @300,50/
  300,47/300,43/300,37/300,33/300,27 + ph2 idx 1832/1834/1835
  @300,37/300,33/300,27 — đều mép trên).
- Cả 69 lần Δ đều trên **bundle đo** (`7ohiJXov` cả hai đầu ở cả 6
  JSON).
- **Phân tích sự kiện c ph2 idx 6658 (ph 270,5) — ĐÂY LÀ clamp (i),
  KHÔNG phải KHAC:** clamp-scan gắn nhãn KHAC vì ph 270,5 nằm
  ngoài khoảng heuristic hẹp [270,53, 270,54] của script — nhưng
  chữ ký counter mới là bằng chứng quyết định: dpc=+1 ĐI KÈM
  dhlr=+1 (replay trong C3-LOOP thành công ngay), dpo=+1,
  dpf=+0, dhbr=+0. Trong code, `playClamped` chỉ tăng ở 3 nhánh:
  (i) C3-LOOP (kèm hlr+1), (ii) hold-branch restart (kèm hbr+1),
  (iii) tickEntry mép trên (hlr+0, ph ~300). Sự kiện này có hlr+1
  + hbr+0 + ph ≤270,6 → CHỈ CÓ THỂ là nhánh (i). Kiểm chứng độc
  lập từ JSON: rebuild gần nhất trước idx 6658 là idx 6634
  (windowRebuilds 6→7), ctxT 121,783 — chỉ **0,287 s ctx TRƯỚC**
  sự kiện (ctxT 122,070), nằm TRONG guard tươi ≤3 s; playhead
  đóng băng tại ph 270,5 (dưới mép dưới cửa sổ mới 270,6) trong
  lúc hold; đoạn lặp được clamp về mép dưới rồi phát thành công
  ngay (hlr+1, po+1), playFalse 0. drb=+0 ở chính record này vì
  rebuild đã hoàn tất 24 record trước đó — đúng trường hợp guard
  ≤3 s được thiết kế cho (không yêu cầu rebuild cùng record).
  Tiền lệ: sự kiện (i) đợt 246 cũng ở ph 270,4667 (ngoài khoảng
  heuristic [270,53, 270,54]) và đã được P3-246/248 đếm là (i).
  P3 ghi rõ cả nhãn script (KHAC) lẫn phán quyết thủ công (i) để
  parent kiểm lại, không giấu sự khác biệt.
- **Kết luận: clamp (i) tại mép dưới đợt 248 (d ph1 idx 1791, ph
  270,5333) TÁI DIỄN đợt này — 1 clamp (i) trong 324 lần replay
  tại ph ≤270,6 (c ph2 idx 6658, ph 270,5).** Nhánh (i) nổ đúng
  chỗ: clamp về đúng mép dưới, replay thành công ngay (hlr+1,
  po+1), playFalse 0. Bằng chứng cho BẢN GUARD nay gồm
  243/244 (2+2 lần) + 246 (1 lần) + 248 (1 lần) + 249 (1 lần) +
  mock A/C đợt này. Chuỗi clamp (i) thật:
  243: 2, 244: 2, 245: 0, 246: 1, 247: 0, 248: 1, 249: 1.

## §8. RMS=0 (A) — 0 mẫu CẢ 6 PASS — LẦN ĐẦU SẠCH CẢ 6 KỂ TỪ 244

- **RMS=0 (A) sau tiếng đầu: 0 mẫu mọi pass driver + smoke**
  (`final249-out.txt` + `extract249-out.txt` — cả hai đều in
  "0 mau idx=[]"); **(B) chuỗi ≥3 = 0 mọi pass driver + smoke.**
- Tiếng đầu idx: long 152, a 143, b 89, c 160, d 162, smoke 210.
  (248: long 236, a 150, b 120, c 157, d 92, smoke 152.)
- **Chuỗi sạch — P3 kiểm lại lịch sử từ đĩa (round245/246/247-p3
  `final*-out.txt`):** 245 driver 0 mẫu nhưng smoke 2 mẫu (idx
  514/515); 246 driver b 1 mẫu (idx 842), smoke 0; 247 driver 0
  mẫu nhưng smoke 1 mẫu (idx 716); 248 driver b 1 mẫu (idx 215),
  smoke 0. Đợt 249 là **đợt ĐẦU TIÊN kể từ 244 sạch cả 6 pass**
  (driver 0 + smoke 0). Theo cách đếm đứng (cả 6 pass gồm smoke):
  **0 → 1 (tính lại từ 1 — đợt sạch đầu tiên sau khi đứt ở 245;
  tiền lệ (p)-185/đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi
  tính lại từ 1).** Theo cách đếm riêng 5 pass driver: **0 → 1
  (HỒI PHỤC — đợt sạch đầu tiên sau khi đứt ở 248).** P3 ghi CẢ
  HAI số để parent quyết cách đếm đứng — KHÔNG giấu số nào.
  Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn — mới chỉ 1 đợt).
- P4-249 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12).

## §9. Re-decode [270,300] — 3/5 nhanh hơn

- long −737 ms (lần 1 decode 2,357 ms vs lần 2 1,620 ms; chênh
  flush −519 ms), a −404 ms, b −325 ms, c +211 ms, d +624 ms.
- **Lũy kế: 114/150 (qua 248) + 3/5 = 117/155.** Long/a/b nhanh
  vì lần 1 flush cao hơn (long lần 1 flush 1,604 ms vs lần 2
  1,085 ms); c/d chậm lại do tải nhất thời (c lần 2 flush
  1,369 ms ≈ lần 1 nhưng decode +211 ms; d lần 2 flush 2,235 ms
  vs lần 1 1,509 ms, +726 ms flush), không phải lỗi re-decode.
- Smoke: re-decode ph2 n=1 (2,911 ms — không tính vào 5 pass
  chính).
- P4-249 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §10. Drift S2 — cụm + over-bar đều TĂNG (63 cụm / 469 over-bar)

- **Cluster: 63 (long 24, a 11, b 13, c 4, d 11)** — TĂNG 7 so
  với 56 đợt 248 (long 16, a 4, b 7, c 14, d 15). Long tăng mạnh
  nhất (16 → 24), a (4 → 11) và b (7 → 13) tăng; c (14 → 4) và
  d (15 → 11) giảm.
- **Over-bar mẫu S2 (THÔ, từ analyze): 469 (long 125, a 47, b 161,
  c 52, d 84)** — TĂNG 78 so với 391 đợt 248 (long 65, a 31,
  b 42, c 99, d 154). Đối chiếu thô (analyze): FROZEN over-bar
  (long 124, a 47, b 155, c 50, d 84) + MOVING (long 1, a 0,
  b 6, c 2, d 0) = 469 (5 pass chính); + smoke FROZEN 39
  + MOVING 1 = 40; tổng thô 509.
- **S2-lọc của dive (bộ lọc lagging-peak): 467** (long 125, a 47,
  b 161, c 50, d 84) — thấp hơn thô 2 mẫu do bộ lọc loại 2 mẫu
  lagging-peak (cả 2 ở c). Số headline đợt này lấy 469 (thô
  ph1, khớp P3 §10-248); số lọc 467 ghi rõ ở đây để không ai đọc
  nhầm thành lệch. (248: lọc 387, thấp hơn thô 4.)
- THO med/p90/max (probe KẾT LUẬN): long FROZEN 0,156/0,396/0,585,
  MOVING 0,085/0,167/0,504; a FROZEN 0,137/0,363/0,570, MOVING
  0,096/0,170/0,493; b FROZEN 0,144/0,400/0,926, MOVING 0,104/
  0,185/0,778; c FROZEN 0,133/0,333/0,596, MOVING 0,096/0,178/
  1,504; d FROZEN 0,156/0,381/0,604, MOVING 0,104/0,189/0,493;
  smoke FROZEN 0,256/0,463/0,604, MOVING 0,085/0,156/0,526.
  (248: long 0,174/0,415/0,585; a 0,133/0,333/0,604; b 0,141/0,381/
  0,570; c 0,137/0,415/0,593; d 0,144/0,448/0,893; smoke 0,241/
  0,481/0,793 — med FROZEN GIẢM ở long/a/c, TĂNG ở b/d/smoke;
  max TĂNG ở b (0,570 → 0,926), GIẢM ở a/c/d/smoke.)
- S2 kept: xem `longA249-dive-{long,a,b,c,d}.log` (63 cụm).
- holdMax (countersEnd JSON — số CHUẨN, xem §12.1): long 1,980 s,
  a 1,672, b 1,530, c 1,866, d 2,711, smoke 2,470 (probe countersEnd;
  analyze ghi số ph1-only nên khác ở b/c/d — xem §12.1).
  (248: long 2,720, a 2,139, b 1,341, c 1,890, d 3,010, smoke
  3,349 — holdMax GIẢM ở long/a/c/d/smoke, TĂNG ở b
  1,341 → 1,530 s.)
- **Cụm lớn nhất / max-drift từng pass (dive — P3 tính bằng script
  từ clusters JSON, KHÔNG đọc bằng mắt):** long biggest n=15
  @ph 270,0000 (drift −0,585..−0,504); a biggest n=9 @ph 290,5333
  (drift −0,530 hằng số); b biggest n=56 @ph 300,5333/300,5000/
  300,4333/300,3667/300,3333 (drift −0,926..−0,519) — cụm lớn nhất
  đợt, gồm 56 mẫu đầu của bản ghi (idx 0..55, t 12,3–13,3 s, vùng
  mép trên lúc mới bắt đầu); c biggest n=17
  @ph 290,6000 (drift −0,596..−0,515); d biggest n=17 @ph 290,6000
  (drift −0,596..−0,515).
  **KHÔNG có cụm nào tại ph 270,5333/270,5 đợt này** — dive CHỈ
  phân tích ph1 (xem `longA249-dive-249.mjs` dòng 11–14) mà sự
  kiện clamp (i) đợt này nằm ở c PH2 (idx 6658), nên không xuất
  hiện trong clusters. (248: 1 cụm tại 270,5333, pass d ph1,
  KÈM clamp (i) idx 1791.)
- Ghi nhận: drift tệ hơn về số lượng (cụm +7, over-bar +78) —
  trùng với b/long xấu đi mạnh trong khi c/d cải thiện mạnh. Đây
  là drift do ĐIỀU KIỆN ĐO từng pass (b mở đầu kẹt ở mép trên 56
  mẫu liên tiếp; long 24 cụm rải khắp), không phải do fix (A) —
  fix chỉ chạm guard clamp, không động logic drift/hold;
  playOk/holdLoopRestart vẫn chạy bình thường (hlr Δ toàn bộ:
  long 127, a 80, b 103, c 105, d 92 — P3 tính trực tiếp từ
  countersEnd JSON; ph1: long 97, a 51, b 71, c 63, d 60).
- Ngoại lệ ghi rõ: **c MOVING max 1,504** (idx 200, ph 297,43,
  drift +1,504, ctxT 8,812, peakHz 2713 — đầu ph1, ngay sau decode
  đầu; không kèm clamp/playFalse — clamp c ph1 gần nhất ở idx
  160–166, ph 300,2–300,4) — outlier đơn lẻ, lớn thứ hai kể từ
  khi theo dõi drift (sau b 2,900 đợt 248). P3 chỉ ghi nhận,
  không giải thích (1 mẫu duy nhất).
- P4-249 §7: CHƯA NỘP lúc P3 viết (xem §12).

## §11. PFR — 0/267 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 3.474 record + 5 JSON
  driver 38.730 record = 42.204 record).
- **Lũy kế: 261 (qua 248) + 6 lần load đợt 249 = 267; tử số 0 + 0
  = 0 → PFR 0/267** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (248: 0/261.)
- P4-249 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §12. Đối chiếu P4-249 + P2-249 — CHƯA NỘP lúc P3 viết (~09:36Z)

- P4-249 chưa nộp LIMITS (`docs/PHASE9_ROUND249_P4_LIMITS.md` chưa
  có). P2-249 chưa nộp LIMITS
  (`docs/PHASE9_ROUND249_P2_LIMITS.md` chưa có). T2/T4/T8/T9-249
  chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-249, T5-249, T7-249, T56-249 (xem §15).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  3 cách độc lập ở những chỗ có thể (clamp-scan 61 sự kiện = 69 Δ;
  đếm trực tiếp pc Δ tổng 69, ph1 34 / ph2 26 / smoke 9 — khớp nhau;
  countersEnd playClamped 11/14/14/10/11/9 — khớp nhau; replay
  ph≤270,6: clamp-scan 324 = đếm trực tiếp 324 (ph1 266 / ph2 58)
  — khớp nhau; holdMax: countersEnd JSON = KẾT LUẬN probe mọi pass
  — khớp nhau, xem §12.1).

### 12.1. ĐÍNH CHÍNH quy ước holdMax — analyze chỉ tính trên PH1

- P3-248 §12.1 ghi "Số 'holdMaxSec cuối' trong `analyze248-out.txt`
  = countersEnd JSON mọi pass" — **KHÔNG ĐÚNG nói chung, chỉ đúng
  tình cờ ở 248** (ph1-max = toàn-cục-max ở mọi pass đợt đó).
  Đợt 249: analyze `holdMaxSec cuối` (record cuối PH1) = b 1,460,
  c 1,739, d 1,860 — THẤP HƠN countersEnd JSON (b 1,530, c 1,866,
  d 2,711) vì ph2 holdMax vượt ph1 ở 3 pass này; a/long/smoke
  khớp nhau (ph1-max = toàn-cục-max). Nguyên nhân: `analyze249.py`
  dòng 24 chỉ lấy record ph1 (`(r.get("ph2") or 1) == 1`), nên
  "cuối" của nó là record cuối ph1.
- **Quy ước ĐỨNG từ đợt này: holdMax lấy từ countersEnd JSON
  (toàn bộ record, cả 2 pha) — số CHUẨN; số analyze chỉ là ph1-only,
  ghi rõ khi trích.** P3 đã dùng countersEnd cho mọi số holdMax
  trong LIMITS này (§2 smoke 2,470 s; §10). Parent/T10 lưu ý khi
  đọc số holdMax của các đợt cũ: số analyze các đợt trước cũng là
  ph1-only, có thể thấp hơn countersEnd nếu ph2 vượt ph1.

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke) | 08:46:05 | 08:49:07 | smoke (#208, BOOT_NUM đúng) | Smoke chính thức, exit=0 |
| D1 (driver run 1) | 08:49:12 | 09:25:50 | long+a+b+c+d (#208) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |
| Khe G1 | 08:49:07 | 08:49:12 | — | 5 s, marker gỡ (không phải cửa) |

- **(A): marker DECODE đầu tiên của P3: 08:46:05Z (10m14s sau khi
  đợt mở 08:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy ~08:42–08:44:29Z KHÔNG mở DECODE (node test). Mock
  test + ab-nofix ~08:40Z KHÔNG mở DECODE (node test). Build bundle
  08:42:07Z KHÔNG mở DECODE (gate CLEAR trước khi build).
- **Lần kiểm gate của P3:** kit copy CLEAR 08:39:40Z; script-fix
  CLEAR ~08:40Z; probe+test tạo CLEAR ~08:40Z; mock/ab-nofix
  (không ghi, chỉ đọc — node test); build CLEAR 08:40:40Z; suite
  CLEAR ~08:42Z; watcher start CLEAR 08:44:33Z; smoke CLEAR
  08:46:05Z (chuỗi trong `run-smoke249.sh` — kiểm W1 trước khi
  chạy); driver CLEAR 08:49:12Z; analysis CLEAR 09:26:42Z (chuỗi
  `&&`, mọi bước kiểm lại W1 sau bước — log `analysis249.log`
  không có dòng "W1 MO GIUA BUOC"); clamp-scan CLEAR ~09:30Z;
  ghi LIMITS này CLEAR 09:35:53Z (check-gate249.sh trước khi viết).
- **Cửa W1 trong đợt 249 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass — 5/5 OK att1, không lần chờ
  W1 nào trong log). T4-249 chưa nộp nên P3 không biết T4 có mở
  cửa W1 nào sau khi P3 viết LIMITS hay không — ghi rõ để T10/
  parent khỏi tưởng P3 đã xác nhận toàn đợt. T5-249 đã nộp: gate
  chặn đúng 1 lần viết (08:46:43Z — trong cửa DECODE S1 của P3,
  T5 tự chặn, không phải vi phạm) + chờ 2.341 s cho cửa DECODE P3
  đóng. T56-249 đã nộp: 1 vi phạm gate tự báo F-249-T56-1 (5 lần
  ghi trong S1 — xem dưới).
- **Quét cửa DECODE** (find `-newermt` theo 2 cửa + quét birth-time
  bằng `stat` trên file round249-* sửa sau 08:35Z, biên tường
  minh; phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa S1 08:46:05–08:49:07Z: **6 file ngoài round249-p3**
    (T8 `round249-t8/smoke/selfcheck-postboot-249t8-boot2f550321.txt`,
    birth+mtime 08:46:09Z; P2 `round249-p2/pan249c-results-crosscheck.json`,
    birth+mtime 08:46:18Z; T56 `round249-t56/prune-candidates.txt`,
    birth 08:48:47.122Z (mtime 09:31:27Z sau D1 đóng) +
    `prune-deleted.txt` + `prune-time.txt` + `stale249-check.txt`,
    birth+mtime 08:48:47.124/.124/.125Z — 4 file T56 trong S1, khớp
    tự báo F-249-T56-1 của T56 (5 lần ghi: 4 file mtime trong S1 +
    prune-candidates sinh trong S1)).
  - Cửa D1 08:49:12–09:25:50Z: **1 sự kiện mtime ngoài round249-p3**
    (T2 `round249-t2/blind249-gen.log`, mtime 09:04:46Z — birth
    08:45:48Z TRƯỚC S1, sửa trong D1).
  - Khe G1 08:49:07–08:49:12Z: 1 file (T2
    `round249-t2/blind249-hidden_files.txt`, birth 08:49:11.235Z,
    mtime 09:30:33Z sau D1 đóng) — khe, KHÔNG phải cửa, không vi
    phạm.
  - **Repo-1: 0 file trong cửa** (T01 LIMITS birth 08:44:51Z,
    mtime 08:45:15Z — TRƯỚC S1; T5/T7/T56 LIMITS đều sau D1 đóng).
  - **Tổng trong 2 cửa: 7 sự kiện file riêng biệt** (T8×1, P2×1,
    T56×4, T2×1).
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241–248). Lưu ý cho parent: 2 file chỉ lộ ra
    nhờ quét birth-time (T56 prune-candidates sinh S1, sửa sau D1;
    T2 blind249-gen.log sinh trước S1, sửa trong D1) — tiền lệ 247
    (T8 planb, birth trong S1, mtime sau).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 249
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 09:25:50Z hoặc gate CLEAR. Lưu ý: lần ghi LIMITS này
  (09:36Z) sau khi D1 đóng 09:25:50Z + gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `cp -a round248-p3 round249-p3` trả
  exit != 0 vì không preserve được ownership (như 248) — file vẫn
  copy đủ, không mất file nào; P3 dọn các file stale (JSON/log/
  out cũ của 248) bằng `rm` trước khi chạy, tránh đọc nhầm dữ liệu
  cũ thành dữ liệu 249. (2) `pkill -f` vẫn cấm dùng (bài học 245)
  — P3 không cần kill tiến trình nào đợt này (driver 5/5 OK att1).
  (3) Quét find toàn bộ hidden_files ~12 s cho mỗi cửa (nhanh hơn
  248 vì find có giới hạn phạm vi) — chấp nhận được. (4) `find
  -printf %w` KHÔNG dùng được trên máy này (in ra literal "%w") —
  quét birth-time phải dùng `stat -c %w` (xem §13.1-248). (5) Sửa
  tuple flush-pool + glob r2p thiếu 247/248 sau sed (xem §6) —
  bài học sed lặp lại đợt thứ 2 liên tiếp.

### 13.2. Reboot #207→#208 trước đợt — KHÔNG ẢNH HƯỞNG ĐO P3

- Reboot **#207→#208 lúc 07:39:45Z** (btime 1796629185; boot_id
  mới `2f550321-ce94-4ef7-8f3d-235fe862b5a3`), **lần thứ 27 liên
  tiếp, 56m06s TRƯỚC khi đợt mở**; #207 sống 8.006 s. Kiểm trực
  tiếp lúc mở đợt (btime 1796629185) + lúc viết (`/proc/stat`
  btime 1796629185, boot_id khớp, uptime từ 07:39:45Z).
  T01-249/T5-249/T56-249/T7-249 đồng thuận #208 là boot lúc mở đợt
  + lần 27.
- Reboot xảy ra TRƯỚC đợt nên KHÔNG giết lần chạy nào của P3.
  Build/mock/suite/smoke/driver/analysis đều chạy trên #208, TRƯỚC
  mọi reboot (không có reboot mới trong đợt). /tmp (tmpfs wipe):
  P3 không để file nào ở /tmp đợt này (bài học 244: mọi
  script/output đều trong round249-p3). Không file nào của P3 bị
  mất.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round249-p3/` + mọi
  script/output/JSON đều còn đủ trên đĩa lúc viết (kiểm `ls` trực
  tiếp 09:35Z). Không file nào của P3 cần khôi phục.

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 12, ĐỒNG HỒ CHỜ P2-249

- **Cơ chế: ĐẠT lần 12.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (08:35:51–08:45:51Z): marker DECODE đầu tiên 08:46:05Z (smoke),
  10m14s sau khi đợt mở. Chuỗi cơ chế: (k)-248 ghi ĐẠT lần 11 →
  **lần 12**. Đối chiếu slot nặng long+a chờ P2-249 (chưa nộp lúc
  P3 viết — P2-248 §5 từng xác nhận "P3 CHƯA mở DECODE tới 06:07Z";
  P3-249 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-249** (chưa nộp lúc P3 viết). P2-248: đồng hồ
  WATCH (1/2 quiet pass 4/4). Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD nay gồm 243/244 (2+2 lần) + 246 (1 lần) + 248 (1 lần)
  + 249 (1 lần) + mock A/C đợt này** (xem §7.3). Clamp (i) 247 = 0
  KHÔNG tái diễn ở 247 nhưng TÁI DIỄN ở 248 và 249 (2 đợt liên
  tiếp) — nhánh (i) nổ đúng chỗ, playFalse vẫn 0.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-249 — ĐÃ NỘP** (LIMITS trong docs, 32.976 B): survey boot
  **#208 12/12** (đo trực tiếp, 0 mâu thuẫn); **#207 12/12 ĐÃ GHI
  TRỰC TIẾP TRONG ĐỢT 248, ĐÃ ĐƯỢC CỘNG VÀO MARKER 137 — KHÔNG
  CỘNG LẠI**; brief giao "ở 248 #207 chỉ đạt 5/12" là **TIỀN ĐỀ
  SAI** (5/12 là số của #206, bị gán nhầm cho #207 — cùng mẫu lỗi
  tiền đề brief như đợt 248); append GAP §176 08:42Z; reboot
  #207→#208 lần 27, #207 sống 8.006 s; **KHÔNG có reboot mới
  trong đợt tính đến lúc nộp cờ**. Nội dung khác xem LIMITS T01.
- **T5-249 — ĐÃ NỘP** (LIMITS trong docs, 36.947 B): Replay
  **#207 = FULL (đề xuất)** — chuỗi FULL #206 FULL → 2, #207 FULL
  → 3 (nếu parent chấp nhận; caveat: KHÔNG có đối chiếu từng gói
  ở mức dpkg-log); pin-cuối **#207 = KHÔNG GHIM (đề xuất)**;
  **E-247 KHÔNG có lần ghìm mới trên #207** (0 mẫu CEIL) —
  **tổng lần ghìm GIỮ 10; E-247 VẪN MỞ**; Fold GIỮ #17;
  libevent-2.1-7 KHÔNG đếm được lần 36 (cell #208 TRẦN, replay
  chưa chạy); **T5 tự báo 0 vi phạm DECODE/W1** (gate chặn đúng 1
  lần viết 08:46:43Z trong S1 của P3). Nội dung khác xem LIMITS T5.
- **T7-249 — ĐÃ NỘP** (LIMITS trong docs, 30.954 B): CA #80 KHÔNG
  TÍNH (parent đã phán ở §14.2-248 — T7 chỉ ghi nhận + kiểm lại
  độc lập); **CA #81 = run 22eb6192 (run này) — CHƯA PHÁN**;
  **OUTAGE KHÔNG MỚI** trong cửa sổ đợt 248 ĐẦY ĐỦ (gap max
  1.799,970 s < 1.900 s); họ CA GIỮ 54. Nội dung khác xem LIMITS T7.
- **T56-249 — ĐÃ NỘP** (LIMITS trong docs, 26.557 B): POSTBOOT
  **#208 = FAIL (đề xuất)** — poll0 + poll1 chính thức
  byte-identical FAIL (1.146 B / `d0533ed7`); POSTBOOT #207 = PASS
  (ĐÃ FINAL ở (g)-248); reboot lần 27; #207 sống 8.006 s; prune
  118: **1 ứng viên, 1 xóa, queue 61 → 60, tồn đọng GIỮ 35**
  (CHÊNH 1 file queue — F-249-T56-9); STALE **20 → 20 GIỮ**;
  **2 cửa DECODE (S1 08:46:05–08:49:07Z + D1 08:49:12–09:25:50Z —
  KHỚP mép của P3)**; **0 cửa W1 quan sát được tới lúc đóng cờ**;
  **1 vi phạm gate tự báo F-249-T56-1 (5 lần ghi trong cửa DECODE
  S1)**. Nội dung khác xem LIMITS T56.
- **P1 / P2 / P4 / T2 / T4 / T8 / T9 — CHƯA NỘP lúc P3 viết**
  (~09:36Z).
- **Chờ parent quyết ở §14.2-249:** (m) #207 FINAL (T2-249);
  ENOSPC #207 FINAL (T2-249); Replay #207 FULL + pin #207 KHÔNG
  GHIM + E-247 (T5-249); POSTBOOT #208 FAIL (T56-249); marker
  **137 → 138 (chỉ +#208 — T01-249 §5 đề xuất, T56-249 đồng thuận;
  parent quyết ở §14.2-249)**; CA #81 (T7-250); OUTAGE (T7-249:
  không mới);
  STALE neo 20 (T56-249); 7 sự kiện file trong cửa DECODE S1/D1
  (xem §13.1) + F-249-T56-1 tự báo; N11b +1 điểm mới đợt này
  (xem §4); đồng hồ đợt này (P2-249); sampler TẮT đợt thứ 2 liên
  tiếp + flush 0/34 (xem §5, §6); drift TỆ HƠN (xem §10); RMS=0
  sạch cả 6 pass — chuỗi tính lại từ 1 (xem §8).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round249-p3/` (copy từ round248-p3, sed
  248→249; sửa sau sed: `final249.py`/`drule249.py` range
  (208,250), `r2p249.py` thêm glob 247 + 248, `flush-pool249.py`
  tuple thêm 248, `final249.py` base N11b n=62 đợt 248 + comment).
- Script đếm/quét: `jlive249.py`, `pf249.py`, `extract249.py`,
  `analyze249.py`, `drule249.py`, `r2p249.py`, `final249.py`,
  `flush-pool249.py`, `longA249-dive-249.mjs`,
  `clamp-scan249.py`, `early-rate249.py`.
- Outputs: `jlive249-out.txt`, `pf249-out.txt`,
  `extract249-out.txt`, `analyze249-out.txt`, `drule249-out.txt`,
  `r2p249-out.txt`, `final249-out.txt`, `flush-pool249-out.txt`,
  `longA249-dive-{long,a,b,c,d}.log`, `analysis249.log`,
  `suite249-run.log`, `driver-249.log`,
  `probe-249-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate249.log`, `build249.log`, `clamp-scan249-out.txt`.
- Đối chứng không-fix: `hidden_files/round249-p3/ab-nofix249.ts`
  + `reverseAudioWiring-249-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND249_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse249/audio-probe-249.mjs` +
  `apps/web/src/lib/reverseAudio249P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
