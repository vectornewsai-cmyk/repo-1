# PHASE9_ROUND250_P4_LIMITS.md — P4-250 (sản phẩm — Editing Core: harness N2a + đối chiếu P3)

**Đợt 250** (đợt thứ 58 thực chạy theo hướng mới — Editing Core trước; báo cáo mở đầu bằng tiến độ sản phẩm).
Mở đợt: 11:35:51Z 07/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z. Nộp sớm ~13:35Z.
Nguồn quyết: aggregate-249 bản parent **124.899 B / `42713c97`**, đợt sạch #32, (q) parent-249 = 33.
Neo 249: r249 = 13/41/41/34; 111–249 = 1.508/4.644/4.141/3.924; 204–249 = 571/2.716/2.561/2.517 (chờ push); 1–249 = 2.156/10.514/6.907/6.907.

## §0. Verdict — ĐỀ XUẤT: CHẤP NHẬN (FULL PASS chờ T10/parent — xem cuối §0)

- **Tiến độ sản phẩm (Editing Core):** preview/render parity đo thật trên bundle sau sửa của P1 (frameIdx + delay-preview ~7 frame) — **MAE pooled stab10 18,82 vẫn > 15 (KHÔNG ĐẠT)**; delay-preview đã vào code (delay 233–400 ms đo được ở headed-parity của P1) nhưng chưa đủ kéo MAE xuống ngưỡng; static720/stab10 MAE 2,29 tốt. **Batch tái xác minh: tsc ×2 rc=0, vite rc=0 → bundle `index-B76dzOzd.js` byte-identical với bản P3 build sau sửa của P1 (md5 `cf6beea0…`), parity-test PASS 40, wide-rederive 20/20/20.** Guard (A) mock + A/B 21/21 ✓, fail-stop F-240-P4-1 VẪN GIỮ.
- **Harness N2a lần 52: 55/56 ×3, chỉ N2a rớt — GIỮ CHƯA GIẢI QUYẾT (lần thứ 52).** N2a bit-identical với 248/249, KHÔNG liên quan tới sửa frameIdx của P1 (chứng minh 2 chiều ở §1).
- **Kẹt webkit 86n2 #32 (đợt 249): KHÔNG tái diễn** — trong miền của P4 (harness node-only, không dùng webkit) không có stall nào; T8-250 xác nhận độc lập trên webkit thật (F-250-T8-4): P4-lần2 sync 6,1 s → PASS 12:34:25Z; kẹt cộng dồn GIỮ 45; 86n2-P1 sạch 3 → 4.
- **RMS=0 (A): 1 mẫu ở c ph1 (pos 674) — chuỗi sạch 1 → 0 (ĐỨT, cả 5-pass-driver lẫn all-6-pass); nợ (1)-224 vẫn mở.**
- **Drift S2 tệ hơn:** 65 cluster (249: 63, +2); over-bar 497 raw / 494 kept (249: 469, +28).
- **(A) mechanism KHÔNG ĐẠT** (P3 §14, P4 xác minh độc lập): marker S1 đầu tiên 11:44:37Z, chỉ 8m46s sau khi mở đợt — sớm 74 s so với mốc 10 phút.
- **Đối chiếu P3: 17/17 KHỚP** (analyze byte-identical; clamp-scan byte-identical) + **2 lỗi văn bản của P3** (không ảnh hưởng verdict): tổng record 41.807 → đúng 41.449; cluster long "15" → đúng 24 (xem §13).
- **Tự báo vi phạm: F-250-P4-1** — 2 file của chính P4 ghi trong cửa S1 lúc 11:44:41Z, không kiểm gate trong exec đó (xem §14). Parent/T10 phán.
- **FULL PASS:** P4 KHÔNG đề xuất FULL PASS — RMS=0 đứt, drift tệ hơn, (A) mechanism không đạt, N2a vẫn rớt lần 52, và P1/P2/T4/T9 CHƯA nộp cờ lúc P4 viết (P1 chỉ có file compare trên đĩa, chưa có LIMITS; P2 chưa có verdict đồng hồ). T10/parent quyết FINAL.

## §1. Harness N2a — lần 52: 55/56 ×3, chỉ N2a rớt

