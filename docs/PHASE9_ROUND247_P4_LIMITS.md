# PHASE9_ROUND247_P4_LIMITS.md — P4-247: Harness N2a lần 49 + đối chiếu P3 độc lập (Editing Core)

Đợt 247 = đợt thứ 55 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 02:35:51Z 07/12/2026 (09:35:51 +07). Hạn cờ ~04:35Z,
hạn cứng 05:35:51Z 07/12/2026 (12:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) harness N2a lần 49 (3 lượt, verdict GIỮ CHƯA
hay khác); (2) F-240-P4-1 fail-stop còn giữ không; (3) đối chiếu chéo
độc lập với P3-247 (J/N11b/guard) — báo từng mục KHỚP/lệch kèm bằng
chứng số; (4) batch build/test/wide. Kết quả: **N2a 55/56 ×3, chỉ N2a
rớt — GIỮ CHƯA (lần 49)**; **fail-stop VẪN GIỮ**; **P3↔P4 17/17 hạng
mục KHỚP** (1 đính chính nhãn script của P4 + 1 lỗi prose nhỏ của P3
§3, xem §13.2/§13.3); **guard (A) 0 clamp (i) tại mép dưới**; **N11b
0 điểm mới** (tải cao lúc click); **reboot #205→#206 03:31:10Z, lần
thứ 25 liên tiếp**.

## §0. Kết luận trước (đọc 30 giây)

- **Harness N2a lần 49: 55/56 ×3** — bit-identical cả 3 lượt; chỉ N2a
  rớt (worstErr +0,398 st ở −12/215 Hz). **N2a GIỮ CHƯA (lần 49).**
- **F-240-P4-1 fail-stop VẪN GIỮ** (test fake marker: 3× BLOCKED →
  FAIL-STOP rc=3, batch dừng đúng).
- **Guard (A) trên driver thật: 0 clamp (i) tại mép dưới** — clamp
  (i) duy nhất của 246 KHÔNG tái diễn; playFalse 0 mọi pass/pha;
  mock + A/B + kịch bản P3: TẤT CẢ PASS; NOFIX vẫn cho pf=1.
- **P3↔P4 đối chiếu: 17/17 KHỚP** (analyze byte-identical,
  clamp-scan byte-identical md5 `b73765a8…`, r2p/drule/J15/J12/vọt,
  J live 38/38, flush, N11b, re-decode, demux, RMS=0, PFR, pf/
  replay, drift/clusters, sampler, holdMax, quét DECODE, reboot).
  Phát hiện mới: (1) P3 §3 ghi "thiếu 12,484 s / 17,497 s" — đó là
  **decode-sau**, thiếu thật là **0,484 s / 5,287 s** (drule của P3
  cũng ghi 12,484/17,497 là decode-sau); (2) script drift-stats
  của P4 đếm over-bar trên mẫu kept — số "THO 663" là **số lọc**,
  số thô đúng là **674** (analyze, khớp P3 §10).
- **Sampler v2: BẬT lần 3 liên tiếp** (early-rate 10/20 = 50,0% >
  15%) — P4 xác minh độc lập sampler được minh oan (Pearson
  flush~samplerON r=+0,005, n=62) — **nợ (15.4)-246 ĐÃ ĐÓNG.**
- **N11b: 0 điểm mới — GIỮ n=60, median 2,559 s, ĐẠT 53/60** (cả 4
  pass loadPreClick load1 > 1,2 — lần đầu 0 điểm mới).
- **Reboot #205→#206 03:31:10Z, lần 25 liên tiếp** — giết harness
  run3 attempt 2 giữa chừng (log partial) + volkey run 1 attempt 1
  của P2; không mất dữ liệu phán xét nào của P4.
- **P2-247 (đã nộp): tone 0/56 ĐẠT** (max 0,047270 dB, chuỗi 1→2);
  **vid 0/28 ĐẠT** (max 0,079108 dB); **volkey A 1/2** (run 2 vượt
  0,006 dB — F-247-P2-2 đề xuất); **volkey B ĐẠT**; **đồng hồ THEO
  DÕI** (1/2 pass yên 4/4); **đề xuất GIỮ ngưỡng warmup ≥ 300**
  (không hạ ≥ 290); **F-247-P2-1 TỰ BÁO: pan-q1 attempt 1 lọt cửa
  DECODE S1** — đúng file P4 quét thấy trong cửa S1 (xem §14).
- **P1-247: CHƯA NỘP lúc P4 viết LIMITS này** (~03:52Z) — P4 không
  phán thay P1 (stabilize / smoothing-window).
- **Verdict đề xuất (parent quyết FINAL ở §14.2-247): CHẤP NHẬN CÓ
  ĐIỀU KIỆN** — như 246: harness + guard + cross-check đều đạt,
  nhưng N2a GIỮ CHƯA, N11b 0 điểm mới, volkey A 1/2 (F-247-P2-2
  chờ quyết), đồng hồ THEO DÕI, F-247-P2-1 chờ quyết.

## §1. Harness N2a — LẦN 49: 55/56 ×3 (chỉ N2a rớt)

