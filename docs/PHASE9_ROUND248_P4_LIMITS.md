# PHASE9_ROUND248_P4_LIMITS.md — P4-248: Harness N2a + đối chiếu P3 (Editing Core)

**Đợt:** 248 = đợt thứ 56 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT, 0 file). Mở lượt cron 12:35:51 +07 07/12/2026 (05:35:51Z); hạn cờ ~07:35Z; hạn cứng 08:35:51Z (15:35:51 +07). Repo: `~/workspace/repo-1`. **KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder — mọi claim có số đo thật.**
**Neo ADOPTED (§14.2-247 bản parent thật):** aggregate `docs/PHASE9_ROUND247_LIMITS.md` 67.431 B / md5 `3014ee52`; r247 = 13/61/38/34; chờ push 204–247 = 545/2.638/2.491/2.449; đợt sạch #30; (q) parent-247 = 29.
**Boot:** mở trên #207 (btime 1796621179, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93`); reboot #206→#207 lúc 05:26:19Z, lần 26 liên tiếp, 9m32s TRƯỚC khi mở đợt; #206 sống 6.909 s; không reboot mới trong đợt (kiểm lại 06:50Z, btime không đổi).

## 0. Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN

- Harness N2a lần 50: 55/56 ×3 (chỉ N2a rớt, số bit-identical 3 run) — **GIỮ CHƯA**.
- Guard (A): mock + A/B rc=0 (21/21 ✓); driver **1 clamp (i) TÁI DIỄN** (pass d ph1 idx 1791); playFalse 0; (A) GIỮ.
- Đối chiếu P3: **17/17 KHỚP** (số liệu; 2 lỗi prose của P3 ở §13.3 — không phải lệch số).
- Batch: tsc ×2 rc=0, vite rc=0, parity-test PASS 40, wide KET HOP 20/20 | band 20/20 | WIDE 20/20; bundle `index-7ohiJXov.js` 1.796.996 B / md5 `deb42152337008d1d65f1d74db8fe52e` (P3 + P2 build lại byte-identical).
- Sampler v2 **KHÔNG CHẠY** (early-rate 6,2% ≤ 15%); chuỗi BẬT 3 → 0 (ĐỨT — lần OFF đầu tiên kể từ 245).
- RMS=0 (A): pass b 1 mẫu idx 215 — chuỗi driver 1 → 0 (ĐỨT); 6-pass chain GIỮ 0.
- N11b: +2 điểm (c, d); n 60→62, median 2,559→2,502, ĐẠT 53/60→55/62.
- Flush ≥6 s: ph1 1/34, mọi pha 1/49 (247: 25/43, 32/62) — nhanh đột ngột; nguyên nhân chưa xác định (sampler OFF + bundle mới cùng đổi, không kết luận nhân quả).
- P1/P2 đã nộp (xem §13.4); T4 chưa nộp lúc P4 viết (W1 lên 06:59:25Z, xuống trước 07:09:33Z — T4 báo cửa W1 toàn đợt).

## 1. Harness N2a — lần 50: 55/56 ×3, chỉ N2a rớt (GIỮ CHƯA)