- Script: `scripts/parity250-run.mjs` + `scripts/parity250-run-test.mjs` (sed 249→250; diff chỉ đổi số đợt), chạy qua `scratch/run-parity250.sh`, gate CLEAN trước mỗi lần chạy.
- Lần 1: 11:39:11–11:40:31Z (80 s), md5 `0926d623e71f0241c8737d6ef18efd42`, 101.918 B.
- Lần 2: 11:40:40–11:42:56Z (136 s — chậm hơn; vite build của P3 chạy 11:42:07Z cạnh tranh CPU, KHÔNG phải stall), md5 `2f8987797fd0598e782d31e03d046348`.
- Lần 3: 11:42:58–11:44:24Z (86 s), md5 `37650f5eb4b3e2392c9fe573a1cd1342`.
- Tất cả attempt 1, rc=1 (đúng kỳ vọng — N2a rớt). Kết quả **55/56 ×3**.
- N2a bit-identical cả 3 lần và identical với 248/249: worstErr 0,39800236722239146 st; worstAM 0,533859756390392; worstSB 0,16009137668798298 (+12.889 Hz err +0,176 st AM 0,453; −12.215 Hz err −0,398 st AM 0,525; +7.663,4785796780179 Hz err +0,111 st; −7.289,56533754218526 Hz err −0,243 st). md5 toàn file chỉ khác `generatedAt` + 4 timing wall-clock `ffmpeg_audio_only_decode_s` (results[63..66], case N11b) — phương sai đã có ở 249, không mới. Mọi verdict và mọi số khác identical với run 1 đợt 249.
- **N2a KHÔNG liên quan tới sửa frameIdx của P1-250 — chứng minh 2 chiều:** (a) harness bundle `parityHarness209.ts` (mtime 2026-11-28, không đổi); sửa của P1 nằm ở preview stabilize (`stabilizePreview.ts`/`preview.tsx`, trích render tại `stabilizeDisplayedFrameIdx/30` thay vì raw.ct), không phải đường pitch audio; (b) P1-250 chỉ sửa source lúc 12:28:46Z — SAU khi harness của P4 chạy xong (11:39–11:44) và sau driver của P3. `stabilizePreview.ts` lúc P4 kiểm 11:45:12Z vẫn mtime 09:27:42Z (bản đợt 249).
- Kẹt webkit 86n2 lần 52: **không quan sát được trong miền P4** — harness chạy node-only, không dùng webkit; 3 lần chạy hoàn thành bình thường (80/136/86 s); lần 2 chậm do CPU cạnh tranh với build của P3, không phải stall. Trên webkit thật, xem T8-250 F-250-T8-4 (§15): #32 KHÔNG tái diễn.

## §2. Boot — #210, lần 29 liên tiếp, TRƯỚC khi mở đợt 4m27s

- Reboot #209→#210 lúc 11:31:24Z; boot #210 btime 1796643084, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508`; #209 sống 5.633 s. P4 xác minh lúc 11:38Z và kiểm lại lúc 12:50:51Z — btime/boot_id không đổi, **không có reboot mới trong đợt** tới lúc P4 viết.
- Harness + driver + batch của P4 đều chạy trên #210. Xem phụ lục §17.

## §3. Fail-stop F-240-P4-1 — VẪN GIỮ

- Kiểm bằng marker giả trong `/tmp/failstop250-test/` (đã xóa sau kiểm): 3× BLOCKED precheck → `FAIL-STOP: tsc250-fromroot rc=3`. Log `scratch/failstop250-test.log` 210 B (cùng cỡ 247/248/249). **F-240-P4-1 STILL HELD.**

## §4. Guard (A) — mock: fingerprint bắn đúng

- `scripts/playfalse250-run.mjs` qua `gate-run250.sh`: rc=0, 12:25:33–12:25:53Z; fingerprint bắn ctxT=15,38, ph=270,6 (pc=1 po=31 hlr=1 pf=0). Log `scratch/playfalse250-out.txt` 2.229 B (cùng cỡ 249).

## §5. Guard (A) — A/B driver: 21/21 ✓

- rc=0, 12:25:55Z; **21/21 ✓**. FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, replays=2, clamps=1, hits=0; NOFIX loop1 pf=1 hbr=1. Log `scratch/playfalse-ab250-p4-out.txt` 2.520 B (cùng cỡ 249).
- Guard source `reverseAudioWiring.ts` md5 `5ebec720ac1cd1100f817d99a201294a` — không đổi từ 243; KHÔNG stage lại.

