# PHASE9_ROUND249_P4_LIMITS.md — P4-249: Harness N2a + đối chiếu P3 (Editing Core)

**Đợt:** 249 = đợt thứ 57 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT, 0 file). Mở lượt cron 15:35:51 +07 07/12/2026 (08:35:51Z); hạn cờ ~10:35Z; hạn cứng 11:35:51Z (18:35:51 +07). Repo: `~/workspace/repo-1`. **KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder — mọi claim có số đo thật.**
**Neo ADOPTED (§14.2-248 bản parent thật):** aggregate `docs/PHASE9_ROUND248_LIMITS.md` 109.300 B / md5 `a1ce72bd`; r248 = 13/37/37/34; chờ push 204–248 = 558/2.675/2.525/2.483; đợt sạch #31; (q) parent-248 = 31.
**Boot:** mở trên #208 (btime 1796629185, boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3`); reboot #207→#208 lúc 07:39:45Z, lần 27 liên tiếp, 56m06s TRƯỚC khi mở đợt; #207 sống 8.006 s; không reboot mới trong đợt (kiểm lại 09:47Z, btime không đổi).

## 0. Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN

- Harness N2a lần 51: 55/56 ×3 (chỉ N2a rớt, số bit-identical 3 run) — **GIỮ CHƯA**.
- Guard (A): mock + A/B rc=0 (21/21 ✓); driver **1 clamp (i) TÁI DIỄN đợt thứ 2 liên tiếp** (c ph2 idx 6658, ph 270,5); playFalse 0; (A) GIỮ.
- Đối chiếu P3: **17/17 KHỚP** (số liệu; 1 lỗi prose của P3 ở §7.3 — không phải lệch số).
- Batch: tsc ×2 rc=0, vite rc=0, parity-test PASS 40, wide KET HOP 20/20 | band 20/20 | WIDE 20/20; bundle `index-D12CiP6r.js` 1.800.364 B / md5 `7c94716b…` (byte-identical với build của P1-249 lúc 09:29:04Z).
- Sampler v2 **KHÔNG CHẠY** (early-rate 0/16 = 0,0% ≤ 15%); chuỗi BẬT 0 GIỮ 0 (tắt đợt thứ 2 liên tiếp).
- RMS=0 (A): **0 mẫu CẢ 6 PASS — lần đầu sạch cả 6 kể từ 244**; chuỗi 5-pass-driver 0 → 1 (HỒI PHỤC), toàn-6-pass 0 → 1 (tính lại từ 1).
- N11b: +1 điểm (c 1,688 s); n 62→63, median 2,502→2,475, ĐẠT 55/62→56/63.
- Flush ≥6 s: ph1 0/34, mọi pha 0/49 (248: 1/34, 1/49) — nhanh hơn nữa.
- Drift S2 **TỆ HƠN** (63 cụm / 469 thô / 467 lọc, từ 56/391/387).
- PFR 0/267. F-240-P4-1 fail-stop VẪN GIỮ.
- P1/P2/T4/T8/T9-249 chưa nộp lúc P4 viết (xem §13.4); T4 chưa nộp nên W1 toàn đợt do T4/T10 xác nhận sau.

## 1. Harness N2a — lần 51: 55/56 ×3, chỉ N2a rớt (GIỮ CHƯA)