- **Run 1 (02:44:11Z, #205):** rc=1 (đúng kỳ vọng khi có case rớt),
  report 101.917 B, md5 `3cac540f8a7ae4697e6c0f67178cca30`.
- **Run 2 (02:46:22Z, #205):** rc=1, report 101.918 B, md5
  `3aa29ee32bd49a3df465055eb48c1519`.
- **Run 3 (03:34:29Z, #206 — attempt 3, xem dưới):** rc=1, md5
  `9082076f24b7b6e93be90aaaa8ef64fe`.
- **N2a bit-identical cả 3 lượt:** worstErr 0,39800236722239146 st,
  worstAM 0,533859756390392, worstSB 0,16009137668798298;
  +12 889 Hz err +0,176 st AM 0,453; −12 215 Hz err −0,398 st AM
  0,525; +7 663,4785796780179 Hz err +0,111 st; −7 289,56533754218526
  Hz err −0,243 st. (md5 file khác nhau do timestamp/metadata của
  run, không phải do số đo — số N2a giống hệt từng chữ số.)
- **55/56 ×3 — chỉ N2a rớt, mọi case khác PASS cả 3 lượt.**
  **N2a GIỮ CHƯA (lần 49).** (Lần 48: 55/56 ×3 — không đổi.)
- **Run 3 — 3 attempt (bài học về gate + reboot):**
  - Attempt 1: ABORTED đúng lúc 02:48:26Z — marker DECODE lên
    giữa run; gate-run kill đúng process group, 0 process sống sót;
    wrapper sau đó BLOCKED precheck ở attempts 2–20 và **EXHAUSTED
    20 attempts lúc 03:08:30Z, rc=3** (wrapper chết; record ABORT
    chỉ còn trong bộ nhớ wrapper — được append muộn vào log
    attempt-1 lúc 03:30:01Z, sau GO 03:28:12Z; ghi rõ là late
    write trong chính dòng log).
  - Attempt 2: chạy tay sau GO (~03:30Z) — **bị giết ~03:31Z bởi
    reboot #205→#206**; log `parity247-run3-attempt2-stdout.log`
    PARTIAL (17.039 B, dừng giữa chừng ở section N5, không có
    report) — giữ nguyên làm bằng chứng, không dùng làm số đo.
  - Attempt 3: chạy tay (precheck 03:32:48Z CLEAN → gate-run →
    copy report), hoàn tất rc=1; report lưu
    `parity247-report-run3-attempt3.json` + canonical
    `parity247-report-run3.json`. **Đây là run 3 phán xét.**

## §2. Boot / reboot — #205→#206 lúc 03:31:10Z, lần thứ 25 liên tiếp

- **Mở đợt trên #205** (btime 1796600721 = 23:45:21Z 06/12,
  boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` — khớp brief,
  T01-247 survey 12/12, P3-247 §0, P2-247 §0).
- **REBOOT #205→#206 lúc 03:31:10Z** (btime mới 1796614270,
  boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd`, `who -b` Dec 7
  03:31, wtmp bắt đầu 03:31:28Z) — **lần thứ 25 liên tiếp** không
  lên kế hoạch; **#205 sống 13.549 s** (1796614270 − 1796600721).
  P4 xác minh trực tiếp 03:38:51Z (`/proc/stat` btime 1796614270);
  T5-247 độc lập xác nhận cùng mốc 03:31:10Z + 13.549 s + lần 25.
- **Ảnh hưởng lên P4:** driver P3 xong 03:28:12Z (trước reboot);
  harness run1/run2 + mock + A/B + fail-stop chạy trên #205;
  run3 attempt 3 + batch + toàn bộ script phân tích của P4 chạy
  trên #206 (phân tích chỉ đọc offline JSON của #205 — số đo
  không bị ảnh hưởng). Không file nào của P4 mất do reboot
  (kit ở hidden_files trên đĩa bền; không để file phán xét ở /tmp).
- **T01-247 "không có reboot mới" LỖI THỜI** (đo 02:40Z, trước
  reboot — cùng mẫu 246; P3-247 §15 ghi nhận). Marker 135→136
  (T01 đề xuất cho #205) — parent quyết ở §14.2-247; (m) #206 thô
  + POSTBOOT #206 → T2/T56-248.

## §3. Fail-stop F-240-P4-1 — VẪN GIỮ

- Test với fake marker trong `/tmp/failstop247-test/` (3 attempt,
  sleep 1): **3× BLOCKED precheck** → `FAIL-STOP: tsc247-fromroot
  rc=3 — batch DUNG, khong sang buoc sau (F-240-P4-1)`, exit 3,
  không bước nào sau đó chạy. **F-240-P4-1 fail-stop VẪN GIỮ.**
- Test chạy 02:49:37Z trong cửa D1 — chỉ ghi vào /tmp + stdout;
  bản copy vào scratch làm sau GO. Không ghi file nào vào repo hay
  hidden_files trong cửa. (Xem §14.)
- Log: `scratch/failstop247-test.log` (210 B).

## §4. Guard (A) — mock + A/B + kịch bản P3: TẤT CẢ PASS (trên #205)

- **Mock `playfalse247-run.mjs` rc=0:** fingerprint fired ctxT=
  15,38, ph=270,6 (pc=1 po=31 hlr=1 pf=0); trigger n=89,
  outsideBy=170, window [240.6, 270.6], base 30040; negative control
  hlr delta 7, pf 0; unit control playSegment(29870)=false,
  (30040)=true. Log `scratch/playfalse247-out.txt` (1.786 B).
- **A/B `playfalse-ab247-run.mjs` rc=0: 21/21 ✓, 0 fail**; gồm
  kịch bản P3 3/3 PASS (A outsideBy=67 pc=1 po=1 hlr=1 pf=0; B
  outsideBy=−33; C outsideBy=301, tổng pc=1 po=2 hlr=2 pf=0 sau
  12 tick). FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, hits=0, clamps=1,
  replays=2; NOFIX loop1 pf=1 hbr=1 po=1 pc=1 hlr=0, hits=1.
  Log `scratch/playfalse-ab247-p4-out.txt` (2.032 B) +
  `scratch/p3scenario247-out.txt`.
- **Đối chiếu P3 §7.2:** mock của P3 (trên source guard) cho cùng
  chữ ký: kịch bản A loop1 pc+1 po+1 hlr+1 pf+0, loop2 pc+0 po+1
  hlr+1 pf+0; B trong cửa sổ pc+0; C pc=1 po=2 hlr=2 pf=0 hbr=0
  sau 12 tick; NOFIX pf+1 hbr+1 — **khớp hoàn toàn với mock của
  P4** (khác harness, cùng kết luận). Guard KHÔNG đổi từ 243
  (md5 `5ebec720ac1cd1100f817d99a201294a` — P3 §0 xác minh).
- Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245 (P3-247 §7.2 nhắc lại);
  P4-247 không mở lại.

## §5. playFalse / playClamped / replay — 0 hit + 0 clamp (i) tại mép dưới

- **playFalse 0 mọi pass/pha** (12 ô driver + smoke) — tổng qua
  231–247 GIỮ 13 hit (P3 §7.1; P4 đếm độc lập từ JSON thô, khớp).
- **playClamped Δ tổng 31 (ph1 14, ph2 17):** long 5 (1+4), a 11
  (4+7), b 6 (6+0), c 4 (1+3), d 2 (2+0), smoke 3 (0+3).
  **27 sự kiện = 31 Δ** (4 sự kiện +2: a ph2 idx 3297, b ph1 idx
  247, long ph2 idx 5402, long ph2 idx 5406).
- **31/31 lần clamp ở mép TRÊN 300,2–300,5 (nhánh tickEntry
  (iii)); 0 lần ở mép DƯỚI (nhánh C3-LOOP (i)).** Clamp (i) duy
  nhất của 246 (c ph2 idx 4549, ph 270,4667) **KHÔNG TÁI DIỄN**.
  Chuỗi clamp (i) thật: 243: 2, 244: 2, 245: 0, 246: 1, 247: 0.
- **Replay tại ph ≤270,6: 283 lần** (ph1 239, ph2 44: long 79+6,
  a 37+7, b 36+6, c 44+9, d 43+8, smoke 0+8); clamp-with-replay 0;
  false 0. frozen@270,5333: long 79/1, a 91/1, b 162/1, c 0/67,
  d 1/170, smoke 0/155.
- **Clamp-scan độc lập của P4 byte-identical với P3**
  (`clamp-scan247-out.txt`, md5 `b73765a8…` cả hai) — xem §13.1.

## §6. Bảng 6 pass — đếm độc lập từ JSON thô (countersEnd)

P4 đếm độc lập từ 6 JSON probe của P3 (không dùng file output của
P3). `analyze247-p4-out.txt` của P4 **byte-identical** với
`analyze247-out.txt` của P3 khi sorted-diff (chỉ khác thứ tự pass
— P3 alphabetical a,b,c,d,long,smoke; P4 long,a,b,c,d,smoke; cùng
201.595 B).

| Pass | Records (ph1+ph2) | playFalse Δ | playClamped Δ | holdMax (countersEnd) | Decode đầu | Flush ≥6 s ph1 | J live ph1 | playOk Δ (ph1/ph2) |
|---|---|---|---|---|---|---|---|---|
| long | 6.643 (5.088+1.555) | 0 | 5 (1+4) | 3,1405 s | 4.603 ms | 5/12 | 11/11 | 391/111 |
| a | 4.596 (2.984+1.612) | 0 | 11 (4+7) | 3,0099 s | 4.004 ms | 5/8 | 7/7 | 227/112 |
| b | 4.677 (3.017+1.660) | 0 | 6 (6+0) | 2,6674 s | 3.515 ms | 5/8 | 7/7 | 223/106 |
| c | 4.650 (3.081+1.569) | 0 | 4 (1+3) | 2,9722 s | 4.075 ms | 6/8 | 7/7 | 228/114 |
| d | 4.500 (2.951+1.549) | 0 | 2 (2+0) | **5,0503 s** | 5.096 ms | 4/7 | 6/6 | 229/103 |
| smoke | 2.658 (1.124+1.534) | 0 | 3 (0+3) | 4,4379 s | 20.613 ms | 2/3 | 2/2 | 67/108 |

- **Tổng driver:** 25.066 record; playOk ph1 1.298, ph2 546;
  **J live 38/38 + smoke 2/2 = 40/40** (246: 36/36 — đợt này nhiều
  hơn 2 rebuild: a/b/c 7 thay vì 6/7/6). partialFail = 0 mọi pass.
- **holdMax d = 5,0503 s — cao đáng chú ý** (246 d 2,6151 s;
  smoke 4,4379 s vs 246 2,871 s; long/a/b giảm, c tăng nhẹ).
  holdMax lấy từ countersEnd theo quy ước đứng từ 246 (P3 §12.1
  đồng thuận đợt này: analyze "cuối" = countersEnd mọi pass).
- **Flush ≥6 s ph1: 25/43 (5 pass); mọi pha 32/62** (long 7, a 7,
  b 5, c 8, d 5). Smoke riêng: first 18.947 ms (load1 14,03),
  rebuild ph1 4.843 / 7.653 ms (flush) — không tính vào 25/43
  theo quy ước final\*.py chỉ đếm normal-\*.
- **First-sound idx:** long 263, a 170, b 226, c 217, d 197, smoke
  353 (246: 276/236/217/238/204/272) — khớp P3 §8.
- J live biên hẹp nhất: long 8,168 s, a 6,361 s, b 6,912 s,
  c 8,243 s, d 6,487 s (khớp P3 §2).

## §7. N11b / re-decode / demux

- **N11b — 0 điểm mới (lần đầu tiên kể từ khi theo dõi):**
  loadPreClick1 long 6,68, a 2,85, b 3,85, c 3,24, d 2,17 — **tất
  cả ≥1,2** (cell tải nặng lúc click; smoke first decode load1
  14,03). CHUẨN **GIỮ n=60, total 191,943, mean 3,199, median
  2,559, ĐẠT 53/60**; THAM CHIẾU P4 **GIỮ n=64, total 207,137,
  median 2,528, ĐẠT 56/64**. Baseline asserts của script P4 pass
  (191,943/207,137). P3 §4 giải thích: driver chờ tải đúng luật
  trước mỗi pass (trip load1 < 1,2 VÀ load5 < 2,0, giữ 3 lần;
  load1 lúc launch a 0,29, b 0,76, c 0,62, d 0,77) nhưng tới lúc
  click load1 đã vọt 2,17–3,85. P4 KHÔNG đề xuất nới ngưỡng 1,2 —
  0 điểm đợt này là dữ kiện thật về điều kiện đo.
- **Re-decode [270,300] — 2/5 nhanh hơn:** long −1.305 ms, a
  +174 ms, b +2.905 ms, c −687 ms, d +1.204 ms → **lũy kế 109/140
  → 111/145**. b chậm lại sau lần nhanh ở 246 (−1.693 ms); d chậm
  (246: nhanh −709 ms) — chậm do tải nhất thời (load1 lúc click
  b 3,85, d 2,17), không phải lỗi re-decode (P3 §9 đồng thuận).
- **Demux >900 ms — 4 mới đợt 247** (a rebuild 922 ms, c rebuild
  1.021 ms, d rebuild 997 ms, d rebuild 901 ms — P4 xác minh độc
  lập từ decodeEnds JSON) → **pool 59 → 63**. Smoke first demux
  1.131 ms KHÔNG tính (final247.py của P3 chỉ glob normal-\*.json
  theo định nghĩa — không phải lỗi đếm; P4 ghi rõ để khỏi nhầm).

## §8. Drift S2 — cụm + over-bar đều GIẢM (99 cụm / 674 over-bar thô / 663 lọc)

- **Cluster: 99 (long 19, a 21, b 29, c 16, d 14)** — GIẢM 30 so
  với 129 đợt 246 (long 38→19, a 23→21, b 22→29, c 20→16,
  d 26→14). Long giảm mạnh, chỉ b tăng.
- **Over-bar THÔ (analyze, ph1, 5 pass): 674 (long 95, a 143,
  b 194, c 131, d 111)** — GIẢM 189 so với 863 đợt 246.
  FROZEN+MOVING (analyze): long 91+4, a 139+4, b 188+6, c 128+3,
  d 105+6 = 674. + smoke FROZEN 45 + MOVING 0 = 45; tổng thô 719.
- **S2-lọc (dive, bộ lọc lagging-peak): 663 (long 91, a 142,
  b 193, c 129, d 108)** — thấp hơn thô 11 mẫu (long 4, a 1, b 1,
  c 2, d 3) — cùng số mẫu bị loại như 246 (11).
- **ĐÍNH CHÍNH NHÃN SCRIPT P4 (phát hiện mới, xem §13.2):**
  `drift247-stats.py` đếm over-bar trên mẫu **kept** (sau lọc
  lagging-peak) nên số nó in là "THO over-bar 663" thực chất là
  **số lọc**, không phải số thô. Số thô đúng là **674** (analyze —
  file của P4 byte-identical với P3). Ghi chú làm việc giữa đợt
  của P4 từng ghi nhầm "S2-lọc = thô, 0 mẫu bị loại" — SAI, đã
  đính chính tại đây. Cùng lỗi nhãn tồn tại ở 246 (drift246-stats
  in 852 = số lọc, trong khi thô 246 là 863) nhưng LIMITS 246
  của P4 đã dùng đúng số (863 thô / 852 lọc). Nợ P4-248: đổi nhãn
  script thành "over-bar (kept, sau lọc)".
- **THO med/p90/max (analyze — khớp P3 §10 từng số):** long
  FROZEN 0,222/0,430/0,819, MOVING 0,063/0,148/0,819; a FROZEN
  0,178/0,470/0,793, MOVING 0,078/0,159/0,789; b FROZEN 0,322/
  0,519/0,893, MOVING 0,078/0,156/0,763; c FROZEN 0,222/0,481/
  0,944, MOVING 0,078/0,156/0,944; d FROZEN 0,189/0,448/0,811,
  MOVING 0,081/0,163/0,893; smoke FROZEN 0,333/0,463/0,570,
  MOVING 0,111/0,211/0,489.
- **Cụm lớn nhất từng pass (dive — P4 tính bằng script từ
  clusters JSON, KHÔNG đọc bằng mắt):** long n=15 @ph 240,0000
  (drift −0,585..−0,504); a n=29 @ph 300,3667 (−0,793..−0,552);
  b n=20 @ph 300,4667/300,3667/300,3333 (−0,893..−0,570) + cụm
  n=20 thứ hai @ph 259,9333 (−0,596..−0,519); c n=15 @ph 269,6000
  (−0,581..−0,504); d n=22 @ph 300,3000/300,2333 (−0,726..−0,563).
  **Khớp hoàn toàn P3 §10** — P3 đã sửa cách tính bằng script sau
  đính chính (n)-246 (prose §10-246 sai 4/5 pass); đợt này P3 §10
  ĐÚNG 5/5 (P4 xác minh độc lập).
- **5 cụm đúng tại ph 270,5333 (đều ở pass b: n=9/8/7/5/3, drift
  −0,530 hằng số** — playhead đóng băng tại mép trong lúc hold;
  KHÔNG kèm clamp nào — xem §5). (246: 3 cụm tại 270,5333, đều
  ở pass a.)
- Drift tốt hơn về số lượng (cụm −30, over-bar −189) trong khi
  flush tương đương (25/43 ≥6 s) + sampler BẬT lần 3 + tải cao
  lúc đo — drift do TẢI/điều kiện đo, không phải do fix (A)
  (fix chỉ chạm guard clamp).

## §9. Pool r2p — J15 0/1078, biên 0,318 s KHÔNG ĐỔI (đợt thứ 12)

- **J15: trượt 0/1078; biên nhỏ nhất khi ĐỦ 0,318 s; preload trung
  bình 18,17 s; kích hoạt nhanh-3x 0/1078 (0,0%)** (P4 đếm độc lập,
  khớp P3 §3/drule).
- **J15>15 s: 469 rebuild** (246: 440 → +29); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 580 rebuild** (246: 545 → +35); **phân biệt thật
  (decode-sau >12 s): 20 — +2 MỚI, cả hai ở pass a: a #5
  (decode-sau 12,099 s, J12 preload 25 s) và a #6 (decode-sau
  12,023 s, J12 preload 25 s).** Đây là 2 trường hợp phân biệt
  thật đầu tiên kể từ đợt 243 (chuỗi 18 giữ từ 243 tới 246, nay
  18 → 20). P4 xác minh: không rebuild nào khác đợt 247 có
  decode-sau > 12 s (lớn nhất còn lại: b #3 11,772 s, c #7
  11,479 s) nên đúng 2 mới. (Ghi chú làm việc giữa đợt của P4
  từng ghi "phân biệt thật không đổi" — SAI, đã đính chính tại
  đây theo P3 §3 + kiểm lại từ JSON.)
- **MISS MỚI đợt 247: 0** — cả 38 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2).
- Đánh giá ứng viên (pool 1078 rebuild): D12 trượt 2/1078 (cùng 2
  cũ — xem §13.3 về lỗi prose "thiếu" của P3 §3); D15 trượt
  1/1078; D18 trượt 0/1078; J-max(12,3x+1) trượt 0/1078, biên
  0,318 s; J15-max(15,3x+1) trượt 0/1078, biên 0,318 s; H2 trượt
  0/1078, biên 1,086 s; H3 trượt 0/1078, biên 0,639 s. P4 KHÔNG đề
  xuất đổi luật.