## §6. Bảng 6 pass (đối chiếu P3 — analyze byte-identical, xem §13)

- Records: long 9.497 (7.131+2.366); a 7.359 (4.766+2.593); b 7.165 (4.677+2.488); c 6.875 (4.418+2.457); d 7.191 (4.542+2.649); smoke 3.362 (1.481+1.881). **Tổng 41.449** (driver 38.087 + smoke 3.362).
- playFalse 0 mọi nơi (6 pass × 2 phase); cộng dồn 231–250 GIỮ 13.
- playClamped Δ tổng **65** (driver ph1 29 / ph2 31; smoke 5): long 13 (7+6), a 18 (9+9), b 10 (5+5), c 7 (1+6), d 12 (7+5), smoke 5 (1+4). **52 sự kiện** (13 sự kiện +2): **51 MEP-TRÊN (iii) + 0 KHÁC + 1 MEP-DƯỚI (i)**. Sự kiện (i): **d ph2 list-pos 6557, t=158.006,4 ms, ctxT=122,941, ph=270,5333, dpc=+1 dhlr=+1 dpo=+1 dpf=+0 dhbr=+0 drb=+1, rms 0,3199→0,2526**; windowRebuilds 6→7 NGAY tại record đó (ctxT 122,773→122,941, chỉ 0,168 s trước — bằng chứng (i) tươi nhất từ 243). Chuỗi clamp (i): 243: 2, 244: 2, 245: 0, 246: 1, 247: 0, 248: 1, 249: 1, **250: 1 (đợt thứ 3 liên tiếp)**.
- Replay ph≤270,6: **307** (driver ph1 240 / ph2 54; smoke 13): long 78 (69+9), a 48 (40+8), b 49 (35+14), c 54 (44+10), d 65 (52+13), smoke 13 (4+9).
- playOk Δ (countersEnd, độc lập): ph1 **1.436** (long 418, a 259, b 239, c 259, d 261), ph2 **616** (122/125/120/121/128), smoke 229 (98/131). Khớp P3 từng số.
- J live: **29/29 + smoke 2/2**, 0 miss. Margin hẹp nhất: long 10,996 s, a 12,177 s, b 10,875 s, c 12,250 s, d 12,465 s.
- First decode: long 2,566, a 1,995, b 2,126, c 2,032, d 2,354, smoke 6,588 s. load1: long 2,82, a 1,44, b 1,24, c 1,68, d 1,55, smoke 6,27 (driver đều ≤3,0 theo chuẩn (ii)).
- holdMax (countersEnd): long 1,942, a 1,921, b 1,660, c 2,609, d 1,910, smoke 4,299 s.
- Flush ≥6 s: **ph1 0/34, mọi phase 0/49** (đợt nhanh thứ 3 liên tiếp). Flush max ph1: long 3.652, a 2.192, b 3.597, c 2.141, d 2.197 ms. Smoke first 5.800 ms (không tính vào 0/34).

## §7. N11b / re-decode / demux

- **N11b: +0 điểm mới** — cả 5 pass driver không đủ điều kiện (loadPreClick >1,2: long 2,82, a 1,44, b 1,24, c 1,68, d 1,55). **CHUẨN n GIỮ 63** (tổng 197,317, mean 3,132, median 2,475, ĐẠT 56/63); THAM CHIẾU n GIỮ 67 (212,511, 3,172, 2,475, 59/67). Danh sách đã sắp khớp từng số với `final250-out.txt` của P3 (gồm điểm 1,688 mới của 249).
- Sửa script trước khi chạy (bài học đứng — sed-copy): `n11b250-p4.py` giữ baseline cũ 62 điểm (thiếu điểm c 1,688 s của 249) dù header ghi "BASELINE 249" — đã thêm 1,688 vào cả 2 danh sách, assert 195,629→197,317 / 210,823→212,511, chạy lại. (Nhãn in "KET QUA CHUAN n=62" vẫn cũ — thực tế n=63; lỗi nhãn có từ 249.)
- `r2p250-p4.py` mất dòng glob đợt 248 (nhảy 247→249) — đã chèn lại; pool 240–250 đầy đủ.
- **Re-decode [270,300]: 5/5 nhanh hơn** theo TỔNG decode (luật đứng — đã xác minh từ `final249-out.txt` của 249, các delta trích ở đó là tổng, không phải flush): long −60 ms (flush +85), a −497 (flush −795), b −106 (flush +47), c −188 (flush −160), d −712 (flush −539). **Cộng dồn 117/155 → 122/160 (lần đầu 5/5).** (Đếm ban đầu của P4 theo flush cho 3/5 là sai luật — đã sửa.)
- Demux >900 ms: **0 mới, pool GIỮ 63**; demux max đợt này 670 ms (smoke ph2 redecode).
- **PFR 0/273** (cộng dồn 267+6): 0 record pfr trong cả 41.449 record; 55 decodeEnds tổng (bằng 249).