- Script: `scripts/parity249-run.mjs` (+ `scripts/parity249-run-test.mjs`, copy từ 248, sed 248→249, gate CLEAN 08:39:52Z).
- Run 1: sinh 08:41:17Z, md5 `61b0b806d6598b887f2db4d8ab914a88`, 101.918 B; run 2: sinh 08:43:00Z, md5 `32b1ada11c6c834d9d09c15a1f53345c`, 101.918 B; run 3: sinh 08:44:35Z, md5 `07799ec103a74e8cccf1f447ced55a20`, 101.918 B. Tất cả attempt 1, rc=1 (như kỳ vọng — N2a rớt), không abort, không reboot can thiệp (cả 3 run chạy trên #208, trước cửa DECODE S1 08:46:05Z).
- Số đo **bit-identical cả 3 run** (nên N2a GIỮ CHƯA lần 51): worstErr 0.39800236722239146 st, worstAM 0.533859756390392, worstSB 0.16009137668798298 — giống hệt số đợt 248.
  - +12 889 Hz: err +0.176 st, AM 0.453; −12 215 Hz: err −0.398 st, AM 0.525; +7 663.4785796780179 Hz: err +0.111 st; −7 289.56533754218526 Hz: err −0.243 st.
- Báo cáo: `round249-p4/parity249-report-run{1,2,3}.json` (+ bản copy theo attempt).
- 51 lần liên tiếp chỉ N2a rớt 55/56 ×3 — không phải nhiễu chạy (số đo bit-identical), là giới hạn của harness hiện tại; nợ điều tra vẫn mở (xem §15).

## 2. Boot #208 — xác minh độc lập

- `grep btime /proc/stat` = 1796629185; `cat /proc/sys/kernel/random/boot_id` = `2f550321-ce94-4ef7-8f3d-235fe862b5a3`; `who -b` Dec 7 07:39. Reboot #207→#208 lúc 07:39:45Z, lần 27 liên tiếp, 56m06s trước khi mở đợt; #207 sống 8.006 s (T01/T5/T56/T7-249 đồng thuận). Kiểm lại 09:47Z: btime vẫn 1796629185 — **không reboot mới trong đợt 249**. P3 §13.2 + T01 §4 đồng thuận (xem §13 mục 17).
- P3 driver chạy trên #208; tất cả 6 JSON probe ghi `boot #208`, `bundleBefore = bundleAfter = 7ohiJXov`.

## 3. Fail-stop F-240-P4-1 — VẪN GIỮ

- Test fake marker trong `/tmp/failstop249-test/`: 3× BLOCKED precheck → `FAIL-STOP: tsc249-fromroot rc=3`. Log `scratch/failstop249-test.log` 210 B (cùng kích thước 247/248). F-240-P4-1 VẪN GIỮ — fail-stop hoạt động đúng: khi marker giả tồn tại, tsc bị chặn trước khi chạy.

## 4. Guard (A) — mock + A/B: rc=0, 21/21 ✓

- Script: `scripts/playfalse249-run.mjs`, `scripts/playfalse-trigger249.test.ts` (copy từ 248, sed 248→249).
- **Mock rc=0:** fingerprint fired ctxT=15.38, ph=270.6 (pc=1 po=31 hlr=1 pf=0); trigger n=89, outsideBy=170, window [240.6, 270.6], base 30040; negative control hlr delta 7, pf 0; unit control playSegment(29870)=false, (30040)=true. Log `scratch/playfalse249-out.txt` 2.229 B (lớn hơn 1.786 B đợt 248 do gồm thêm dòng GATE header của gate-run249 — nội dung mock giống hệt 248, chỉ khác lastDecodeMs 4.580 vs 4.565).
- **A/B rc=0: 21/21 ✓, 0 fail.** FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, hits=0, clamps=1, replays=2; NOFIX loop1 pf=1 hbr=1 po=1 pc=1 hlr=0, hits=1. P3 scenarios A/B/C 3/3 PASS trong cùng log. Log `scratch/playfalse-ab249-p4-out.txt` 2.520 B (lớn hơn 2.032 B đợt 248 do gồm thêm dòng GATE header — nội dung A/B giống hệt 248 trừ số đợt trong 2 dòng tiêu đề).
- **Guard source KHÔNG ĐỔI:** `apps/web/src/lib/reverseAudioWiring.ts` md5 `5ebec720ac1cd1100f817d99a201294a` (không đổi kể từ 243) — không re-stage.

## 5. Guard (A) trong driver — 1 clamp (i) TÁI DIỄN đợt thứ 2 liên tiếp; playFalse 0

- **Clamp (i): 1 lần** — pass c ph2 idx 6658, t=158.323,2 ms, ctxT=122,07020408163265, ph=270,5, dpc=+1 dhlr=+1 dpo=+1 dpf=+0 dhbr=+0 drb=+0 (rb 7→7), rms 0,3104→0,3042. Rebuild gần nhất trước đó idx 6634 (windowRebuilds 6→7), ctxT 121,783 — chỉ 0,287 s ctx trước sự kiện, trong guard tươi ≤3 s. Chuỗi clamp (i) theo đợt: 243: 2, 244: 2, 245: 0, 246: 1, 247: 0, 248: 1, **249: 1**.
- **playFalse 0** mọi nơi (6 pass × 2 pha); tổng lũy kế đợt 231–249 GIỮ 13.
- playClamped Δ **69** (ph1 34, ph2 26, smoke 9): long 11 (4+7), a 11 (7+4), b 14 (8+6), c 14 (7+7), d 10 (8+2), smoke 9 (6+3). 61 sự kiện (8 sự kiện +2: a ph1 idx 143/146, b ph1 idx 142/145 + ph2 idx 5026, c ph1 idx 160 + ph2 idx 4983, long ph2 idx 7804); 59 mép trên 300,2–300,5 (iii) + 1 KHAC mép trên (a ph1 idx 149 @300,1667) + 1 (i). Chữ ký counter của (i): dpc=+1 ĐI KÈM dhlr=+1, dpo=+1, dpf=+0, dhbr=+0, ph ≤270,6 — chỉ có thể là nhánh C3-LOOP (i) (xem §13.3 về nhãn script KHAC + lỗi prose §7.3 của P3).
- Replay ph≤270.6: **324** (ph1 266, ph2 58): long 91 (83+8), a 46 (37+9), b 58 (49+9), c 58 (45+13), d 56 (46+10), smoke 15 (6+9). (248: 260 = 215+45.)
- **(A) GIỮ** làm lệ đứng (P3 §14: cơ chế ĐẠT lần 12; đồng hồ CHỜ P2-249 — P2 chưa nộp lúc P4 viết).

## 6. Bảng 6 pass (driver long/a/b/c/d + smoke)

| pass | records (ph1+ph2) | playOk Δ ph1 / ph2 | playClamped Δ | replay ≤270.6 | J live | first decode ph1 | first-sound idx | holdMax (s) |
|---|---|---|---|---|---|---|---|---|
| long | 9.915 (7.546+2.369) | 412 / 126 | 11 (4+7) | 91 (83+8) | 9/9 | 2,357 ms | 152 | 1,980 |
| a | 7.081 (4.598+2.483) | 240 / 121 | 11 (7+4) | 46 (37+9) | 5/5 | 2,201 ms | 143 | 1,672 |
| b | 7.439 (4.803+2.636) | 263 / 129 | 14 (8+6) | 58 (49+9) | 5/5 | 1,739 ms | 89 | 1,530 |
| c | 7.300 (4.742+2.558) | 256 / 134 | 14 (7+7) | 58 (45+13) | 5/5 | 1,688 ms | 160 | 1,866 |
| d | 6.995 (4.469+2.526) | 256 / 124 | 10 (8+2) | 56 (46+10) | 5/5 | 2,030 ms | 162 | 2,711 |
| smoke | 3.474 (1.572+1.902) | 101 / 117 | 9 (6+3) | 15 (6+9) | 2/2 | 4,083 ms | 210 | 2,470 |
| **tổng** | **42.204** (driver 38.730 + smoke 3.474) | **1.427 / 634** | **69** | **324** | **29/29 + 2/2** | | | |

- **J live 29/29 + smoke 2/2** (248: 29/29 + smoke 1/1 — smoke đợt này 2 rebuild ph1 thay vì 1). Biên hẹp nhất theo pass (P3 jlive249): long 9,882 s; a 11,403 s; b 11,908 s; c 12,267 s; d 12,795 s.
- **Flush ≥6 s: ph1 0/34, mọi pha 0/49** (248: 1/34, 1/49) — nhanh hơn nữa; không decode nào chạm ≥6 s. Flush max ph1 theo pass: long 4,613, a 3,166, b 2,666, c 2,205, d 1,674 ms. Smoke first 3,480 ms.
- P3 driver: S1 smoke 08:46:05–08:49:07Z; D1 driver 08:49:12–09:25:50Z; khe G1 08:49:07–08:49:12Z (5 s). Marker lên 08:46:05Z; driver kết thúc 09:25:50Z (MARKER DECODE-MEASURING GO trong `driver-249.log`). Toàn bộ harness/mock/A-B/fail-stop của P4 xong trước khi marker lên (muộn nhất: fail-stop log 08:46:02,620Z — 2,4 s trước S1).
- **Quy ước holdMax (đính chính P3 §12.1, P4 áp dụng):** holdMax lấy từ countersEnd JSON (cả 2 pha) — số CHUẨN; số `holdMaxSec cuối` trong analyze chỉ là ph1-only (b 1,460 / c 1,739 / d 1,860 — thấp hơn countersEnd). Lưu ý: số holdMax P4-248 trích từ analyze cũng là ph1-only (248 trùng cờ ph1-max = toàn-cục-max nên không lệch).

## 7. N11b / re-decode / demux

- **N11b: +1 điểm mới** — c 1,688 s (loadPreClick 0,21); long 2,357 / a 2,201 / b 1,739 / d 2,030 không đủ điều kiện (loadPreClick vượt ngưỡng — xem dưới).
  - CHUẨN: n 62→**63**, total 195,629→**197,317**, mean 3,155→**3,132**, median 2,502→**2,475**, ĐẠT 55/62→**56/63**.
  - THAM CHIẾU P4: n 66→**67**, total 210,823→**212,511**, median 2,500→**2,475**, ĐẠT 58/66→**59/67**.
  - Chỉ c đủ điều kiện (first decode 1,688 s, loadPreClick 0,21); long/a/b/d không đủ (loadPreClick 3,35/2,51/2,08/1,54 — vượt ngưỡng 1,2).
  - Danh sách đã sắp xếp khớp từng dòng với P3 final249 (xem §13 mục 6).
- **Re-decode [270,300]: 3/5 nhanh hơn** — long −737 ms, a −404 ms, b −325 ms, c +211 ms, d +624 ms; lũy kế 114/150 → **117/155**.
- **Demux >900 ms: 0 mới; pool GIỮ 63**; demux max đợt này 753 ms (smoke ph2 rebuild; tính độc lập từ decodeEnds JSON).

## 8. Drift S2 — tệ hơn (63 cụm / thô 469 / lọc 467)

- **Nhãn đã sửa từ 248 — GIỮ:** `scratch/drift249-stats.py` in `overBar(kept,sau-loc)=` và `THO(kept)`; header comment ghi rõ số đếm là trên mẫu đã giữ sau lọc lagging-peak, KHÔNG phải số thô; `longA249-dive-p4.mjs` in `overBar S2 (kept, sau loc lagging-peak — KHONG PHAI so tho)`. Số thô lấy từ analyze (xem dưới).
- Clusters: **63** (long 24, a 11, b 13, c 4, d 11; 248: 56).
- Over-bar **thô 469** (long 125, a 47, b 161, c 52, d 84; 248: 391) / **đã lọc (kept) 467** (long 125, a 47, b 161, c 50, d 84; 248: 387). Lọc lagging-peak loại 2 mẫu (cả 2 ở c). Smoke thô 40 (FROZEN 39 + MOVING 1).
- Cụm lớn nhất từng pass (script tính): long n=15 @ph 270,0000 (drift −0,585..−0,504); a n=9 @290,5333 (−0,530 hằng số); b n=56 @300,5333/300,5000/300,4333/300,3667/300,3333 (−0,926..−0,519); c n=17 @290,6000 (−0,596..−0,515); d n=17 @290,6000 (−0,596..−0,515).
- Cụm tại ph 270,5333/270,5: **KHÔNG có cụm nào** — dive chỉ phân tích ph1 mà sự kiện clamp (i) đợt này nằm ở c PH2 (idx 6658), nên không xuất hiện trong clusters (248: có 1 cụm tại 270,5333, pass d ph1, kèm clamp (i) idx 1791).
- THO med/p90/max (analyze, thô): long FROZEN 0,156/0,396/0,585, MOVING 0,085/0,167/0,504; a FROZEN 0,137/0,363/0,570, MOVING 0,096/0,170/0,493; b FROZEN 0,144/0,400/0,926, MOVING 0,104/0,185/0,778; c FROZEN 0,133/0,333/0,596, MOVING 0,096/0,178/**1,504** (outlier idx 200, ph 297,43, drift +1,504, ctxT 8,812, peakHz 2713 — **mẫu drift đơn lớn thứ hai từng ghi**, sau b 2,900 đợt 248; không clamp/playFalse kèm); d FROZEN 0,156/0,381/0,604, MOVING 0,104/0,189/0,493; smoke FROZEN 0,256/0,463/0,604, MOVING 0,085/0,156/0,526.

## 9. r2p — J15 0/1136 biên 0,318 (lần thứ 14); MISS mới 0; vọt 76 (+1 mới)

- Pool **1.136** rebuild (1107 + 29 đợt 249; khớp P3 drule249; xem §13.2 về bug sed đã sửa TRƯỚC khi chạy).
- **J15: 0/1136, biên 0,318 s KHÔNG ĐỔI (lần thứ 14).** J15>15 s: 475 (+1), phân biệt thật 5 (không đổi).
- J12>12 s: 588 (+1), phân biệt thật 20 (không đổi); **D12 trượt 2/1136 biên 0,391 s** (2 case cũ: 224-a #1 decode-after 12,484 s, thiếu thật 0,484 s; 226-c #7 decode-after 17,497 s, thiếu thật 5,287 s); D15 1/1136; D18 0/1136; H2 0/1136 biên 1,086 s; H3 0/1136 biên 0,639 s; **MISS mới 0** (cả 29 rebuild pass D12/H3/H2 — P3 drule249: "tong rebuild moi dot 249: 29", mọi dòng "du ca 3").
- **Vọt >2×: 76 cặp** (75 + 1 mới: a #5, 1,663→3,597 s, 2,16×); >3× 7, >4× 2, >7,5× 0, max vẫn 6,61× (213-a #2).

## 10. Sampler v2 — KHÔNG CHẠY; chuỗi BẬT 0 GIỮ 0 (tắt đợt thứ 2 liên tiếp)

- Early-rate long+a **0/16 = 0,0% ≤ 15%** (long 0/10, a 0/6) → sampler KHÔNG chạy (chuẩn đứng). Chuỗi BẬT 0 GIỮ 0 (đã đứt ở 248; tắt đợt thứ 2 liên tiếp).
- Sampler n=0 mẫu ở mọi pass; **không tính được Pearson flush~sampler đợt này** (không có dữ liệu mới minh oan/buộc tội).
- Flush nhanh đợt thứ 2 liên tiếp (ph1 0/34) xảy ra cùng lúc sampler TẮT + bundle đo KHÔNG ĐỔI (`7ohiJXov` — cùng bundle với 248) — bundle đã loại khỏi danh sách nghi phạm; còn lại điều kiện đo và sampler tắt, **không kết luận nhân quả**; theo dõi đợt 250 (xem §5 P3-249).

## 11. RMS=0 / PFR

- **RMS=0 (A): 0 mẫu CẢ 6 PASS** (driver + smoke) — lần đầu sạch cả 6 kể từ 244. Tiếng đầu idx: long 152, a 143, b 89, c 160, d 162, smoke 210. Chuỗi driver 5-pass **0 → 1 (HỒI PHỤC — đợt sạch đầu tiên sau khi đứt ở 248)**; chuỗi toàn-6-pass **0 → 1 (tính lại từ 1 — đợt sạch đầu tiên sau khi đứt ở 245; tiền lệ (p)-185/đợt 179)**. (B) chuỗi ≥3 = 0. P3 ghi CẢ HAI số để parent quyết cách đếm đứng; P4 ghi lại cả hai, không chọn thay parent.
- P3 `extract249-out.txt` in đúng "0 mau idx=[]" cả 6 pass (không còn lỗi in "1 mau idx=[]" như 248).
- **PFR 0/267** (261 + 6 loads). Records tổng 42.204 (driver 38.730 + smoke 3.474); 0 record có pfr ở cả 6 JSON (xác minh độc lập từ JSON, không chỉ tin analyze).

## 12. Batch — tsc ×2 rc=0, vite rc=0, parity-test PASS 40, wide 20/20

- Sau GO (DECODE đóng 09:25:50Z; P4 batch chạy sau đó, gate-check CLEAN trước mỗi lệnh): tsc-fromroot rc=0 09:45:20Z; tsc-appsweb rc=0 09:46:00Z; vite rc=0 09:46:25Z → bundle `index-D12CiP6r.js`, 1.800.364 B, md5 `7c94716b30cc2947df70da91c34a7cce`; parity-test PASS 40 test rc=0 09:46:35Z; wide KET HOP 20/20 | band 20/20 | WIDE 20/20 rc=0 09:46:46Z (non-m12 band-only 70/70; −12 maxAM=0.240 max|errSt|=0.030 max|errStWide|=0.030). Log `scratch/batch249-progress.log`. Tất cả attempt 1.
- **Câu chuyện bundle (xác minh 2 luồng độc lập):** P3 build `index-7ohiJXov.js` (1.796.996 B, md5 `deb42152…`) 08:42:07Z — bundle đo (smoke + driver đều chạy trên nó; bundleBefore=bundleAfter=`7ohiJXov` ở cả 6 JSON, boot #208). P1-249 sửa code + build lại dist 09:29:04Z (sau khi driver xong 09:25:50Z) → `index-D12CiP6r.js` (1.800.364 B, md5 `7c94716b…`) — bundle MỚI SAU ĐO; P4 build lại 09:46:25Z ra cùng file + md5. `dist/` KHÔNG stage; `reverseAudioWiring.ts` KHÔNG re-stage (md5 không đổi từ 243).

## 13. Đối chiếu P3 — 17/17 KHỚP

### 13.1 Bảng đối chiếu (ánh xạ bảng 248)

| # | Mục | P3 | P4 (độc lập) | Kết luận |
|---|---|---|---|---|
| 1 | analyze | 201.068 B | 201.068 B, md5 `f4eb25ce…` | KHỚP (byte-identical) |
| 2 | clamp-scan | md5 `3edbf22a…` | cùng md5 | KHỚP (byte-identical) |
| 3 | r2p/drule | D12 2/1136, D15 1/1136, D18 0/1136, J-max 0/1136 biên 0,318, H2 0/1136 biên 1,086, H3 0/1136 biên 0,639, MISS 0, vọt 76/1 mới | giống hệt (xem §13.2 về phần thêm của script P4) | KHỚP |
| 4 | J live | 29/29 + smoke 2/2 | 29/29 + smoke 2/2 | KHỚP |
| 5 | Flush | ph1 0/34, mọi pha 0/49 + pool medians | giống hệt | KHỚP |
| 6 | N11b | n=63, median 2,475, mean 3,132, ĐẠT 56/63, +1 (c) | giống hệt, danh sách đã sắp xếp khớp từng dòng | KHỚP |
| 7 | Re-decode | 3/5 nhanh hơn, lũy kế 117/155 | giống hệt | KHỚP |
| 8 | Demux >900 ms | 0 mới, pool 63 | giống hệt; demux max đợt 753 ms | KHỚP |
| 9 | RMS=0 (A) | 0 mẫu cả 6 pass; extract in đúng "0 mau idx=[]" | P4 xác minh 0 mẫu trực tiếp từ JSON | KHỚP |
| 10 | PFR | 0/267 | 0/267 (0 record pfr trong 42.204 record) | KHỚP |
| 11 | pf/playOk/replay | 324 (ph1 266, ph2 58) | giống hệt về số; xem §13.3 (lỗi prose §7.3) | KHỚP (số) |
| 12 | Drift clusters | 63 + lớn nhất 5/5 pass | số cụm + cụm lớn nhất khớp; JSON long-clusters so byte-identical (sorted-key dump diff trống) | KHỚP (số) |
| 13 | Drift over-bar | thô 469 / lọc 467 | giống hệt (P3 §10 lấy thô 469 làm headline, lọc 467 ghi chú) | KHỚP |
| 14 | Sampler | early-rate 0,0% → KHÔNG chạy; chuỗi 0 GIỮ 0 | giống hệt; n=0 mẫu | KHỚP |
| 15 | holdMax countersEnd | long 1,980 / a 1,672 / b 1,530 / c 1,866 / d 2,711 / smoke 2,470 | giống hệt (phase script lấy countersEnd) | KHỚP |
| 16 | Quét DECODE | S1 6 file, D1 1 event, tổng 7, repo-1 0 | P4 quét độc lập: S1 6, D1 1, tổng 7, repo-1 0 (xem §14) | KHỚP |
| 17 | Reboot | #207→#208 07:39:45Z, lần 27, #207 sống 8.006 s | giống hệt (btime/boot_id xác minh trực tiếp) | KHỚP |

### 13.2 Lỗi script của chính P4 — ĐÃ SỬA TRƯỚC KHI CHẠY (không ảnh hưởng số chốt)

- `r2p249-p4.py`: sed 248→249 làm rơi dòng glob round248 (danh sách nhảy 247→249) — ĐÚNG mẫu lỗi của 248 (P4-248 r2p + P3-248 flush-pool tuple). P4 phát hiện bằng kiểm trực tiếp tuple/glob sau sed (trước khi chạy), thêm lại dòng round248, rồi mới chạy → pool **1136**, khớp P3. Đính chính: script của P3 đợt này KHÔNG mắc lỗi này — P4 kiểm trực tiếp trên đĩa: `flush-pool249.py` tuple đủ (…, 247, 248, 249) và `r2p249.py` đủ glob round247 + round248 + round249. Bài học đứng nay gặp lại đợt thứ 2 liên tiếp: sau sed đổi round, kiểm tra trực tiếp các tuple/glob liệt kê từng round, đừng tin range.
- File `r2p249-p4-out.txt` của P4 (269.936 B) lớn hơn `r2p249-out.txt` của P3 (268.323 B) vì script P4 có thêm các mục đánh giá quy tắc offline (D-MISS chi tiết, H1/H2/H3/H4, "QUY TAC LICH SU") — các số chung khớp từng dòng (sorted-diff chỉ còn các mục thêm này + thứ tự dòng round 219); KHÔNG phải lệch số.

### 13.3 Một lỗi prose trong LIMITS của P3 (số liệu vẫn khớp)

1. **P3 §7.3** ghi "69 lần clamp Δ, 61 sự kiện: **58 mép trên + 2 KHAC + 1 mép dưới**" — **SAI**; đúng là **59 mép trên + 1 KHAC + 1 mép dưới** (P3 §6 ghi đúng; P4 đếm độc lập từ `clamp-scan249-p4-out.txt`: script gắn nhãn 59 MEP-TREN + 2 KHAC — a ph1 idx 149 @300,1667 và c ph2 idx 6658 @270,5 — rồi phán quyết thủ công 6658 = (i) theo chữ ký counter dpc+1/dhlr+1/dpf+0; 59 + 1 + 1 = 61). Bản §7.3 đếm 6658 hai lần (vừa KHAC vừa (i)) và thiếu 1 mép trên. Tổng cả hai chỗ đều 61; chỉ dòng tóm tắt §7.3 sai.
2. **P3 LIMITS viết 2 lần:** bản đầu 36.569 B (waiter P4 thấy 09:38:18Z) → bản cuối **49.768 B / `8b58e87a…`** (mtime 09:40:25Z, 766 dòng) — P3 bổ sung §13–§16 sau khi viết §0–§12. P4 đọc và đối chiếu theo **bản cuối**; mọi số P3 trích trong §13 đều từ bản cuối.

### 13.4 Các luồng khác (đã nộp lúc P4 viết, ~09:47Z — T10/parent quyết FINAL)

- **T01-249** (32.976 B / `0e1e9e37`): survey boot **#208 12/12** (đo trực tiếp); #207 12/12 đã ghi trong đợt 248, đã cộng vào marker 137 — KHÔNG cộng lại; brief giao "ở 248 #207 chỉ đạt 5/12" là **TIỀN ĐỀ SAI** (5/12 là số của #206, bị gán nhầm cho #207); GAP **§176 append 08:42Z** (1.912.569 B / `9fa56c74`, 3.244 dòng); reboot #207→#208 lần 27, #207 sống 8.006 s; KHÔNG reboot mới trong đợt.
- **T5-249** (36.947 B / `622c629a`): Replay **#207 = FULL (đề xuất; chuỗi → 3)** — caveat: KHÔNG đối chiếu từng gói ở mức dpkg-log; pin-cuối **#207 = KHÔNG GHIM (đề xuất)**; **E-247 KHÔNG có lần ghìm mới trên #207** (0 mẫu CEIL) — tổng lần ghìm GIỮ 10, E-247 VẪN MỞ; Fold GIỮ #17; libevent-2.1-7 KHÔNG đếm được lần 36 (cell #208 TRẦN, replay chưa chạy — số đứng GIỮ 35); B2 #58 (248, hoàn chỉnh) = 392 spike; live-check #66 (248, hoàn chỉnh) = KHÔNG ĐẠT (tổng live 6.732). T5 tự báo 0 vi phạm (gate chặn đúng 1 lần ghi 08:46:43Z trong S1).
- **T7-249** (30.954 B / `8919e9ca`): CA #80 KHÔNG TÍNH (parent đã phán ở §14.2-248 — T7 chỉ ghi nhận + kiểm lại độc lập); **CA #81 = run 22eb6192 (run này) — CHƯA PHÁN** (vẫn running lúc T2 kiểm ~09:42Z); **OUTAGE KHÔNG MỚI** trong cửa sổ đầy đủ đợt 248 (gap max 1.799,970 s < 1.900 s); họ CA GIỮ 54; HB 6/6 đúng giờ; FP 3/3; DR 0/3.
- **T56-249** (26.557 B / `46cb9ae0`): POSTBOOT **#208 = FAIL (đề xuất)** — poll0 + poll1 chính thức byte-identical FAIL (1.146 B / `d0533ed7`); POSTBOOT #207 = PASS (đã FINAL ở (g)-248); STALE **20 → 20 GIỮ**; Marker 137 → 138 (chỉ +#208; T01 + T56 đồng thuận); **F-249-T56-1 tự báo (5 lần ghi trong S1)** → chuỗi DECODE 81 → 82 nếu parent chấp nhận; prune 118: 1 ứng viên, 1 xóa, queue 61 → 60, tồn đọng GIỮ 35 (CHÊNH 1 file queue — F-249-T56-9).
- **T2-249** (đọc trực tiếp, nộp ~09:43Z): **(m) #207 = 0 FINAL (đề xuất)** — 0 requeue trong cửa sổ đầy đủ; n (m) GIỮ 105/122; **ENOSPC #207 = UNDETERMINED FINAL (đề xuất)** — đuôi mù 1.949 s, journal #207 mất; chuỗi 109 → 110, tập 54 → 55, liên tiếp 44 → 45; (m) #56 attempt 88 +0 (tổng GIỮ 222, CONDITIONAL); Blind #88 ĐÚNG; EPERM #164 sóng TẮT (lần 28); Evidence #111 0/6; Hole #44 0 lỗ mới thật; CA #81 CHƯA PHÁN. T2 đối chiếu DECODE: S1 6, D1 1, tổng 7 — **KHỚP P3/P4 từng file**; sự kiện D1 của chính T2 (`blind249-gen.log` mtime 09:04:46Z) là tác dụng phụ log của lần gate-abort, T2 không tự gán F — T10/parent phán.
- **P1/P2/T4/T8/T9-249: CHƯA NỘP lúc P4 viết (09:47Z).** P4 không dùng số của luồng khác làm nguồn quyết. P1-249 đã build lại dist 09:29:04Z → bundle `D12CiP6r.js` (P4 build lại byte-identical, xem §12).

### 13.5 Các luồng khác (theo P3 §15, lúc ~09:36Z — T10/parent quyết FINAL)

- Xem §13.4 (P4 đọc trực tiếp LIMITS đã nộp tới 09:47Z — đầy đủ hơn P3 §15, vốn viết lúc ~09:36Z khi T2 chưa nộp).

## 14. Gate / quét DECODE độc lập (P4)

- **Cửa P3 (§13.1):** S1 smoke 08:46:05–08:49:07Z; D1 driver 08:49:12–09:25:50Z; khe G1 08:49:07–08:49:12Z (5 s).
- **Phương pháp P4:** `find -newermt` theo từng cửa trên toàn bộ `hidden_files` + `repo-1/docs` + `repo-1/apps/web/src` + `repo-1/benchmarks` + `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`, loại trừ `round249-p3`; quét birth-time bằng `stat -c %w` trên file round249-* sửa sau 08:35Z (lưu ý: `find -printf %w` không hoạt động trên máy này — in literal "%w").
- **S1 — 6 file:** T8 `round249-t8/smoke/selfcheck-postboot-249t8-boot2f550321.txt` (birth+mtime 08:46:09.779Z); P2 `round249-p2/pan249c-results-crosscheck.json` (birth+mtime 08:46:18.987Z); T56 `round249-t56/prune-candidates.txt` (birth 08:48:47.122Z, mtime 09:31:27Z sau D1 đóng — chỉ lộ nhờ quét birth-time), `prune-deleted.txt` + `prune-time.txt` + `stale249-check.txt` (birth+mtime 08:48:47.124/.124/.125Z).
- **D1 — 1 event:** T2 `round249-t2/blind249-gen.log` mtime 09:04:46.592Z (birth 08:45:48Z TRƯỚC S1).
- **Khe G1 — 1 file:** T2 `round249-t2/blind249-hidden_files.txt` birth 08:49:11.235Z (mtime 09:34:20Z sau D1 đóng) — khe, KHÔNG phải cửa, không vi phạm.
- **Tổng: 7 file riêng biệt (T8×1, P2×1, T56×4, T2×1); repo-1: 0 file; round249-p4 tự thân: 0 file** trong S1/D1 (harness/mock/A-B/fail-stop xong 08:40–08:46:02Z, trước S1 08:46:05Z; batch + phân tích chạy sau D1 đóng). File P4 muộn nhất trước S1: `failstop249-test.log` birth+mtime 08:46:02.620Z — 2,4 s TRƯỚC khi marker lên.
- **P4 KHÔNG gán số F** cho 7 file này (T10/parent phán, tiền lệ 241–248). T56 tự báo F-249-T56-1 (5 lần ghi trong S1); T2 báo cáo sự kiện D1 của mình và không tự gán F.
- **W1:** P4 không quan sát thấy cửa W1 nào trong lúc làm việc (mọi gate-check của P4 đều CLEAN; không marker W1 nào lúc P4 viết 09:47Z). T4 chưa nộp — T10/parent xác nhận W1 toàn đợt. Gate-check trước mỗi lần ghi của P4 đều CLEAN (xem §16).

## 15. F-numbers / nợ

- **F-240-P4-1 (fail-stop): VẪN GIỮ** (§3). **P4 không phát sinh F mới đợt này.**
- **Nợ đứng:**
  - N2a GIỮ CHƯA lần 51 (55/56 ×3, số bit-identical) — nợ điều tra giới hạn harness vẫn mở.
  - Clamp (i) tái diễn 1 lần (chuỗi 243–249: 2, 2, 0, 1, 0, 1, 1) — theo dõi.
  - RMS=0 (A) sạch cả 6 pass — chuỗi tính lại từ 1 (cả hai cách đếm); nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn — mới chỉ 1 đợt).
  - Mẫu drift đơn +1,504 (c idx 200) lớn thứ hai từng ghi, không clamp/playFalse kèm — theo dõi.
  - Flush nhanh đợt thứ 2 liên tiếp (ph1 0/34) — nguyên nhân chưa xác định (sampler TẮT + bundle không đổi; theo dõi đợt 250).
  - Drift TỆ HƠN (63 cụm / 469 thô / 467 lọc, từ 56/391/387) — theo dõi.
  - Warmup ≥300 GIỮ (parent §14.2-248 (k)); đồng hồ CHỜ P2-249; (A) cơ chế ĐẠT lần 12.
  - F-249-T56-1 + sự kiện D1 của T2 chờ parent/T10 phán; POSTBOOT #208 FAIL (đề xuất) chờ parent quyết; marker 137 → 138 (đề xuất) chờ parent quyết; CA #81 → T7-250.
  - (m) cho T2/T5/T9/T01-249: (m) #207 = 0 FINAL, ENOSPC #207 = UNDETERMINED FINAL, Replay #207 FULL + pin #207 KHÔNG GHIM + E-247 (0 lần ghìm mới), POSTBOOT #208 FAIL, marker 137 → 138, CA #81, OUTAGE không mới, STALE neo 20.

## 16. Evidence / giao phẩm

- **Kit:** `workspace/goals/capcut-clone-video-editor/hidden_files/round249-p4/` (báo cáo ở top; `scratch/` chứa script + log + output phân tích).
- **Gate-check:** `scratch/check-gate249.sh` (6 marker: 3 W1 + 3 DECODE) + `scratch/gate-run249.sh`, `scratch/run-parity249.sh`, `scratch/wait-batch249.sh`. Gate-check CLEAN trước mọi lần ghi: kit 08:39:52Z; script 08:39:56Z; harness run 1/2/3 08:40–08:44Z; mock/A-B/fail-stop 08:45–08:46:02Z; phân tích + quét 09:39–09:44Z; batch 09:45:20–09:46:46Z (log tiến trình); LIMITS này 09:47:48Z.
- **Harness:** `parity249-report-run{1,2,3}.json` (101.918 B mỗi run; md5 run 1 `61b0b806d6598b887f2db4d8ab914a88`, run 2 `32b1ada11c6c834d9d09c15a1f53345c`, run 3 `07799ec103a74e8cccf1f447ced55a20` — md5 khác nhau do `generatedAt`, số đo bên trong bit-identical).
- **Guard:** `scratch/playfalse249-out.txt` (2.229 B), `scratch/playfalse-ab249-p4-out.txt` (2.520 B), `scratch/failstop249-test.log` (210 B).
- **Phân tích P4 (scratch/):** `analyze249-p4-out.txt` 201.068 B; `phase249-p4-out.txt` 2.906 B; `n11b249-p4-out.txt` 4.134 B; `replay249-p4-out.txt` 732 B; `drift249-p4-out.txt` 353 B; `drift249-stats-out.txt` 1.411 B (nhãn mới); `early-rate249-p4-out.txt` 139 B; `r2p249-p4-out.txt` 269.936 B; `clamp-scan249-p4-out.txt` 10.835 B; `decode-scan249-out.txt`; `birth-scan249-out.txt`; `birth-scan249-filtered.txt`; `longA249-normal-{long,a,b,c,d}-clusters.txt` (dive ×5, tổng 2.376.164 B).
- **Bản sao output P3 (scratch/p3-*249-out.txt):** analyze, clamp-scan, drule, extract, final, flush-pool, jlive, pf, r2p.
- **Repo scripts (stage):** `scripts/parity249-run.mjs`, `scripts/parity249-run-test.mjs`, `scripts/playfalse249-run.mjs`, `scripts/playfalse-trigger249.test.ts` (copy từ 248, sed 248→249).
- **Batch:** `scratch/batch249-progress.log`; bundle `apps/web/dist/assets/index-D12CiP6r.js` 1.800.364 B / `7c94716b30cc2947df70da91c34a7cce` (KHÔNG stage dist).
- **Tham chiếu:** `docs/PHASE9_ROUND248_P4_LIMITS.md` (26.316 B / `c474f8cd`); `docs/PHASE9_ROUND249_P3_LIMITS.md` (49.768 B, bản cuối, viết 09:40:25Z); `docs/PHASE9_ROUND249_T2_LIMITS.md` (nộp ~09:43Z); aggregate `docs/PHASE9_ROUND248_LIMITS.md` (109.300 B / `a1ce72bd`).

## 17. Phụ lục — reboot #207→#208

- #207 sống 8.006 s; chết 07:39:45Z 07/12/2026; #208 lên cùng lúc (btime 1796629185, boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3`); lần reboot thứ 27 liên tiếp; 56m06s trước khi mở đợt 249; không mất dữ liệu phán xét nào của P4 (harness chạy sau reboot, trên #208). Không reboot mới trong đợt (btime kiểm lại 09:47Z không đổi).