- **Vọt >2×: 74 cặp, 4 mới đợt 247** — a #1 (4,004 → 8,639 s,
  2,16×), b #5 (3,738 → 8,088 s, 2,16×), long #7 (2,886 → 6,388 s,
  2,21×), long #11 (3,002 → 6,832 s, 2,28×). (246: 70 cặp, 4 mới.)
  P4 xác minh độc lập từ decodeEnds ph1 của JSON. >3×: 7; >4×: 2;
  >7,5×: 0; max vẫn 6,61× (213-a #2).

## §10. Sampler v2 — BẬT LẦN 3 LIÊN TIẾP (early-rate 50,0% > 15%) + MINH OAN ĐỘC LẬP

- **Early-rate watcher: long+a 10/20 = 50,0% > 15%** (long 5/12,
  a 5/8 flush ≥6 s ph1) → sampler v2 chạy cho b/c/d. **Chuỗi BẬT:
  2 (246) → 3.** P4 chạy độc lập `early-rate247-p4` — khớp P3 §5.
- Sampler chạy: **b n=50 mẫu, c n=50 mẫu, d n=51 mẫu**; long/a
  n=0; decode 247 có sampler: n=62 (khớp P3 flush-pool).
- **Minh oan độc lập (TRẢ NỢ (15.4)-246):** P4 tính Pearson
  flush~samplerON từ JSON thô (không dùng file P3):
  - Tất cả pha: KHÔNG sampler (long+a) n=27 med=6.088 mean=6.039
    slow≥6 s=14/27 | CÓ sampler (b+c+d) n=35 med=6.100 mean=6.065
    slow≥6 s=18/35 — gần như giống hệt.
  - Pearson flush~samplerON: **r=+0,005 (n=62, tất cả pha);
    r=+0,093 (n=43, ph1-only).**
  - ph1 median: KHÔNG sampler 5.964 ms (n=20) vs CÓ sampler
    7.241 ms (n=23) — chênh ~1,3 s, n nhỏ, nhiễu load (load1 lúc
    mở: long 6,68, a 2,85, b 3,85, c 3,24, d 2,17 — không đơn điệu
    theo sampler) — không đủ kết luận sampler gây chậm.
  - 247-only Pearson flush~load1@end: r=+0,061 (n=62).
  - Đối chiếu P3 flush-pool247: Pearson flush~load1mean r=+0,189,
    flush~cpumean r=+0,379 (n=1.676, pool); sampler per-sample
    |r| < 0,25 (n=35: chromeCpu +0,124, nodeCpu +0,130, iowait
    −0,113, steal +0,079, busy −0,222, D −0,121, await −0,028,
    util +0,127).
- **Kết luận: sampler v2 ĐƯỢC MINH OAN độc lập — tương quan
  flush~sampler ~0 ở cả hai cách tính (binary của P4 + per-sample
  của P3); nguyên nhân chính flush chậm VẪN CHƯA XÁC ĐỊNH** (flush
  chiếm ~85% thời gian decode; chậm cả khi load thấp lẫn khi
  sampler tắt). Nợ (15.4)-246 **ĐÃ ĐÓNG** (phần minh oan); nợ
  nguyên nhân flush chậm vẫn mở.

## §11. RMS=0 (A) / PFR

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 5 pass driver** (idx=[]
  mọi pass); **smoke: 1 mẫu idx 716** (t=56.612 ms, ctxT 30,110,
  ph 289,6, loaded=1, c.rb=1 — P4 kiểm trực tiếp từ JSON; ph
  289,6 KHÔNG phải mép 270,5333, không liên quan guard (A); chỉ
  1 mẫu ≈ 10 ms, KHÔNG phải khoảng lặng dài). **(B) chuỗi ≥3 = 0
  mọi pass driver + smoke.**
- **Lỗi in của extract lặp lại:** `extract247-out.txt` in smoke
  "1 mau idx=[]" (không liệt kê idx) — cùng lỗi như 246; số idx
  chi tiết lấy từ `final247-out.txt` ([716]) — P3 §8 ghi nhận,
  P4 xác minh độc lập từ JSON.
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke): **GIỮ
  0** (đã đứt từ 245 — đợt này driver sạch nhưng smoke có 1 mẫu).
  Theo cách đếm riêng 5 pass driver: **0 → 1 (HỒI PHỤC — lần đầu
  driver sạch kể từ 245, sau khi đứt ở 246 vì b 1 mẫu).** P4 ghi
  CẢ HAI số để parent quyết cách đếm đứng — không giấu số nào
  (như P3 §8).