## §8. Drift S2 — tệ hơn: 65 cluster (+2), over-bar 497 (+28)

- Cluster: **65** (long 14, a 12, b 16, c 11, d 12) so với 63 của 249. So sánh đúng theo 249: long 24→14 (−10), a 11→12 (+1), b 13→16 (+3), c 4→11 (+7), d 11→12 (+1); tổng 63→65 (+2). (Xem lỗi văn bản của P3 ở §13 — P3 ghi long 249 là 15, sai.)
- Over-bar raw **497** (long 90, a 119, b 151, c 50, d 87) so với 469 (+28); **kept/filtered 494** (long 90, a 119, b 151, c 48, d 86; bộ lọc bỏ 3: c −2, d −1). Smoke raw 31 (FROZEN 29 + MOVING 2).
- Cluster lớn nhất: long n=16 @200,3000 (−0,644..−0,563); a n=54 @300,5333/300,5000/300,4667/300,4333/300,3667 (−0,926..−0,526, idx 0..53, mép đầu bản ghi); b n=25 @260,4333 (−0,619..−0,537); c n=14 @280,5333 (−0,530 hằng); d n=22 @220,4000/220,3333 (−0,663..−0,504). Long ph1 có 2 cluster @270,5333 (n=7+10, chỉ drift, không clamp); d ph1 có 3 cluster @270,5000 (n=2+5+3). THO med/p90/max khớp P3 §10 từng số (gồm c MOVING max +1,752 — mẫu drift đơn lớn thứ 2 trong lịch sử sau b 2,900 ở 248; smoke MOVING max 1,311).

## §9. r2p — pool 1.165, J15 0/1165, margin 0,318 s không đổi (lần 15)