- Script: `scripts/parity248-run.mjs` (+ `scripts/parity248-run-test.mjs`, copy từ 247, sed 247→248, gate CLEAN 05:40:08Z).
- Run 1: sinh 05:41:37Z, md5 `0c9a219aed52878f9373abaa10781b68`, 101.917 B; run 2: sinh 05:43:29Z, md5 `dac4fe3af30baba32a2b32c43d010fcf`, 101.917 B; run 3: sinh 05:44:36Z, md5 `5e1b8a4629912fc85c10909ce9c911bb`. Tất cả attempt 1, rc=1 (như kỳ vọng — N2a rớt), không abort, không reboot can thiệp (cả 3 run chạy trên #207, trước cửa DECODE S1 05:46:02Z).
- Số đo **bit-identical cả 3 run** (nên N2a GIỮ CHƯA lần 50): worstErr 0.39800236722239146 st, worstAM 0.533859756390392, worstSB 0.16009137668798298.
  - +12 889 Hz: err +0.176 st, AM 0.453; −12 215 Hz: err −0.398 st, AM 0.525; +7 663.4785796780179 Hz: err +0.111 st; −7 289.56533754218526 Hz: err −0.243 st.
- Báo cáo: `round248-p4/parity248-report-run{1,2,3}.json` (+ bản copy theo attempt).
- 50 lần liên tiếp chỉ N2a rớt 55/56 ×3 — không phải nhiễu chạy (số đo bit-identical), là giới hạn của harness hiện tại; nợ điều tra vẫn mở (xem §15).

## 2. Boot #207 — xác minh độc lập

- `grep btime /proc/stat` = 1796621179; `cat /proc/sys/kernel/random/boot_id` = `e6adf81d-9fc8-4968-81e2-56c09a163c93`; `who -b` Dec 7 05:26. Reboot #206→#207 lúc 05:26:19Z, lần 26 liên tiếp, 9m32s trước khi mở đợt; #206 sống 6.909 s (ngắn thứ 2 sau #198). Kiểm lại 06:50Z: btime vẫn 1796621179 — **không reboot mới trong đợt 248**. P3 §13.2, T01/T5/T56/T7 đồng thuận (xem §13 mục 17).
- P3 driver chạy trên #207; tất cả 6 JSON probe ghi `boot #207`, `bundleBefore = bundleAfter = 7ohiJXov`.

## 3. Fail-stop F-240-P4-1 — VẪN GIỮ

- Test fake marker trong `/tmp/failstop248-test/`: 3× BLOCKED precheck → `FAIL-STOP: tsc248-fromroot rc=3`. Log `scratch/failstop248-test.log` 210 B (cùng kích thước 247). F-240-P4-1 VẪN GIỮ — fail-stop hoạt động đúng: khi marker giả tồn tại, tsc bị chặn trước khi chạy.

## 4. Guard (A) — mock + A/B: rc=0, 21/21 ✓

- Script: `scripts/playfalse248-run.mjs`, `scripts/playfalse-trigger248.test.ts` (copy từ 247, sed 247→248).
- **Mock rc=0:** fingerprint fired ctxT=15.38, ph=270.6 (pc=1 po=31 hlr=1 pf=0); trigger n=89, outsideBy=170, window [240.6, 270.6], base 30040; negative control hlr delta 7, pf 0; unit control playSegment(29870)=false, (30040)=true. Log `scratch/playfalse248-out.txt` 1.786 B (cùng kích thước 247; md5 khác — timestamp trong log).
- **A/B rc=0: 21/21 ✓, 0 fail.** FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, hits=0, clamps=1, replays=2; NOFIX loop1 pf=1 hbr=1 po=1 pc=1 hlr=0, hits=1. P3 scenarios A/B/C 3/3 PASS trong cùng log. Log `scratch/playfalse-ab248-p4-out.txt` 2.032 B.
- **Guard source KHÔNG ĐỔI:** `apps/web/src/lib/reverseAudioWiring.ts` md5 `5ebec720ac1cd1100f817d99a201294a` (không đổi kể từ 243) — không re-stage.

## 5. Guard (A) trong driver — 1 clamp (i) TÁI DIỄN; playFalse 0

- **Clamp (i): 1 lần** — pass d ph1 idx 1791, t=50370.5 ms, ctxT=33.74149659863946, ph=270.53333333333336, dpc=+1 dhlr=+1 dpo=+1 dpf=+0 dhbr=+0 drb=+1, rms 0.3171→0.2789. Chuỗi clamp (i) theo đợt: 243: 2, 244: 2, 245: 0, 246: 1, 247: 0, **248: 1**.
- **playFalse 0** mọi nơi (6 pass × 2 pha); tổng lũy kế đợt 231–248 GIỮ 13.
- playClamped Δ **49** (ph1 26, ph2 23): long 3 (2+1), a 10 (6+4), b 6 (1+5), c 11 (5+6), d 13 (8+5), smoke 6 (4+2). 46 events (3 event +2: a ph1 idx 150, d ph1 idx 166, d ph1 idx 169); 44 top edge 300.2–300.5 (iii) + 1 KHAC (b ph2 idx 5053 @300.1667) + 1 (i).
- Replay ph≤270.6: **260** (ph1 215, ph2 45): long 59 (54+5), a 37 (33+4), b 51 (42+9), c 56 (47+9), d 48 (36+12), smoke 9 (3+6). (247: 283 = 239+44.)
- **(A) GIỮ** làm lệ đứng (P2 §0 đồng thuận: cơ chế ĐẠT lần 11 theo P3 §13.1; đồng hồ THEO DÕI → (A) không đạt cả hai tiêu chí đợt này).

## 6. Bảng 6 pass (driver long/a/b/c/d + smoke)

| pass | records (ph1+ph2) | playOk Δ ph1 / ph2 | playClamped Δ | replay ≤270.6 | J live | first decode ph1 | first-sound idx | holdMax (s) |
|---|---|---|---|---|---|---|---|---|
| long | 7.352 (5.361+1.991) | 435 / 125 | 3 (2+1) | 59 (54+5) | 9/9 | 8.067 ms | 236 | 2,7196 |
| a | 5.430 (3.774+1.656) | 261 / 124 | 10 (6+4) | 37 (33+4) | 5/5 | 2.372 ms | 150 | 2,1391 |
| b | 7.288 (4.784+2.504) | 244 / 131 | 6 (1+5) | 51 (42+9) | 5/5 | 2.360 ms | 120 | 1,3410 |
| c | 7.321 (4.835+2.486) | 255 / 121 | 11 (5+6) | 56 (47+9) | 5/5 | 2.078 ms | 157 | 1,8895 |
| d | 7.412 (4.813+2.599) | 250 / 123 | 13 (8+5) | 48 (36+12) | 5/5 | 1.608 ms | 92 | 3,0099 |
| smoke | 3.126 (1.398+1.728) | 224 (102+122) | 6 (4+2) | 9 (3+6) | 1/1 | 4.302 ms | 152 | 3,3495 |
| **tổng** | **37.929** (driver 34.803 + smoke 3.126) | **1.445 / 624** | **49** | **260** | **29/29 + 1/1** | | | |

- **J live 29/29 + smoke 1/1** (247: 38/38). Biên hẹp nhất theo pass (P3 jlive248): long 8,715 s; a 8,805 s; b 11,867 s; c 12,332 s; d 12,022 s.
- **Flush ≥6 s: ph1 1/34, mọi pha 1/49** (247: 25/43, 32/62) — nhanh đột ngột; chỉ long first (flush 7.195 ms, decode 8.067 ms). Flush max ph1 theo pass: long 7.195, a 5.504, b 2.693, c 2.311, d 2.626 ms. Smoke first 3.546 ms.
- P3 driver: S1 smoke 05:46:02–05:49:04Z; D1 driver 05:49:48–06:27:44Z; khe G1 05:49:04–05:49:48Z (44 s). Marker mtime 05:46:02.788Z; marker xuống trước 06:29:04Z. Toàn bộ harness/mock/A-B/fail-stop của P4 xong trước khi marker lên.

## 7. N11b / re-decode / demux

- **N11b: +2 điểm mới** — c 2,078 s (loadPreClick 0.38), d 1,608 s (loadPreClick 0.64); long 2,62 / a 3,07 / b 1,57 không đủ điều kiện (theo ngưỡng P3).
  - CHUẨN: n 60→**62**, total 191,943→**195,629**, mean 3,199→**3,155**, median 2,559→**2,502**, ĐẠT 53/60→**55/62**.
  - THAM CHIẾU P4: n 64→**66**, total 207,137→**210,823**, median 2,528→**2,500**, ĐẠT 56/64→**58/66**.
  - Danh sách đã sắp xếp khớp từng dòng với P3 final248 (xem §13 mục 6).
- **Re-decode [270,300]: 3/5 nhanh hơn** — long −5.653 ms, a +443 ms, b −755 ms, c −362 ms, d +797 ms; lũy kế 111/145 → **114/150**.
- **Demux >900 ms: 0 mới; pool GIỮ 63**; demux max đợt này 769 ms.

## 8. Drift S2 — tốt hơn hẳn (56 cụm / thô 391 / lọc 387)

- **Nhãn đã sửa (nợ (n)-247 — ĐÓNG):** `scratch/drift248-stats.py` in `overBar(kept,sau-loc)=` và `THO(kept)`; header comment ghi rõ số đếm là trên mẫu đã giữ sau lọc lagging-peak, KHÔNG phải số thô; `longA248-dive-p4.mjs` in `overBar S2 (kept, sau loc lagging-peak — KHONG PHAI so tho)`. Số thô lấy từ analyze (xem dưới). Lỗi nhãn đã có ở 246/247, không để sang 249.
- Clusters: **56** (long 16, a 4, b 7, c 14, d 15; 247: 99).
- Over-bar **thô 391** (long 65, a 31, b 42, c 99, d 154; 247: 674) / **đã lọc (kept) 387** (long 62, a 31, b 41, c 99, d 154; 247: 663). Lọc lagging-peak loại 4 mẫu (long 3, b 1). Smoke thô 85 (FROZEN 82 + MOVING 3).
- Cụm lớn nhất từng pass (script tính): long n=9 @ph 200.4000 (drift −0.585..−0.504); a n=17 @290.5333 (−0.530 const); b n=10 @300.1333 (−0.559); c n=19 @270.1667 (−0.593..−0.511); d n=74 @300.4667/300.4000/300.3667/300.3000 (−0.893..−0.570).
- Cụm tại ph 270.5333: **2 cụm ở pass d** (cum 8 n=11 idxInPass 1665..1675, t 49.549–49.696 ms; cum 9 n=13 idxInPass 1737..1749, t 50.864–51.049 ms). Clamp (i) idx 1791 (t=50.370,5 ms) nằm GIỮA hai cụm theo thời gian, không nằm trong t-range của cụm n=13 (xem §13.3).
- THO med/p90/max (analyze, thô): long FROZEN 0,174/0,415/0,585, MOVING 0,052/0,126/0,652; a FROZEN 0,133/0,333/0,604, MOVING 0,078/0,156/0,548; b FROZEN 0,141/0,381/0,570, MOVING 0,096/0,170/**2,900** (outlier idx 216, ph 295,40, drift +2,900, ctxT 11,822 — **mẫu drift đơn lớn nhất từng ghi**, không clamp/playFalse kèm); c FROZEN 0,137/0,415/0,593, MOVING 0,089/0,170/0,493; d FROZEN 0,144/0,448/0,893, MOVING 0,085/0,170/0,826; smoke FROZEN 0,241/0,481/0,793, MOVING 0,078/0,148/0,556.

## 9. r2p — J15 0/1107 biên 0.318 (lần thứ 13); MISS mới 0; vọt 75 (+1 mới)

- Pool **1.107** rebuild (khớp P3 drule248; xem §13.2 về bug sed đã sửa trước khi chốt số này).
- **J15: 0/1107, biên 0.318 s KHÔNG ĐỔI (lần thứ 13).** J15>15 s: 474 (+5: a #4 16.855, long #1 25.000, #4 18.115, #6 19.855, #7 15.424), phân biệt thật 5 (không đổi).
- J12>12 s: 587 (+7), phân biệt thật 20 (không đổi); **D12 trượt 2/1107 biên 0.391 s** (2 case cũ: 224-a #1 decode-after 12.484 s, thiếu thật 0.484 s; 226-c #7 decode-after 17.497 s, thiếu thật 5.287 s); D15 1/1107; D18 0/1107; H2 0/1107 biên 1.086 s; H3 0/1107 biên 0.639 s; **MISS mới 0** (cả 29 rebuild pass D12/H3/H2).
- **Vọt >2×: 75 cặp** (74 + 1 mới: a #3, 2,258→5,285 s, 2,34×); >3× 7, >4× 2, >7,5× 0, max vẫn 6,61× (213-a #2).

## 10. Sampler v2 — KHÔNG CHẠY; chuỗi BẬT 3 → 0 (ĐỨT)

- Early-rate long+a **1/16 = 6,2% ≤ 15%** (long 1/10, a 0/6) → sampler KHÔNG chạy (chuẩn đứng). Chuỗi BẬT 3 → 0 (ĐỨT — lần OFF đầu tiên kể từ 245).
- Sampler n=0 mẫu ở mọi pass; **không tính được Pearson flush~sampler đợt này** (không có dữ liệu mới minh oan/buộc tội).
- Flush nhanh đột ngột (ph1 1/34) xảy ra cùng đợt sampler OFF + bundle mới `7ohiJXov` — cả ba cùng đổi, **không kết luận nhân quả**; theo dõi đợt 249.

## 11. RMS=0 / PFR

- **RMS=0 (A): pass b 1 mẫu idx 215** (t=20331 ms, ctxT=11,741, ph=297,4, loaded=1, c.rb=0 — KHÔNG ở biên 270.5333, không liên quan guard; mẫu đơn ≈10 ms). long/a/c/d/smoke 0. Chuỗi driver 5-pass **1 → 0 (ĐỨT)**; chuỗi 6-pass GIỮ 0. (B) chuỗi ≥3 = 0.
- P3 `extract248-out.txt` vẫn còn lỗi in ("1 mau idx=[]" cho b); idx đúng có trong `final248-out.txt` và P4 đã xác minh trực tiếp từ JSON (xem §13 mục 9).
- **PFR 0/261** (255 + 6 loads). Records tổng 37.929 (driver 34.803 + smoke 3.126).

## 12. Batch — tsc ×2 rc=0, vite rc=0, parity-test PASS 40, wide 20/20

- Sau GO (DECODE đóng 06:27:44Z; P2 GO 06:28:48Z; P4 batch bắt đầu ~06:29Z, gate-check CLEAN trước mỗi lệnh): tsc-fromroot rc=0 06:30:42Z; tsc-appsweb rc=0 06:32:18Z; vite rc=0 06:32:58Z → bundle `index-7ohiJXov.js`, 1.796.996 B, md5 `deb42152337008d1d65f1d74db8fe52e`; parity-test PASS 40 test rc=0 06:33:14Z; wide KET HOP 20/20 | band 20/20 | WIDE 20/20 rc=0 06:33:24Z (non-m12 band-only 70/70; −12 maxAM=0.240 max|errSt|=0.030 max|errStWide|=0.030). Log `scratch/batch248-progress.log`. Tất cả attempt 1.
- **Câu chuyện bundle (xác minh 3 luồng độc lập):** P3 build `index-D10gJnzY.js` (1.796.527 B, md5 `183734b1710eb9ed532f2a5bd5418ddf`) 05:39:58–05:41:02Z; P1-248 sửa `stabilizePreview.ts` 05:41:20Z và build lại dist 05:43Z → `index-7ohiJXov.js` (1.796.996 B, md5 `deb42152337008d1d65f1d74db8fe52e`) — bundle đo được (bundleBefore=bundleAfter=`7ohiJXov` trong cả 6 JSON, boot #207). P4 build lại 06:32Z ra cùng file + md5; P3 xác minh độc lập cùng md5 06:38Z; **P2 build lại 06:50:22–06:50:34Z cũng byte-identical `deb42152`** (§1 P2-248). `dist/` KHÔNG stage; `reverseAudioWiring.ts` KHÔNG re-stage (md5 không đổi từ 243).

## 13. Đối chiếu P3 — 17/17 KHỚP

### 13.1 Bảng đối chiếu (ánh xạ bảng 247)

| # | Mục | P3 | P4 (độc lập) | Kết luận |
|---|---|---|---|---|
| 1 | analyze | 182.709 B | 182.709 B, sorted-diff 0 dòng | KHỚP (byte-identical) |
| 2 | clamp-scan | md5 `3fd74846ed41156cc803017964befe92` | cùng md5 | KHỚP (byte-identical) |
| 3 | r2p/drule | D12 2/1107, D15 1/1107, D18 0/1107, J-max 0/1107 biên 0.318, H2 0/1107 biên 1.086, H3 0/1107 biên 0.639, MISS 0, vọt 75/1 mới | giống hệt (sau khi sửa bug §13.2) | KHỚP |
| 4 | J live | 29/29 + smoke 1/1 | 29/29 + smoke 1/1 | KHỚP |
| 5 | Flush | ph1 1/34, mọi pha 1/49 + pool medians | giống hệt | KHỚP |
| 6 | N11b | n=62, median 2,502, mean 3,155, ĐẠT 55/62, +2 (c/d) | giống hệt, danh sách đã sắp xếp khớp từng dòng | KHỚP |
| 7 | Re-decode | 3/5 nhanh hơn, lũy kế 114/150 | giống hệt | KHỚP |
| 8 | Demux >900 ms | 0 mới, pool 63 | giống hệt | KHỚP |
| 9 | RMS=0 (A) | b 1 mẫu idx 215; extract còn lỗi in "idx=[]" | P4 xác minh idx 215 trực tiếp từ JSON | KHỚP |
| 10 | PFR | 0/261 | 0/261 | KHỚP |
| 11 | pf/playOk/replay | 260 (ph1 215, ph2 45) | giống hệt về số; xem §13.3 (lỗi prose §7.1) | KHỚP (số) |
| 12 | Drift clusters | 56 + lớn nhất 5/5 pass | giống hệt về số; xem §13.3 (lỗi prose §10) | KHỚP (số) |
| 13 | Drift over-bar | thô 391 / lọc 387 | giống hệt (P3 §10 lấy thô 391 làm headline, lọc 387 ghi chú) | KHỚP |
| 14 | Sampler | early-rate 6,2% → KHÔNG chạy; chuỗi 3→0 | giống hệt; n=0 mẫu | KHỚP |
| 15 | holdMax countersEnd | long 2,720 / a 2,139 / b 1,341 / c 1,890 / d 3,010 / smoke 3,349 | giống hệt | KHỚP |
| 16 | Quét DECODE | S1 6 file, D1 3 event, tổng 8 file riêng biệt, repo-1 0 | P4 quét độc lập: S1 6, D1 3, tổng 8, repo-1 0 (xem §14) | KHỚP |
| 17 | Reboot | #206→#207 05:26:19Z, lần 26, #206 sống 6.909 s | giống hệt (btime/boot_id xác minh trực tiếp) | KHỚP |

### 13.2 Lỗi script của chính P4 — ĐÃ SỬA (không ảnh hưởng số chốt)

- `r2p248-p4.py`: sed 247→248 làm rơi dòng glob round247 (danh sách nhảy 246→248) → pool 1069 lần chạy đầu. Phát hiện khi đối chiếu với P3 drule248, thêm lại dòng round247, chạy lại 06:37:42Z → pool **1107**, khớp P3. Bài học: sau sed đổi round, kiểm tra trực tiếp các tuple/glob liệt kê từng round, đừng tin range.
- Cùng họ bug: P3 `flush-pool248.py` thiếu 247 trong tuple (P3 tự phát hiện + sửa, chạy lại: files 180 / rebuild n=1.023 / demux 63).

### 13.3 Hai lỗi prose trong LIMITS của P3 (số liệu vẫn khớp)

1. **P3 §7.1** ghi replay split "(ph1 239 / ph2 21)" — **SAI**; đúng là **(ph1 215 / ph2 45)** (P3 §12 ghi đúng; P4 đếm độc lập từ `replay248-p4-out.txt` + `pf248-out.txt` khớp 215/45; 239 là số ph1 của đợt 247). Tổng cả hai chỗ đều 260.
2. **P3 §10** ghi "1 cụm tại ph 270,5333 (pass d: n=13)" — **SAI**; đúng là **2 cụm** (cum 8 n=11 + cum 9 n=13) — cả dive log của P3 (`longA248-dive-d.log`) lẫn output dive của P4 đều cho 2 cụm. Clamp (i) idx 1791 (t=50.370,5 ms) nằm giữa hai cụm theo thời gian, không nằm trong t-range của cụm n=13 (50.864–51.049 ms).

### 13.4 P1-248 / P2-248 (đã nộp lúc P4 viết)

- **P2-248** (`PHASE9_ROUND248_P2_LIMITS.md`, 58.414 B, 06:55Z): tone **0/56 ĐẠT** (max 0,047372 dB; chuỗi 2→3); vid **0/28 ĐẠT** (max 0,062638 dB); cửa sổ đầu vid SẠCH LẠI 4/4; volkey A **2/4** (run 2: 0,333 dB VƯỢT; run 3: 0,344 dB VƯỢT; cùng cửa sổ [1,2) L — nhiễu có hệ thống gián đoạn, không phải hồi quy bundle) — **F-248-P2-2 ĐỀ XUẤT, parent quyết**; volkey B ĐẠT; F-243-P2-1 VẪN ĐÓNG (lần 5); đồng hồ **THEO DÕI** (1/2 pass yên 4/4: q5 2/4, q7 4/4); (A) cơ chế ĐẠT lần 11; **F-248-P2-1 (P2 TỰ BÁO): volkey run 1 attempt 1 lọt cửa DECODE S1** (file `volkey248-preview-run1-crosscheck.json` birth+mtime 05:46:29Z — khớp quét DECODE §14); F-242-P2-3 GIỮ; P2 build lại 06:50:22–06:50:34Z → byte-identical `deb42152`.
- **P1-248** (`PHASE9_ROUND248_P1_LIMITS.md`, 27.567 B): validity gate hoạt động (run 1 20/20 hợp lệ; run 2 18/20 — **2 INVALID bắt được** stab15-t1/t2, tracked=1); MAE đa thời điểm pooled: stab10 **18,82**, stab15 19,16, stab21 21,64, bal 16,91 — **mục tiêu ≤15 KHÔNG ĐẠT**; MAE tĩnh GIỮ 2,29; **sàn zoom+shift 3,47 (KHÔNG phải 6,71)** — số 6,71 của 247 là do lưới tìm thô; lệch pha nhân quả trễ **6–8 frame (200–267 ms)** so với có tâm, corr 0,92–0,97; FPS stab/off **0,56×/0,64× (KHÔNG ĐẠT ≥1,00×; 247: 0,77×)** — tracking chiếm 65% chi phí thêm của stab; denoise/deint khớp, comb/deint-d05 5,9243 vs 6,4009 (bob field lật 0→1, không hồi quy); test 15/15 + 10/10 + 14/14 + 5/5 (mới); tsc 0 lỗi; vite PASS; click-test 8/8; **F-248-P1-1 (TỰ BÁO, 3 file trong cửa DECODE) + F-248-P1-2 (TỰ BÁO, 2 file trong cửa W1 — `| tail -1` làm mất exit code gate-check)**.
- **T4-248: CHƯA NỘP lúc P4 viết (07:10Z).** P4 quan sát: W1-ACTIVE lên 06:59:25Z (attempt1-e6adf81d), xuống trước 07:09:33Z (~10 phút). Cửa W1 toàn đợt do T4 báo; P4 không phán thay.

### 13.5 Các luồng khác (theo P3 §15, lúc ~06:44Z — T10/parent quyết FINAL)

- **T01-248** (33.104 B): survey #206 5/12 (không đủ — tiền đề brief sai, #206 đã chết, journal/wtmp/dpkg.log reset về #207) + #207 12/12; GAP §175 append 05:45Z (1.892.483 B / `d4d7cb17`, 3.225 dòng).
- **T5-248** (31.989 B): Replay #206 = FULL (đề xuất; chuỗi 1→2 nếu chấp nhận); pin-cuối #206 = KĐDK (đề xuất); E-247 lần ghìm #10 trên #206 (đề xuất); Fold GIỮ #17; T5 tự báo 0 vi phạm DECODE/W1.
- **T7-248** (26.864 B): **CA #80 = run be881850 — CHƯA PHÁN**; **OUTAGE #22 đề xuất** (gap max 2.684,817 s > 1.900 s, 04:50:51Z→05:35:36Z, chứa reboot #207, trong cửa sổ ĐẦY ĐỦ của đợt 247) — tổng 21→22 nếu chấp nhận.
- **T56-248** (23.617 B): POSTBOOT #207 = PASS (đề xuất, lần thứ 3 liên tiếp); **STALE đính chính — số thật là 20, không phải 21** ((g)-247 đếm trùng orphan T8-247 03:29:27Z, đã đếm trong 19→20); prune 117: 0 ứng viên, 0 xóa, queue 60→60, backlog GIỮ 35; 0 cửa W1 quan sát được tới lúc T56 đóng cờ.
- T2/T8/T9 chưa nộp lúc P3 viết (~06:44Z); P4 không dùng số của luồng khác làm nguồn quyết.

## 14. Gate / quét DECODE độc lập (P4)

- **Cửa P3 (§13.1):** S1 smoke 05:46:02–05:49:04Z; D1 driver 05:49:48–06:27:44Z; khe G1 05:49:04–05:49:48Z (44 s).
- **Phương pháp P4:** `find -newermt` theo từng cửa trên toàn bộ `hidden_files` + `repo-1/docs` + `repo-1/apps/web/src` + `repo-1/benchmarks` + `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`, loại trừ `round248-p3`; quét birth-time bằng `stat -c %w` trên 1.101 file round248-* sửa sau 05:30Z (lưu ý: `find -printf %w` không hoạt động trên máy này — in literal "%w").
- **S1 — 6 file:** P2 `round248-p2/volkey248-preview-run1-crosscheck.json` (birth+mtime 05:46:29Z); T4 `round248-t4/blockers-ps-2.txt` + `blockers-list-2.txt` (birth+mtime 05:46:02.590/.592Z — cùng giây marker lên, trước/sau không phân biệt được ở độ chính xác giây); P1 `round248-p1/exp-floor248.py` (birth 05:46:05Z, mtime 05:49:44Z trong G1); P1 `round248-p1/probe-248-p1-parity.mjs` (birth 05:48:29Z, mtime 05:51:22Z trong D1); P1 `round248-p1/compare-248-p1.mjs` (birth 05:48:29Z, mtime 06:28:03Z sau D1).
- **D1 — 3 event:** P1 `probe-248-p1-parity.mjs` mtime 05:51:22Z (cùng file, sinh trong S1); T01 `round248-t01/wait-gate-and-submit248.py` mtime 05:50:37Z (birth 05:49:36Z trong G1); T01 `round248-t01/wait-gate-and-submit248.log` birth 05:51:03Z (mtime 06:27:45Z, 1 s sau khi D1 đóng).
- **Tổng: 8 file riêng biệt (P2×1, T4×2, P1×3, T01×2); repo-1: 0 file; round248-p4 tự thân: 0 file** trong S1/D1 (harness/mock/A-B/fail-stop xong 05:40–05:44Z, trước S1; batch + phân tích chạy sau D1 đóng).
- **P4 KHÔNG gán số F** cho 8 file này (T10/parent phán, tiền lệ 241–247). P1 tự báo F-248-P1-1 (3 file DECODE); P2 tự báo F-248-P2-1 (volkey run 1 attempt 1).
- **W1:** P4 không quan sát thấy cửa W1 nào trong lúc làm việc chính (gate kiểm liên tục sạch trừ DECODE); W1-ACTIVE lên 06:59:25Z (sau khi P4 xong batch/phân tích), xuống trước 07:09:33Z. T4 chưa nộp — T10/parent xác nhận W1 toàn đợt. Gate-check trước mỗi lần ghi của P4 đều CLEAN (xem §16).

## 15. F-numbers / nợ

- **F-240-P4-1 (fail-stop): VẪN GIỮ** (§3). **P4 không phát sinh F mới đợt này.**
- **Nợ đứng:**
  - N2a GIỮ CHƯA lần 50 (55/56 ×3, số bit-identical) — nợ điều tra giới hạn harness vẫn mở.
  - Clamp (i) tái diễn 1 lần (chuỗi 243–248: 2, 2, 0, 1, 0, 1) — theo dõi.
  - RMS=0 (A) b 1 mẫu idx 215 — chuỗi driver 1 → 0 (ĐỨT); mẫu drift đơn +2,900 (b idx 216) lớn nhất từng ghi, không clamp/playFalse kèm — theo dõi.
  - Flush nhanh đột ngột (ph1 1/34) — nguyên nhân chưa xác định; theo dõi đợt 249 (sampler OFF + bundle mới cùng đổi).
  - Drift-stats nhãn (n)-247: **ĐÓNG đợt này** (§8).
  - Warmup ≥300 GIỮ (parent §14.2-247 (k)); đồng hồ WATCH (P2-248: THEO DÕI).
  - Volkey A F-248-P2-2 chờ parent quyết; F-248-P1-1/F-248-P1-2/F-248-P2-1 chờ parent/T10 phán.
  - (m) cho T2/T5/T9/T01-248: (m) #206 FINAL, ENOSPC #206 FINAL, Replay #206 + pin #206, POSTBOOT #207, marker 136→?, CA #80, OUTAGE #22, STALE neo 20.

## 16. Evidence / giao phẩm

- **Kit:** `workspace/goals/capcut-clone-video-editor/hidden_files/round248-p4/` (báo cáo ở top; `scratch/` chứa script + log + output phân tích).
- **Gate-check:** `scratch/check-gate248.sh` (7 marker: 3 W1 + 4 DECODE) + `scratch/gate-run248.sh`, `scratch/run-parity248.sh`, `scratch/wait-batch248.sh`. Gate-check CLEAN trước mọi lần ghi: kit 05:39:43Z; script 05:40:08Z; harness run 1/2/3 05:41–05:44Z; mock/A-B/fail-stop 05:43–05:44Z; batch 06:29–06:33Z; phân tích 06:34–06:38Z; LIMITS này 07:10:03Z.
- **Harness:** `parity248-report-run{1,2,3}.json` (101.917 B mỗi run; md5 run 1 `0c9a219aed52878f9373abaa10781b68`, run 2 `dac4fe3af30baba32a2b32c43d010fcf`, run 3 `5e1b8a4629912fc85c10909ce9c911bb`).
- **Guard:** `scratch/playfalse248-out.txt` (1.786 B), `scratch/playfalse-ab248-p4-out.txt` (2.032 B), `scratch/failstop248-test.log` (210 B).
- **Phân tích P4 (scratch/):** `analyze248-p4-out.txt` 182.709 B; `phase248-p4-out.txt` 2.916 B; `n11b248-p4-out.txt` 4.115 B; `replay248-p4-out.txt` 734 B; `drift248-p4-out.txt` 353 B; `drift248-stats-out.txt` 1.495 B (nhãn mới); `early-rate248-p4-out.txt` 139 B; `r2p248-p4-out.txt` 253.916 B; `clamp-scan248-p4-out.txt` 8.566 B; `longA248-normal-{long,a,b,c,d}-clusters.txt` (dive ×5, tổng 2.354.612 B).
- **Bản sao output P3 (scratch/p3-*248-out.txt):** analyze, clamp-scan, drule, extract, final, flush-pool, jlive, pf, r2p.
- **Repo scripts (stage):** `scripts/parity248-run.mjs`, `scripts/parity248-run-test.mjs`, `scripts/playfalse248-run.mjs`, `scripts/playfalse-trigger248.test.ts` (copy từ 247, sed 247→248).
- **Batch:** `scratch/batch248-progress.log`; bundle `apps/web/dist/assets/index-7ohiJXov.js` 1.796.996 B / `deb42152337008d1d65f1d74db8fe52e` (KHÔNG stage dist).
- **Tham chiếu:** `docs/PHASE9_ROUND247_P4_LIMITS.md` (40.917 B / `34b1d556`); `docs/PHASE9_ROUND248_P3_LIMITS.md` (45.083 B, viết 06:46Z); `docs/PHASE9_ROUND248_P2_LIMITS.md` (58.414 B, 06:55Z); `docs/PHASE9_ROUND248_P1_LIMITS.md` (27.567 B); aggregate `docs/PHASE9_ROUND247_LIMITS.md` (67.431 B / `3014ee52`).

## 17. Phụ lục — reboot #206→#207

- #206 sống 6.909 s; chết 05:26:19Z 07/12/2026; #207 lên cùng lúc (btime 1796621179, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93`); lần reboot thứ 26 liên tiếp; 9m32s trước khi mở đợt 248; không mất dữ liệu phán xét nào của P4 (harness chạy sau reboot, trên #207). Không reboot mới trong đợt (btime kiểm lại 06:50Z không đổi).