- **PFR: 0/255** — 0 record pfr ở cả 6 pass (smoke 2.658 record +
  5 JSON driver 25.066 record = 27.724 record); lũy kế 249 (qua
  246) + 6 lần load đợt 247 = 255; tử số 0 + 0 = 0 (lệ pha-1-only
  (k)-244; cả 6 pass đều 0 nên hai cách đếm trùng nhau đợt này).

## §12. Batch — DONE 03:37:34Z, BATCH-RC=0, tất cả attempt 1 (trên #206)

- **tsc-fromroot rc=0** (03:35:58Z, 0 errors), **tsc-appsweb rc=0**
  (03:36:48Z), **vite rc=0** (03:37:13Z) → bundle
  **`index-Cu9SxG-G.js`, 1.795.844 B, md5
  `80d1006fd50aa64caa6d80c54680fbd5`**; **parity-test PASS 40 test**
  rc=0 (03:37:24Z); **wide KET HOP 20/20 | band 20/20 | WIDE 20/20**
  rc=0 (03:37:34Z; run1 10/10 + run2 10/10; non-m12 band-only 70/70;
  −12 maxAM=0,240 max|errSt|=0,030 max|errStWide|=0,030).
- Batch chạy trên boot MỚI #206 (sau reboot). Bundle KHÁC bundle
  driver của P3 (`index-C5Xb7cL3.js`, 1.794.641 B, md5
  `e7e4c5270f7299098584722eb0baa78b`) — P1-247 đổi code sau build của
  P3 (P3 §0: P1 sửa `stabilizePreview.ts` 02:44:54Z trong cửa sổ
  build của P3; P2 §1: bundle mới chứa thay đổi của luồng khác —
  chủ đề đợt 247: stabilize — không phải thay đổi audio). Mọi đo
  của P3 đều trên C5Xb7cL3 (bundleBefore = bundleAfter ở cả 6 JSON);
  batch của P4 (tsc/vite/parity-test/wide) chạy trên Cu9SxG-G —
  ghi rõ để khỏi nhầm hai bundle.