- Pool **1.165 rebuild** (1.136 + 29 mới). **J15 0/1165, margin 0,318 s KHÔNG ĐỔI (lần thứ 15)**; D12 2/1165 (2 case cũ: 224-a #1 decode-after 12,484 s, thiếu 0,484 s; 226-c #7 decode-after 17,497 s, thiếu 5,287 s), D15 1/1165, D18 0/1165, H2 0/1165 margin 1,086 s, H3 0/1165 margin 0,639 s; **MISS mới 0** (29 rebuild mới đều pass D12/H3/H2); **vọt >2×: 78 cặp (76 + 2 mới: a #4 1,284→2,823 s 2,20×, b #4 1,902→4,125 s 2,17×)**, >3× 7, >4× 2, >7,5× 0, max vẫn 6,61× (213-a #2). J15>15 s: 475, thật sự phân biệt 5 (không đổi); J12>12 s: 590 (+2), thật sự phân biệt 20 (không đổi). Diff r2p P4 vs P3: chỉ khác các mục luật offline thêm của P4 (cùng mẫu 249).
- Flush pool (file `flush-pool250-out.txt` của P3, đã copy): file 190, first n=172 med 2.397, rebuild n=1.081 med 3.188, re-decode n=167 med 1.923, all ph1 n=1.253 med 3.094; Pearson flush~load1mean r=+0,181, flush~cpumean r=+0,379 (n=1.823).

## §10. Sampler v2 — KHÔNG CHẠY (chuỗi TẮT 3 đợt liên tiếp)

- Early-rate long+a **0/16 = 0,0% ≤ 15%**; chuỗi BẬT 0 GIỮ 0 (tắt đợt thứ 3 liên tiếp: 248, 249, 250); n=0 mẫu mọi pass; không tính được tương quan flush~sampler.

## §11. RMS=0 (A) / PFR

- **RMS=0 (A): 1 mẫu tại c ph1 list-pos 674** (t=31.094,7 ms, ctxT=21,121, ph=290,3667, rms=0; lân cận 672/673 rms 0,3191/0,2984, 675/676 rms 0,3152/0,3153 — một mẫu im đơn lẻ giữa âm thanh, sau khoảng trống mẫu 2.295,8 ms 673→674; không clamp/playFalse gần đó; chuỗi (B) ≥3 = 0 mọi pass). Mọi pass khác 0. **Chuỗi sạch 1 → 0 (ĐỨT — cả 5-pass-driver lẫn all-6-pass)**; nợ (1)-224 vẫn mở. `extract250.py` của P3 in "1 mau idx=[]" (số đúng, danh sách idx luôn rỗng — cùng lớp lỗi in như 248; P3 ghi ở §8; `final250-out.txt` in đúng idx=[674]).
- PFR 0/273 (xem §7).

## §12. Batch — tsc ×2, vite, parity-test, wide: TẤT CẢ rc=0, attempt 1

- Chạy qua `scratch/wait-batch250.sh` (fail-stop F-240-P4-1 theo từng bước; gate CLEAN trước mỗi bước). Bắt đầu 12:47:47Z, xong 12:50:28Z.
- tsc-fromroot rc=0 (12:49:08Z); tsc-appsweb rc=0 (12:49:48Z); vite rc=0 (12:50:08Z) → bundle `index-B76dzOzd.js` 1.804.705 B, md5 `cf6beea0048fc70772e3c2fa9d62b53b` — **byte-identical với bản P3 build lại sau sửa của P1 (12:32:28Z)**. Cây source ổn định từ 12:32:28Z tới lúc batch (P1 không sửa thêm source sau 12:28:46Z; dist không đổi).
- parity-test rc=0: **PASS 40 test** (12:50:18Z). Wide-rederive rc=0: **KET HOP 20/20 | band 20/20 | WIDE 20/20** (12:50:28Z; non-m12 band-only 70/70; −12 maxAM=0,240 max|errSt|=0,030 max|errStWide|=0,030 — identical 249).
- Lưu ý: bundle đo của P3 `index-BCun97FM.js` (1.800.423 B, md5 `5ff27a833badd605666b38d7d989beb6`) không còn trên đĩa (đã bị build lại 12:32:28Z thay thế); bằng chứng nằm trong 6 probe JSON (bundleBefore=After=`BCun97FM`) + log build của P3. Batch của P4 xác minh bundle SAU sửa, không phải bundle đo.

## §13. Đối chiếu P3 — 17/17 KHỚP + 2 lỗi văn bản của P3

- Đối chiếu với `docs/PHASE9_ROUND250_P3_LIMITS.md` **53.344 B / md5 `7a8f9034d3e4e2992d61687d10d96a62`** (ổn định từ 12:43Z tới lúc P4 viết; P4 kiểm lại size/md5 lúc 12:53Z — không đổi). P3 verdict: CHẤP NHẬN; FULL PASS chưa quyết (T8/P4/P2 chờ lúc P3 viết).
- Bảng 17/17 (ánh xạ 249):

| # | Mục | P3 | P4 | Kết luận |
|---|---|---|---|---|
| 1 | analyze | 189.723 B | 189.723 B, md5 `8e56f4511fc59859f624c4a919b2eb08` | **byte-identical** |
| 2 | clamp-scan | 9.553 B | 9.553 B, md5 `e40d10ba81838e0bb5446ac2b6143dba` | **byte-identical** |
| 3 | r2p / drule | r2p250-out.txt | diff chỉ khác mục luật offline thêm của P4 | khớp |
| 4 | J live | 29/29 + smoke 2/2 | 29/29 + smoke 2/2, margin hẹp nhất khớp từng số | khớp |
| 5 | flush | ph1 0/34, all 0/49; max ph1 khớp | ph1 0/34, all 0/49; max ph1 khớp | khớp |
| 6 | N11b | n=63/67, +0 | n=63/67, +0; danh sách sắp khớp từng số | khớp |
| 7 | re-decode | 5/5 (tổng) | 5/5 (tổng); cộng dồn 122/160 | khớp |
| 8 | demux | 0 mới, pool 63 | 0 mới, pool 63; max 670 ms | khớp |
| 9 | RMS=0 | 1 mẫu c ph1 pos 674 | 1 mẫu c ph1 pos 674 | khớp |
| 10 | PFR | 0/273 | 0/273; 55 decodeEnds | khớp |
| 11 | pf / playOk / replay | pf 0; playOk ph1 1.436 / ph2 616; replay 307 | pf 0; playOk ph1 1.436 / ph2 616; replay 307 | khớp |
| 12 | drift cluster | 65 (long 14, a 12, b 16, c 11, d 12) | 65 (long 14, a 12, b 16, c 11, d 12) | khớp |
| 13 | drift over-bar | raw 497 / kept 494 | raw 497 / kept 494 | khớp |
| 14 | sampler | KHÔNG CHẠY (early-rate 0/16) | KHÔNG CHẠY (early-rate 0/16) | khớp |
| 15 | holdMax | countersEnd khớp | countersEnd khớp | khớp |
| 16 | DECODE scan | S1: 2 file P4; D1: 1 log T2; G1: 0; repo-1: 0 | S1: 2 file P4; D1: 1 log T2; G1: 0; repo-1: 0 | **khớp từng sự kiện** |
| 17 | reboot | #210 btime 1796643084 | #210 btime 1796643084 (kiểm lại 12:50:51Z) | khớp |

- **Hai lỗi văn bản của P3 (verdict không đổi):**
  - (a) P3 §11 tổng record "smoke 3.362 + driver 38.445 = 41.807" là **SAI** — driver đúng 38.087, tổng đúng **41.449** (chênh +358). Verdict PFR 0/273 vẫn đứng.
  - (b) P3 §10 tiêu đề so sánh cluster "(long 15, a 11, b 13, c 4, d 11)" + "Long giảm 1" là **SAI** — cluster long đợt 249 = **24** theo CẢ JSON lẫn dive-txt (`== 24 CUM ==`; per-pass JSON 249: long 24, a 11, b 13, c 4, d 11 = 63). Đúng: long 24→14 (−10), a 11→12 (+1), b 13→16 (+3), c 4→11 (+7), d 11→12 (+1); tổng 63→65 (+2) vẫn đúng. (Chú thích §10 của chính P3 trích đúng số 24, mâu thuẫn với tiêu đề của nó.)
  - P3 §10 tự sửa inline lỗi đánh máy "391" thành 469 — không phải lỗi còn hiệu lực. P3 §6 "rebuild ph1 4.719 / 1.113 ms" của smoke là số **flush** (decode là 5.193 / 1.417 ms) — cách viết gọn, không phải lỗi.
- P3 §14 (A) mechanism: P4 xác minh độc lập — marker S1 11:44:37,524Z, mở đợt 11:35:51Z → 526,5 s = 8m46,5s; mốc 10 phút 11:45:51Z → sớm 73,5 s ≈ 74 s. **(A) KHÔNG ĐẠT — đồng ý với P3.** P3 tự ghi nguyên nhân: chạy smoke 13 s sau khi suite xong (bài học đứng mới: chờ đủ 10 phút sau khi mở đợt mới smoke); chuỗi ĐẠT 12 → 0 (ĐỨT). Clock chờ P2-250 (P2 chưa nộp cờ lúc P4 viết).

## §14. Gate / DECODE scan — 3 sự kiện; F-250-P4-1 tự báo

- Cửa P3-250 (đã xác minh trên đĩa): S1 smoke 11:44:37–11:47:43Z; D1 driver 11:47:45–12:24:59Z (marker hạ 12:24:59Z, waiter xác nhận 12:25:20Z); G1 gap 11:47:43–11:47:45Z (2 s). Cả 5 pass att1 exit=0.
- Quét birth-time độc lập của P4 (sau khi D1 đóng): **S1: 2 file; D1: 1 sự kiện; G1: 0; repo-1: 0. Tổng 3 sự kiện riêng biệt.** Khớp từng sự kiện với P3 §13.
- **F-250-P4-1 (P4 TỰ BÁO):** P4 copy `playfalse-ab250-run.mjs` + `playfalse-ab250-p4.ts` lúc **11:44:41,318Z / 11:44:41,320Z (birth+mtime) — 3,8 s SAU khi marker S1 lên (11:44:37,524Z)**, trong một exec KHÔNG kiểm gate. Cùng lớp race với F-249-T8-7. Đây là lần ghi DUY NHẤT của P4 trong bất kỳ cửa DECODE nào (report harness xong 11:44:24Z, 13 s trước S1; mọi thứ khác chạy sau khi D1 đóng 12:24:59Z). P4 KHÔNG tự gán mức phạt — parent/T10 phán.
- **D1: 1 sự kiện — T2** `round250-t2/blind250-gen.log`, mtime 11:59:42Z, birth 11:42:21Z (trước S1) — side effect append-log của một lần gate-abort, cùng mẫu 249; T2 không tự gán F (T10/parent phán; tiền lệ 249: miễn).
- P3-250 §13 tự báo 0 vi phạm W1, 0 vi phạm DECODE (tự thân); mọi lần ghi của P3 sau gate CLEAR và ngoài cửa DECODE. T8-250 F-250-T8-7: gate CHẶN ĐÚNG 2 lần ghi replay lúc 11:45:14Z — 0 lần ghi trong cửa.

## §15. Số F / nợ / các luồng khác (lúc P4 viết ~13:00Z)

- **F-250-P4-1:** xem §14 (tự báo, chờ phán).
- **P1-250 / P2-250: CHƯA nộp LIMITS lúc P4 viết.** Bằng chứng trên đĩa (không phải verdict của P1): file compare `round250-p1/headed-parity-run1/compare-250-p1-results.json` 12:45:13Z, 22 dòng — shaky720/none MAE 2,2566; stab6 15,8549; stab10-t1/t2/t3 16,229 / 21,5165 / 21,0544; stab15-t2/t3 15,4723 / 16,7688 (t1 invalid — validity gate bỏ qua); stab21 17,1422 / 17,6547 / 15,4156; bal 14,2916 / 20,1995 / 14,3014; static720/stab10 2,2925; shaky1080/bal 12,3963; delay 233–400 ms, displayedFrameIdx có mặt. MAE stab trên footage rung vẫn > 15 — delay-preview chưa đủ kéo xuống ngưỡng; verdict cuối chờ LIMITS của P1. P2 đang phân tích (kfvol xcheck run1–4, pan q1–q5 trên đĩa); verdict đồng hồ cho (A) chờ P2.
- **T01-250** (38.347 B / `68ea0359…`): boot #210 survey 12/12; #209 5/12 đếm chặt 3/12 — KHÔNG đủ, KHÔNG marker; GAP §177 append ~12:26Z, 1.935.661 B / `73e4daa7`.
- **T2-250** (30.442 B / `42a4e2f8…`): (m) #208 = 0 FINAL (đề xuất); (m) #209 = 1 FINAL (đề xuất) → n 105/122 → 106/123; legs #209 58.590/58.723/58.801 ms (làm tròn, khớp T7); ENOSPC #208/#209 = UNDETERMINED FINAL (đề xuất), chuỗi 110→111→112; Blind #89 ĐÚNG; EPERM #165 sóng TẮT (lần 29); Evidence #112 0/6; Hole #45 0 lỗ mới thật; CA #82 CHƯA PHÁN (run 3e98bcf4 còn chạy lúc T2 kiểm).
- **T5-250** (45.478 B / `74abc53e…`): Replay #208/#209 = KHÔNG CHẠY (đề xuất) — chuỗi FULL #207 FULL (3) → ĐỨT VỀ 0; pin #208 KHÔNG GHIM (đề xuất), #209 KĐDK (đề xuất, ghìm-leaning); E-247 lần ghìm #11 trên #209 (đề xuất, T9 phán chính), tổng lần ghìm 10→11, E-247 VẪN MỞ; libevent-2.1-7 đếm lần 36; B2 #59 (249) = 548 spike; live-check #67 (249) = KHÔNG ĐẠT, tổng live 6.888; ANOMALY MỚI: cell đóng băng ~11:16:23Z.
- **T7-250** (34.133 B / `01d23ece…`): CA #81 = run 22eb6192 SUCCEEDED cf 65 s → TÍNH (T7 phán) — họ CA 54→55, SUCCEEDED chuỗi 4→5; F-218 33→34 (case #34 = 22eb6192); (c2) GIỮ 11; CA #82 CHƯA PHÁN; OUTAGE không mới trong cửa sổ đầy đủ đợt 249 (gap max 1.799,945 s < 1.900 s; tổng GIỮ 22).
- **T56-250** (25.053 B / `55f873ee…`): POSTBOOT #210 = PASS (đề xuất), 4 poll byte-identical PASS 816 B / `0b7645e7`; POSTBOOT #209 = KHÔNG ĐỦ BẰNG CHỨNG; reboot lần 29; prune 119: 0 ứng viên, 0 xóa, queue 61→61, tồn đọng GIỮ 35; STALE 20→20 GIỮ; F-249-T56-9 ĐÃ GIẢI QUYẾT; 0 cửa W1; 0 vi phạm gate.
- **T8-250** (30.889 B / `3e87e500…`): harness 6/6 trên #210; O8 FULL PASS trên #210 (WebKit 21/21 ×2 + Chromium 21/21; O8 DONE 12:48:58Z; chuỗi đề xuất 3→4); kẹt #32 KHÔNG tái diễn (F-250-T8-4); 86n2-P1 sạch 3→4; kẹt cộng dồn GIỮ 45; WATCHDOG-137 = 0.
- **T4-250 / T9-250: CHƯA nộp cờ lúc P4 viết.** T9 có DRAFT-LIMITS + file .out trên đĩa (theo T2 §7: pin #208 n=78/78, 0 CEIL; pin #209 n=78, 18 CEIL).
- Nợ đứng (không đổi): file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side); cell đóng băng ~11:16:23Z đợt này — nguyên nhân chưa xác định (T9-250/host-side theo dõi).

## §16. Evidence — file + md5

- Kit P4: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round250-p4/` — report harness `parity250-report-run{1,2,3}.json` (+ bản copy per-attempt); `scratch/` chứa toàn bộ script, log, output phân tích và bản copy output P3 (tiền tố `p3-*250-out.txt`).
- Harness: run1 101.918 B / `0926d623e71f0241c8737d6ef18efd42`; run2 101.918 B / `2f8987797fd0598e782d31e03d046348`; run3 101.918 B / `37650f5eb4b3e2392c9fe573a1cd1342`.
- Analyze P4: `scratch/analyze250-p4-out.txt` 189.723 B / `8e56f4511fc59859f624c4a919b2eb08` (= P3 analyze, byte-identical). Clamp-scan P4: `scratch/clamp-scan250-p4-out.txt` 9.553 B / `e40d10ba81838e0bb5446ac2b6143dba` (= P3 clamp-scan, byte-identical).
- Guard: `scratch/playfalse250-out.txt` 2.229 B; `scratch/playfalse-ab250-p4-out.txt` 2.520 B; `scratch/failstop250-test.log` 210 B.
- DECODE scan: `scratch/decode-scan250-out.txt`, `scratch/birth-scan250-out.txt` (753 dòng), `scratch/birth-scan250-filtered.txt` (2 dòng).
- Batch: `scratch/batch250-progress.log`; `scratch/parity250-test.log` (PASS 40 test); `scratch/wide-rederive-250.log` (KET HOP 20/20 | band 20/20 | WIDE 20/20).
- P3 LIMITS: `docs/PHASE9_ROUND250_P3_LIMITS.md` 53.344 B / `7a8f9034d3e4e2992d61687d10d96a62` (ổn định từ 12:43Z).
- Script mới/đổi đợt này (stage — xem §17): `scripts/parity250-run.mjs`, `scripts/parity250-run-test.mjs`, `scripts/playfalse250-run.mjs`, `scripts/playfalse-trigger250.test.ts`. `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ 243).
- P3 kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round250-p3/` — 6 probe JSON `audio-probe-250-longA-300s-gop300-720p-{normal-long,normal-a,normal-b,normal-c,normal-d,smoke}.json` + các output analyze/drule/extract/final/flush-pool/jlive/pf/r2p + `driver-250.log`, `build250.log`, `analysis250.log`.

## §17. Phụ lục reboot + stage list

- Reboot #209→#210 11:31:24Z, lần 29 liên tiếp, TRƯỚC khi mở đợt 4m27s; #209 sống 5.633 s; boot #210 btime 1796643084, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508`; không có reboot mới tới lúc P4 viết (kiểm lại 12:50:51Z).
- Stage (file text, NUL-delimited, xem `~/workspace/repo-1-push/paths-loop/phase9-round250-p4.txt`): `docs/PHASE9_ROUND250_P4_LIMITS.md`, `docs/PHASE9_ROUND250_P4_LIMITS.md.done`, `scripts/parity250-run.mjs`, `scripts/parity250-run-test.mjs`, `scripts/playfalse250-run.mjs`, `scripts/playfalse-trigger250.test.ts`. KHÔNG stage `dist/` hay binary. KHÔNG PUSH.