- **Bundle xác minh độc lập 3 lần byte-identical:** dist được
  rebuild ~03:35Z bởi một luồng khác (cùng file Cu9SxG-G, theo
  P2 §1) + rebuild 03:37:12Z bởi batch của P4 + P2 build lại
  03:46:27–03:46:53Z — cả ba cho cùng md5 `80d1006f…` (P2 §1/§5).
  Build xác định (deterministic) trên cùng source.
- `dist/` KHÔNG stage, theo quy tắc đứng. P1-247 chạy vite dev
  server riêng ở port 5560 (config khác; không xung đột quan sát
  được với batch của P4).
- Logs: `scratch/batch247-progress.log`, `tsc247-{fromroot,
  appsweb}.log`, `vite247.log`, `parity247-test.log`,
  `wide-rederive-247.log`.

## §13. Đối chiếu P3/P1/P2 độc lập — 17/17 KHỚP + 2 phát hiện mới

### 13.1. Bảng đối chiếu P3 (17 hạng mục — P4 đếm độc lập từ JSON thô)

| # | Hạng mục | P3 | P4 (độc lập) | Kết quả |
|---|---|---|---|---|
| 1 | analyze (records/playOk/playClamped/holdMax/first-decode/flush/J-live/first-sound) | analyze247-out.txt 201.595 B | analyze247-p4-out.txt 201.595 B | **KHỚP** (byte-identical khi sorted-diff, chỉ khác thứ tự pass) |
| 2 | clamp-scan (27 sự kiện = 31 Δ, 0 (i)) | clamp-scan247-out.txt md5 `b73765a8…` | clamp-scan247-p4-out.txt md5 `b73765a8…` | **KHỚP** (byte-identical) |
| 3 | r2p/drule (J15 0/1078 biên 0,318; D12 2/1078; D15 1/1078; D18 0/1078; H2 0/1078 biên 1,086; H3 0/1078 biên 0,639; MISS mới 0; 4 vọt mới) | drule247/r2p247-out.txt | r2p247-p4-out.txt (chỉ khác 17 dòng chi tiết thêm) | **KHỚP** (số giống hệt; prose "thiếu" của P3 §3 xem §13.3) |
| 4 | J live 38/38 + smoke 2/2 | §2 | phase247-p4-out.txt | **KHỚP** |
| 5 | Flush ph1 25/43, mọi pha 32/62 + pool medians | §6 / flush-pool247 | phase247-p4-out.txt | **KHỚP** |
| 6 | N11b n=60, median 2,559, mean 3,199, ĐẠT 53/60, 0 điểm mới | §4 | n11b247-p4-out.txt | **KHỚP** (sorted list giống hệt) |
| 7 | Re-decode 2/5 nhanh hơn, lũy kế 111/145 | §9 | final247 (P3) + kiểm từ JSON | **KHỚP** |
| 8 | Demux >900 ms: 4 mới, pool 59→63 | §6 / flush-pool247 | xác minh từ decodeEnds JSON | **KHỚP** |
| 9 | RMS=0 (A): 5-pass driver 0, smoke idx 716; extract in "idx=[]" | §8 | kiểm trực tiếp từ JSON | **KHỚP** |
| 10 | PFR 0/255 | §11 | đếm từ 6 JSON (27.724 record) | **KHỚP** |
| 11 | pf/playOk/replay 283 (ph1 239, ph2 44) | §6/§7.1 / pf247 | replay247-p4-out.txt + phase247-p4-out.txt | **KHỚP** |
| 12 | Drift clusters 99 + cụm lớn nhất 5/5 pass | §10 | dive clusters (script, không đọc mắt) | **KHỚP** (P3 §10 ĐÚNG 5/5 đợt này) |
| 13 | Drift over-bar thô 674 / lọc 663 | §10 | analyze (674) + dive (663) | **KHỚP** (nhãn script P4 xem §13.2) |
| 14 | Sampler: early-rate 50,0%, BẬT 2→3, b/c/d n=50/50/51, decode n=62; minh oan \|r\|<0,25 | §5/§6 | early-rate247-p4 + sampler-xcheck247 (r=+0,005) | **KHỚP** |
| 15 | holdMax countersEnd (long 3,1405 / a 3,0099 / b 2,6674 / c 2,9722 / d 5,0503 / smoke 4,4379) | §10/§12.1 | phase247-p4-out.txt | **KHỚP** |
| 16 | Quét DECODE: S1 1 file (P2), D1 0, G1 0, repo-1 0 | §13.1 | quét độc lập §14.2 | **KHỚP** |
| 17 | Reboot #205→#206 03:31:10Z, lần 25, #205 sống 13.549 s | §13.2 | xác minh trực tiếp 03:38:51Z | **KHỚP** |

**Tổng: 17/17 KHỚP.** Không có lệch số liệu nào giữa P3 và P4 đợt
này. Hai phát hiện mới dưới đây đều là lỗi diễn đạt/ghi nhãn,
không phải lệch số đo.

### 13.2. Phát hiện mới (1): nhãn script drift-stats của P4 SAI — số "THO 663" là số lọc

- `drift247-stats.py` đếm over-bar trên mẫu **kept** (sau bộ lọc
  lagging-peak) nên dòng nó in "THO over-bar … 663" thực chất là
  **số lọc**; số thô đúng là **674** (từ analyze — file của P4
  byte-identical với P3). Ghi chú làm việc giữa đợt của P4 từng
  ghi "S2-lọc 663 = thô, 0 mẫu lagging-peak bị loại" — **SAI, đã
  đính chính ở §8**. Số mẫu bị loại đúng là 11 (long 4, a 1, b 1,
  c 2, d 3) — bằng 246. Cùng lỗi nhãn tồn tại ở 246 (drift246-stats
  in 852 = số lọc, thô 246 là 863) nhưng LIMITS 246 của P4 đã dùng
  đúng số. **Nợ P4-248: đổi nhãn script thành "over-bar (kept, sau
  lọc lagging-peak)"** để khỏi nhầm lại.
- Không ảnh hưởng số liệu phán xét: P3 §10 ghi đúng cả hai số
  (674 thô / 663 lọc); P4 xác minh cả hai độc lập.

### 13.3. Phát hiện mới (2): P3 §3 ghi "thiếu 12,484 s / 17,497 s" — đó là decode-sau, không phải thiếu

- P3 §3: "D12 trượt 2/1078 (cùng 2 cũ: 224-a #1 thiếu 12,484 s;
  226-c #7 thiếu 17,497 s)". P4 kiểm từ JSON + drule của chính P3:
  - 224-a rebuild#1: decode-sau **12,484 s**, preload-D 12,000 s,
    **thiếu = 0,484 s**.
  - 226-c rebuild#7: decode-sau **17,497 s**, preload-D 12,210 s,
    **thiếu = 5,287 s**.
  - `drule247-out.txt` dòng 2 của P3 ghi trượt là
    `[('224-…-a', 1, 12.484), ('226-…-c', 7, 17.497)]` — 12,484 /
    17,497 là **decode-sau**, không phải thiếu. Biên 0,391 s khớp
    cả hai phía.
- Đây là lỗi prose của P3 §3 (cùng họ với lỗi prose §10-246 đã
  đính chính ở (n)-246). Số liệu gốc (drule) ĐÚNG; chỉ prose ghi
  sai nhãn. P4 ghi rõ để T10/parent khỏi trích sai số "thiếu".

### 13.4. Đối chiếu P1-247 / P2-247 (P4 đọc trực tiếp LIMITS, không dùng số của họ làm nguồn quyết cho đo của P4)

- **P2-247 ĐÃ NỘP** (37.511 B, ~03:51Z): tone 0/56 ĐẠT (max
  0,047270 dB, chuỗi 0/56 1→2); vid 0/28 ĐẠT (max 0,079108 dB);
  volkey A 1/2 (run 1: 0,208 dB ĐẠT; run 2: 0,306 dB VƯỢT 0,006 dB
  — F-247-P2-2 đề xuất; run 3 cross-check 0,198 dB ĐẠT, cùng bundle
  mới → vượt là nhiễu đo); volkey B ĐẠT (0,0305/0,0406 dB);
  postfix ĐẠT (parity 0,0126 dB); đồng hồ THEO DÕI (1/2 pass yên
  4/4: q1 sạch 4/4, q3 2/4); **đề xuất GIỮ ngưỡng warmup ≥ 300**
  (không hạ ≥ 290 — bằng chứng: 247-a 317 frame → 0/4 phản bác
  246-b 294 frame → 3/4); (A) cơ chế ĐẠT, đồng hồ THEO DÕI;
  **F-247-P2-1 TỰ BÁO** (pan-q1 attempt 1 lọt cửa DECODE S1 — đúng
  file P4 quét thấy, xem §14); F-243-P2-1 VẪN ĐÓNG; F-242-P2-3 GIỮ.
  P2 xác minh độc lập reboot #205→#206 03:31:10Z, lần 25, #205
  sống 13.549 s; volkey run 1 attempt 1 chết theo reboot (chạy lại
  sạch 03:33:00Z). P2 build lại 03:46:27Z cho bundle byte-identical
  `80d1006f…` với batch của P4.
- **P1-247: CHƯA NỘP lúc P4 viết LIMITS này** (~03:52Z; workdir
  `round247-p1/` có `headed-parity/` ảnh mới nhất 03:42Z — P1 vẫn
  đang làm). P4 không phán thay P1 về stabilize / smoothing-window
  (nợ P1-247 từ 246: MAE footage rung tệ hơn sau khi bỏ zoom floor
  — stab10 15,00 → 22,43). T10/parent lấy verdict P1 từ LIMITS
  P1 khi nộp.
- T01/T5/T7-247 đã nộp (xem P3 §15): T01 survey boot #205 12/12
  (câu "không reboot mới" lỗi thời sau 03:31:10Z); T5 replay #205
  FULL 172/172 EXACT (đề xuất), pin #205 KHÔNG GHIM (đề xuất
  FINAL), E-247 vẫn mở; T7 CA #79 = run fa6949e4 CHƯA PHÁN, OUTAGE
  không mới, tổng outage GIỮ 21, (m) #205 thô 64,553/64,753/64,855
  ms (chậm nhất từ trước tới nay).

## §14. Gate + DECODE/W1 — P4: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 14.1. Cửa marker DECODE của P3 (P4 dùng đúng biên của P3 §13.1)

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke) | 02:48:26 | 02:51:50 | smoke (#205) | Smoke chính thức, exit=0 |
| D1 (driver run 1) | 02:51:56 | 03:28:12 | long+a+b+c+d (#205) | exit=0; 5/5 OK att1; GO 03:28:12Z |
| G1 (khe) | 02:51:50 | 02:51:56 | — | 6 s, 0 file |

P2 ghi biên hơi khác do đồng hồ luồng lệch ~1 s (#1 kết thúc
~02:51:45Z, #2 đóng ~03:28:05Z; GO của P2 03:28:20Z) — P4 dùng biên
của P3 §13.1 (marker driver) làm chuẩn quét, như 246.

### 14.2. Quét DECODE độc lập của P4 (find `-newermt` theo 3 cửa, biên tường minh; phạm vi: toàn bộ hidden_files + `repo-1/docs` + `repo-1/apps/web/src` + `repo-1/benchmarks` + `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; loại trừ `round247-p3/` — cùng phạm vi và biên với P3 §13.1)

- **Cửa S1 02:48:26–02:51:50Z: 1 file ngoài round247-p3** — P2
  `round247-p2/pan247q1-results-crosscheck.json`,
  mtime 02:49:14.814Z. **P2 TỰ BÁO là F-247-P2-1** (LIMITS P2 §6):
  attempt 1 chạy 02:48:14–02:49:14Z, marker lên 02:48:26.670Z
  (12,6 s sau khi chạy bắt đầu), gate sạch 02:48:11Z trước run;
  lần chạy hạ xuống cross-check, q1 phán xét là attempt 2 chạy
  sạch 03:28:28–03:29:15Z. P4 CHỈ GHI NHẬN sự kiện (khớp cả file
  lẫn mốc giờ với quét của P3 §13.1) — **KHÔNG gán số vi phạm**;
  T10/parent phán (tiền lệ 241–246).
- **Cửa D1 02:51:56–03:28:12Z: 0 file.**
- **Khe G1 02:51:50–02:51:56Z: 0 file.**
- **Repo-1: 0 file trong cửa.**
- **Tổng trong 2 cửa: 1 file ngoài round247-p3** (khớp P3 §13.1
  từng file).
- **Tự thân P4: 0 file với mtime trong S1 hoặc D1** (find trực
  tiếp trên `round247-p4/`). Test fail-stop chạy 02:49:37Z trong
  cửa D1 nhưng chỉ ghi vào /tmp + stdout; bản copy vào scratch
  làm sau GO.
- **Lần kiểm gate của P4:** kit setup CLEAR 02:41:52Z; harness
  run1/run2 CLEAR; mock/A-B CLEAR; fail-stop test (fake marker
  /tmp) CLEAR theo thiết kế test; run3 attempt 1 ABORTED đúng khi
  marker lên 02:48:26Z (gate-run kill process group); run3 attempt
  3 precheck CLEAR 03:32:48Z; batch CLEAR; mọi script phân tích
  CLEAR (03:32–03:52Z); sampler-xcheck CLEAR 03:41:31Z; ghi LIMITS
  này CLEAR 03:52:14Z.

### 14.3. Tự phán của P4: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

- Mọi lần ghi repo của P4 (4 script, LIMITS, paths) đều sau gate
  CLEAR và ngoài cửa DECODE. Mọi lần ghi hidden_files (reports,
  logs, outputs phân tích) đều sau GO 03:28:12Z hoặc gate CLEAR.
- **W1 toàn đợt: CHỜ T4-247/T10** — không có file marker
  W1-ACTIVE nào tồn tại lúc P4 viết; thư mục T4 có
  `NHAP-247-T4.txt` + blockers-list tới 03:30, không nhắc W1;
  T4 LIMITS chưa nộp. P4 không xác nhận thay T4. P2-247: 0 cửa W1
  trong thời gian P2 làm việc. T5-247 tự báo 0 vi phạm DECODE/W1
  (gate chặn đúng 1 lần viết lúc 02:48:37Z).

## §15. F-numbers / nợ / 2 mâu thuẫn (n)(11)/(12) đợt 245 — ĐÃ GIẢI QUYẾT

### 15.1. (n)(11) holdMax P3 vs P4 đợt 245 — P4 ĐÚNG; P3-245 §10 SAI ở a/b (P3-246 §12.1 đồng thuận)

Không thay đổi đợt này. Quy ước holdMax từ countersEnd vẫn đúng
đợt 247 (P3 §12.1 + P4 §6 khớp mọi pass).

### 15.2. (n)(12) chênh lệch đếm DECODE 47 vs 48 file đợt 245 — P4 ĐÚNG; tổng = 48 (P3-246 §12.1 đồng thuận)

Không thay đổi đợt này. Quét DECODE 247 của P4 khớp P3 §13.1
từng file (S1: 1, D1: 0).

### 15.3. F-numbers đợt 247 (P4)

| F | Trạng thái đợt 247 | Ghi chú |
|---|---|---|
| F-240-P4-1 (fail-stop) | **VẪN GIỮ** | Test fake marker: 3× BLOCKED → FAIL-STOP rc=3 (§3) |
| F-247-P2-1 (P2 tự báo: pan-q1 attempt 1 lọt cửa DECODE S1) | **MỚI — parent quyết** | P4 quét thấy đúng 1 file đó trong S1 (§14.2); P2 đã hạ run xuống cross-check |
| F-247-P2-2 (P2 đề xuất: volkey A run 2 vượt 0,006 dB) | **MỚI — parent quyết** | Run 1 0,208 ĐẠT + run 3 cross-check 0,198 ĐẠT cùng bundle mới → vượt là nhiễu đo (P2 §3.9) |
| F-243-P2-1 | **VẪN ĐÓNG** | kfvol W1 R không lặp lại đợt thứ 4 liên tiếp (0,0305/0,0406 dB ≤ 0,049 dB) |
| F-242-P2-3 | **GIỮ** | Unit test không có test suite (vitest thoát 1 dù 22 nhóm assert PASS) |
| F-218 / (c2) | Xem T7-247 | T7: F-218 31→32; (c2) 8→9 (P3 §15) |

### 15.4. Nợ chuyển tiếp

- **ĐÃ ĐÓNG đợt này:** (a) nợ (15.4)-246 — P4 xác minh độc lập
  sampler được minh oan (r=+0,005, §10); (b) lỗi prose "cụm lớn
  nhất" §10-246 của P3 — P3 đã tính bằng script, P4 xác minh
  ĐÚNG 5/5 đợt này (§8/§13.1).
- **Vẫn mở:**
  1. Nguyên nhân chính flush chậm VẪN CHƯA XÁC ĐỊNH (flush ~85%
     thời gian decode; chậm cả khi load thấp lẫn sampler tắt).
  2. N11b 0 điểm mới đợt này — nếu các đợt sau vẫn 0 điểm vì tải
     nền cao, parent xem xét đo N11b trong cửa yên hơn hay chấp
     nhận đợt 0 điểm (P3 §4 ghi nhận, không đề xuất đổi ngưỡng).
  3. Ngưỡng warmup ≥ 300 vs ≥ 290 — **P2 đề xuất GIỮ ≥ 300**
     (không hạ); parent quyết FINAL ở §14.2-247.
  4. P1-247 verdict (stabilize / smoothing-window — nợ P1 từ 246:
     MAE footage rung tệ hơn sau khi bỏ zoom floor) — chờ LIMITS
     P1.
  5. Nhãn script drift-stats của P4 ("THO over-bar" thực chất là
     số lọc) — sửa ở P4-248 (§13.2).
  6. Volkey A run 2 vượt 0,006 dB + kfvol run 2 W1 R biên mỏng
     (0,0084 dB) — theo dõi đợt 248 (F-247-P2-2 chờ quyết).
  7. Đồng hồ media THEO DÕI (1/2 pass yên 4/4) — theo dõi đợt 248.
  8. Cửa sổ đầu vid outlier −0,555 dB (pass d, lớn nhất từ trước
     tới nay) — chuỗi 4/4 sạch đứt lại; theo dõi đợt 248.
  9. Cửa DECODE của P3 dày (2 cửa/đợt, khe chỉ ~5 s) + watcher
     không kill run đang chạy (gốc F-247-P2-1, tồn tại từ
     F-245-P2-2/F-246-P2-1) — cần cơ chế phối hợp lịch đo / kill
     run khi có cờ (T10/parent quyết).
  10. (m) #203/#205 FINAL + #204/#205 thô → FINAL (T2-247);
      Replay #205 + pin #205 (T5/T9-247); POSTBOOT #205/#206
      (T56-247); marker 135 → ? (T01-248); CA #79 (T7-247).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round247-p4/` (copy từ round246-p4, sed
  246→247; sửa sau sed: `scratch/r2p247-p4.py` re-add glob
  round246-p3, `scratch/n11b247-p4.py` baseline 246; xóa outputs
  cũ của 246 — bản gốc còn trong `round246-p4/`).
- Scripts phân tích (scratch): `analyze247-p4.py`,
  `phase247-p4.py`, `n11b247-p4.py`, `replay247-p4.py`,
  `clamp-scan247.py` (bản P3, P4 chạy lại), `drift247-p4.py`,
  `drift247-stats.py`, `early-rate247-p4.py`, `r2p247-p4.py`,
  `sampler-xcheck247` (tính Pearson từ JSON thô).
- Outputs: `parity247-report-run{1,2,3}.json` (+ per-attempt),
  `analyze247-p4-out.txt` (201.595 B), `phase247-p4-out.txt`,
  `n11b247-p4-out.txt`, `replay247-p4-out.txt`,
  `clamp-scan247-p4-out.txt`, `drift247-p4-out.txt`,
  `drift247-stats-out.txt`, `early-rate247-p4-out.txt`,
  `r2p247-p4-out.txt` (259.091 B), `sampler-xcheck247-out.txt`,
  `playfalse247-out.txt`, `playfalse-ab247-p4-out.txt`,
  `p3scenario247-out.txt`, `failstop247-test.log`,
  `batch247-progress.log`, `tsc247-{fromroot,appsweb}.log`,
  `vite247.log`, `parity247-test.log`, `wide-rederive-247.log`,
  `longA247-normal-{long,a,b,c,d}-clusters.txt/.json` (dive),
  `p3-{analyze,clamp-scan,drule,extract,final,flush-pool,jlive,
  pf,r2p}247-out.txt` (bản copy outputs P3 để đối chiếu).
- **Giao phẩm (6 entry — xem paths file):**
  `scripts/parity247-run.mjs`, `scripts/parity247-run-test.mjs`,
  `scripts/playfalse247-run.mjs`,
  `scripts/playfalse-trigger247.test.ts`,
  `docs/PHASE9_ROUND247_P4_LIMITS.md` + `.done` (0 byte).
  `dist/` KHÔNG stage. `reverseAudioWiring.ts` KHÔNG stage lại
  (md5 không đổi từ 243).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**

## §17. Phụ lục reboot (P4 xác minh trực tiếp)

| Phép đo P4 | Thời gian (Z) | Boot | Kết quả |
|---|---|---|---|
| Kit setup + 4 script repo | 02:40–02:42 | #205 | Xong trước reboot |
| Harness run1 | 02:44:11 | #205 | **Xong trước reboot** — 55/56, md5 `3cac540f…` |
| Harness run2 | 02:46:22 | #205 | **Xong trước reboot** — 55/56, md5 `3aa29ee3…` |
| Mock + A/B guard | ~02:43–02:46 | #205 | **Xong trước reboot** — 21/21 ✓ |
| Fail-stop test (fake marker /tmp) | 02:49:37 | #205 | **Xong trước reboot** — FAIL-STOP rc=3 (chỉ ghi /tmp + stdout) |
| Harness run3 attempt 1 | 02:48:26 | #205 | ABORTED do DECODE (không phải reboot); wrapper EXHAUSTED 03:08:30Z |
| Harness run3 attempt 2 | ~03:30–03:31 | #205→#206 | **CHẾT theo reboot** — log PARTIAL 17.039 B, không report |
| Harness run3 attempt 3 | 03:34:29 | #206 | **Xong sau reboot** — 55/56, md5 `9082076f…` (run 3 phán xét) |
| Batch (tsc/vite/test/wide) | 03:35:58–03:37:34 | #206 | **Xong sau reboot** — BATCH-RC=0, bundle `Cu9SxG-G` |
| Mọi script phân tích P4 | 03:32–03:52 | #206 | Đọc offline JSON #205 — số đo không bị ảnh hưởng |

- P3 driver (smoke + 5 pass) chạy hết trên #205, xong 03:28:12Z
  (trước reboot); P3 analysis chạy lại trên #206 sau khi lần đầu
  bị reboot giết giữa `final247.py` (P3 §13.2).
- P2 volkey run 1 attempt 1 (~03:30:40–03:31:10Z) chết theo reboot
  (không kịp ghi file; chạy lại sạch 03:33:00Z — P2 §6.1).
- Không cửa DECODE nào straddle reboot đợt này (cửa D1 đóng
  03:28:12Z, trước reboot 03:31:10Z — như 246, khác 245).
