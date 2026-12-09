# PHASE9 ROUND 245 — P4 LIMITS (harness N2a + đối chiếu P3 + batch)

Đợt 245 = đợt thứ 53 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 17:35:51Z 06/12/2026 (00:35:51 +07 07/12). Hạn cờ
~19:35Z, hạn cứng 20:35:51Z. KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) harness đầy đủ + N2a lần 47; (2) fail-stop
F-240-P4-1; (3) đối chiếu P3-245 đầy đủ (14/14 như 244); (4) nợ test
skip > 1 s — phối hợp P3. Kết quả: **harness 55/56 ×3 (chỉ N2a,
bit-identical 242/243/244); fail-stop VẪN GIỮ; đối chiếu P3 KHỚP
14/14; batch tsc/vite/parity/wide đều PASS attempt 1; kịch bản C
(skip) 3/3 PASS — P3 đề xuất ĐÓNG nợ skip, parent quyết.**

## §0. Nền — provenance (P4 kiểm trực tiếp trên đĩa)

- **Aggregate-244 bản parent THẬT: 83.498 B / `c957e9a6`, 17 bullet
  (a)–(q)** — P4 đọc lúc mở đợt; **§14.2-244 ĐÃ BỊ ĐIỀN SẴN bởi lượt
  cron 21:35 +07 (PRE-FILL #39), KHÔNG phải đợt sạch; đợt sạch GIỮ
  27; tổng điền sẵn 38 → 39; (q) parent-244 = 23 → T10-245 = 24.**
- **GAP lúc P4 viết: §172 đã append** — T01-245 append 17:47Z (gate
  CLEAR) theo §14.2-244 bản parent.
- **Boot lúc mở đợt: #201** (btime 1796571775 = 15:42:55Z, boot_id
  `70780d92-49ec-4411-be1d-831df3d21f8e` — P4 kiểm trực tiếp
  `/proc/stat` btime + `uptime -s` + boot_id lúc mở đợt; T01-245
  survey 12/12 KHỚP độc lập; T5-245 đồng thuận). **REBOOT
  #201→#202 lúc 18:01:13Z** (btime mới 1796580073, boot_id mới
  `f6fe816f-46ce-4866-aac0-bc56da76f2fa`), **lần thứ 21 liên tiếp**
  (P3 §13.2); **#201 sống 8.298 s.** Reboot xảy ra GIỮA ĐỢT, đúng
  lúc smoke vừa xong. **Smoke chạy trên #201; mọi đo driver chạy
  trên #202.** Số boot #202 = kế tiếp sau #201 theo chuỗi survey
  T01 (không có boot trung gian); T01-245 nộp cờ 17:47Z TRƯỚC
  reboot nên chưa khảo sát #202 — T01-246 xác nhận trong survey
  (xem §17).
- **P3 LIMITS đã nộp lúc P4 viết** (19:20Z, 41.858 B) — P4 đọc toàn
  bộ trước khi viết LIMITS này; đối chiếu §14 dùng file đó +
  file out của P3 (coppy gate-checked sang `round245-p4/scratch/
  p3-*.txt` lúc 19:05Z).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: CHƯA QUYẾT (chờ T8/P2)

| # | Hạng mục | Kết quả đợt 245 | Ghi chú |
|---|---|---|---|
| 1 | Harness N2a | **55/56 ×3, chỉ N2a, lần 47, bit-identical 242/243/244** (§2) | GIỮ CHƯA theo (k)-232 |
| 2 | Fail-stop F-240-P4-1 | **VẪN GIỮ** — 3× BLOCKED precheck, exit 3 (§3) | Bằng chứng §3 |
| 3 | Guard (A) mock/A-B/C | **Mock + A/B 17/17 + P3 scenario 3/3 PASS, kịch bản C (skip) PASS** (§5) | 0 clamp (i) live (§6) |
| 4 | playFalse driver | **0 hit mọi pass/pha** — tổng GIỮ 13 (§6) | 304 replay, 0 false |
| 5 | J live ph1 | **36/36 rebuild, 0 trượt + smoke 2/2** (§7) | Biên hẹp nhất 6,007 s |
| 6 | J15 / J12 | **0/1004, biên 0,318 s KHÔNG ĐỔI (đợt thứ 10)**; J15>15 s: 410 (thật 5); J12>12 s: 512 (thật 18, +1) (§10) | Pool 968 → 1004 |
| 7 | N11b | **n 55 → 56, median 2,473 → 2,474 s, ĐẠT 52/56** (chỉ a-245 mới đủ điều kiện) (§8) | b/c/d/long không tính |
| 8 | RMS=0 (A) | **0 mẫu ở 5 pass driver; smoke 2 mẫu idx 514–515** — chuỗi sạch toàn-6-pass 2 → 0 (ĐỨT); chuỗi 5-pass-driver 2 → 3 (§12) | Hai cách đếm, xem §12 |
| 9 | PFR | **0/243** — 0 record pfr ở cả 6 pass, cả hai pha (§12) | Lệ pha-1-only (k)-244 |
| 10 | Re-decode [270,300] | **4/5 nhanh hơn** (b CHẬM HƠN +1.789 ms — lần đầu), lũy kế 100/130 → 104/135 (§8) | b là lần chậm đầu tiên |
| 11 | Drift S2 | **117 cụm / 763 over-bar (thô ph1)** — XẤU HƠN 244 (77/600) (§9) | Tải cao + sampler |
| 12 | Flush ≥6 s | **ph1 20/41, mọi pha 29/60** — XẤU HẲN 244 (0/33, 0/48) (§8) | Sampler v2 BẬT lần đầu |
| 13 | Sampler v2 | **BẬT cho b/c/d** (early-rate 11/21 = 52,4% > 15%) — chuỗi BẬT 0 → 1 (§11) | Lần đầu sampler chạy |
| 14 | Batch | **tsc 0 lỗi ×2, vite ✓, parity-test 40 PASS, wide 20/20 — tất cả attempt 1** (§13) | Bundle `Cj9J5E80` |
| 15 | Gate | P4 0 vi phạm W1, 0 vi phạm DECODE (tự thân); repo-1: 0 file trong cả 3 cửa DECODE (§15) | 47–48 file ngoài repo trong cửa — parent phán |

**FULL PASS: CHƯA QUYẾT** — P4 không phán thay T8/P2 (chưa nộp lúc
P4 viết, ~19:24Z); phần đo của P4: harness/J/N11b/playFalse đều
ĐẠT, nhưng flush + drift + re-decode (b) xấu hơn đợt 244 rõ rệt
(dưới tải cao + sampler lần đầu chạy).

## §2. Harness — 55/56 ×3, chỉ N2a, lần thứ 47 (trên #201)

- **run1:** generatedAt 2026-12-06T17:43:59.166Z, md5
  `8c97cd939795944b9b8f06ef323eb155`, 101.918 B, 55/56, rc=1.
- **run2:** 17:45:10.431Z, md5 `344315e23046aeeb4a95c2ad2f0cd627`,
  101.917 B, 55/56, rc=1.
- **run3:** 17:46:52.084Z, md5 `ebe5509d577966bd349c1547f7bff184`,
  101.918 B, 55/56, rc=1.
- Cả 3 lần precheck gate CLEAN; báo cáo lưu theo attempt + bản
  canonical trong `round245-p4/`.
- **N2a identical cả 3 lần và bit-identical với 242/243/244:**
  worstErr 0,39800236722239146 st, worstAM 0,533859756390392,
  worstSB 0,16009137668798298; +12 domFreq 889 Hz err +0,176 st
  AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525; +7 domFreq
  663,4785796780179 err +0,111 st; −7 domFreq 289,56533754218526
  err −0,243 st. Chỉ fail case N2a-pitch-artifact-440.
- Diff run1↔run2 và run1↔run3: chỉ 4 giá trị timing ffmpeg
  (chirp/longA/polluted/longB).
- **Verdict: GIỮ CHƯA theo (k)-232** — N2a lần thứ 47 chưa PASS.

## §3. Gate / reboot / driver — P4 kiểm độc lập

- **Harness/mock/fail-stop chạy 17:42–17:49Z trên #201, trước mọi
  marker DECODE** (marker DECODE đầu tiên của P3 ~17:59:05Z).
- **Smoke (P3):** marker đặt 17:58:51Z; reboot 18:01:13Z giết
  run-smoke trước lệnh `rm` → marker STALE tới khi P3 gỡ tay
  18:02:59Z; smoke JSON ĐẦY ĐỦ (2.891.216 B, 2.441 record,
  countersEnd có mặt, viết 18:01:13Z, boot #201).
- **Driver run 1 (P3):** 18:03:01–18:03:50Z, P3 kill tay (orphan
  probe + chrome kill theo PID, ports đã free) — lý do: run 2
  khởi động lại với `BOOT_NUM=202` (run 1 thiếu env số boot).
- **Driver run 2 (P3):** 18:04:40–18:55:45Z, 5 pass đều OK ngay
  attempt 1, không W1 abort, không retry; marker GO 18:55:45Z
  (kết thúc bình thường). Long OK 18:10:26, a OK 18:18:16, b OK
  18:23:37, c OK 18:29:01, d OK 18:55:45 (d bị chậm bởi load gate:
  GOOD2 idle-wait 18:36:33→~18:51, probe launch 18:51:53).
- **Bundle driver:** `apps/web/dist/assets/index-CM0QArU3.js`,
  1.794.448 B, md5 `383f5ef7e8ca85e91b1ac05c23b716a4` — P4 tự kiểm
  (size + md5 khớp `build245.log` của P3). Guard trong bundle:
  `windowJustRebuiltAtCtxSec` ×11, `clampSampleOffsetToWindow`
  ×4 (P4 đếm bằng grep). Build lần 1 (~17:51Z) FAIL tsc: TS6133
  `STABILIZE_MAX_SHIFT_PX` never read trong file P1-245 mới
  (`stabilizePreview245P1.test.ts`) — file của P1, P1 sửa; P3
  không động vào.
- **Cả 6 JSON hợp lệ**, bundle `index-CM0QArU3.js` cả hai đầu,
  abortedW1=false, hog=false.

## §4. Fail-stop F-240-P4-1 — VẪN GIỮ

- **Test 17:47:41–17:47:43Z trên #201, canonical ngay attempt 1**
  (không lỗi setup như attempt 1 đợt 244): bản copy của
  `wait-batch245.sh` với 3 attempt + fake marker qua env
  `GATE_FLAG` trong `/tmp/failstop245-test/` (check-gate245.sh +
  gate-run245.sh copy vào; sleep 60→1 trong bản test).
- **3× BLOCKED precheck bởi fake marker** →
  `FAIL-STOP: tsc245-fromroot rc=3 — batch DUNG, khong sang buoc
  sau (F-240-P4-1)`, exit 3.
- Kiểm sau test: `/tmp/failstop245-test/` chỉ chứa FAKE-MARKER + 3
  script — KHÔNG có log tsc/appsweb/vite/test/wide, tức các bước
  sau đã không chạy.
- Log: `round245-p4/scratch/failstop245-test.log` (1.557 B).
- Hardcode đã biết, KHÔNG sửa: "EXHAUSTED 20 attempts" (test chỉ
  có 3) và "sleep 60" (test sleep 1).

## §5. Fix (A) guard — mock + P3 scenario + A/B đều PASS (17:46–17:48Z, #201)

- **Guard source** `apps/web/src/lib/reverseAudioWiring.ts` md5
  `5ebec720ac1cd1100f817d99a201294a` — KHÔNG ĐỔI từ 243/244.
  **NOFIX** md5 `4ef19ee74757f9c18fbc2b0cd6172ef2` (pre-fix 242) —
  byte-identical 243/244/245. File test P3
  `reverseAudio245P3.test.ts` byte-identical bản 244 modulo thay
  244→245 + thêm kịch bản C (xem dưới).
- **Mock P4** (`scripts/playfalse245-run.mjs`, RC=0): fingerprint
  nổ tại ctxT=15,38, ph=270,6: dPc=+1, dPo=+1, dHlr=+1, dPf=0
  (pc=1 po=31 hlr=1 pf=0); trigger n=89, outsideBy=170, window
  [240,6, 270,6], base 30040. Đối chứng âm: pc delta 0, hlr delta
  7, pf 0. Đối chứng unit: playSegment(29870)=false,
  playSegment(30040)=true. Lưu `scratch/playfalse245-out.txt`
  (2.676 B).
- **P3 scenario — P4 chạy lại độc lập** (`node
  --experimental-strip-types
  apps/web/src/lib/reverseAudio245P3.test.ts`, RC=0): **3/3 PASS.**
  - **A:** seg@270,6 freeze@270,5333, outsideBy=67, window2
    [240,5330, 270,5330], base 30107; loop1 pc=1 po=1 hlr=1 pf=0
    hbr=0 relStart=0; loop2 pc=0 po=1 hlr=1 pf=0.
  - **B:** outsideBy=−33, loop1 pc=0 po=1 hlr=1 pf=0
    relStart=0,033.
  - **C (MỚI — biên skip):** segOffset=29806, outsideBy=301 mẫu
    (0,3010 s); totals sau 12 tick poll pc=1 po=2 hlr=2 pf=0
    hbr=0 — **PASS**: ngoài 0,3 s vẫn CLAMP, không skip, không
    false. (P4 chạy lần đầu lúc ~17:48Z chỉ thấy 2/2 vì file lúc
    đó chưa có C; chạy lại 19:23Z trên file hiện tại: 3/3 PASS —
    khớp P3 §7.2 từng số.)
- **A/B** (RC=0): **17/17 PASS.** FIX A: loop1 pc=1 po=1 hlr=1
  pf=0 hbr=0, hits=0, clamps=1, replays=2. NOFIX A: loop1 pf=1
  hbr=1 po=1 pc=1 hlr=0, hits=1. Lưu
  `scratch/playfalse-ab245-p4-out.txt` (1.990 B).
- **Nợ test skip > 1 s:** P3-245 đã làm xong phía chứng minh —
  hằng số trong source P4 tự kiểm: `REVERSED_AUDIO_SEGMENT_SEC =
  0.5` (dòng 69), `REVERSED_AUDIO_DRIFT_TOLERANCE_SEC = 0.12`
  (dòng 72) → độ cũ tối đa qua đường hold ≈ 0,62 s < cổng 1 s;
  kịch bản C kiểm phía còn lại của cổng tới 0,301 s và PASS. P3
  đề xuất parent **ĐÓNG nợ với kết luận KHÔNG-THỂ-NỔ-QUA-HOLD**
  (P3 §7.4); P4 đồng thuận với đề xuất này nhưng KHÔNG tự đóng —
  parent quyết ở §14.2-245.

## §6. playFalse / playClamped — driver thật (bundle guard)

- **playFalse 0 mọi pass/pha** (12 ô + smoke) — tổng qua 231–245
  GIỮ 13 hit (P3 §7.1).
- **playClamped: Δ tổng 26** (ph1 9, ph2 17): long 3 (0+3), a 7
  (3+4), b 5 (3+2), c 7 (2+5), d 4 (1+3), smoke 0. (244: tổng 51
  — đợt này ÍT HƠN HẲN vì long ph1 0 clamp và a/b/c/d ph1 ít hơn.)
- **Mép dưới 270,5333 (nhánh (i) C3-LOOP): 0 lần** (243: 2,
  244: 2 — lần đầu kể từ 243 KHÔNG có clamp (i) trong driver
  thật). Phân bố 26 lần: @300,27–300,53 = 19; @300,20–300,27 = 6;
  1 lần khác @300,1667 (c ph1 idx 240, dưới ngưỡng 300,2 một chút,
  vẫn nhánh (iii): dhlr=+0). Tất cả đều nhánh (iii) mép trên.
- **Replay tại ph ≤270,6: 304** (ph1 261, ph2 43): long 97
  (90+7), a 52 (44+8), b 48 (38+10), c 54 (46+8), d 50 (43+7),
  smoke 3 (0+3); **false 0.** (244: 278.)
- **Frozen@270,5333: 394** (long 0, a 66 (65/1), b 88 (86/2),
  c 174 (96/78), d 2 (0/2), smoke 64 (0/64); 244: 650).
- **Kết luận như P3 §7.3:** 0 clamp (i) KHÔNG phải guard hỏng —
  304 lần replay đều lặp thành công ngay vì đoạn nằm TRONG cửa sổ
  mới sau rebuild; mock A + C chứng minh (i) vẫn nổ đúng khi đoạn
  thực sự ngoài mép. Cơ chế (A) ĐẠT lần 8 (P3 §14).

## §7. Bảng 6 pass (countersEnd + phase + analyze — P4 tính độc lập)

| Pass | Rec | playFalse | playClamped | playOk ph1/ph2 | holdMax (s) | Rebuild ph1 | Decode đầu (ms) | loadPreClick |
|---|---|---|---|---|---|---|---|---|
| long | 5.915 | 0 | 3 | 381/109 | 4,058 | 14 | 9.807 | 5,67 |
| a | 4.878 | 0 | 7 | 226/113 | 2,569 | 5 | 3.958 | 0,65 |
| b | 4.584 | 0 | 5 | 236/106 | 2,778 | 5 | 2.807 | 3,12 |
| c | 4.800 | 0 | 7 | 225/117 | 2,752 | 6 | 5.933 | 1,27 |
| d | 4.969 | 0 | 4 | 222/107 | 2,664 | 6 | 4.527 | 5,09 |
| smoke (#201) | 2.441 | 0 | 0 | 66/95 | 3,942 | 2 | 18.473 | 16,12 |

- **Tổng playOk:** ph1 1.356 (1.290 driver + 66 smoke), ph2 647
  (552 + 95). (244: ph1 1.438, ph2 608, smoke 56/83 — ph1/ph2
  driver đều THẤP HƠN vì ít record hơn: driver 25.146 record vs
  36.127 ở 244, do tốc độ lấy mẫu chậm hơn dưới tải cao + sampler
  — P3 §6; mọi pass exit=0, JSON đầy đủ, không partialFail.)
- **J live ph1: 36/36 rebuild, 0 trượt + smoke 2/2** (244: 28/28
  — nhiều hơn 8 vì long 14 rebuild thay vì 8 và c/d 6 thay vì 5).
  Biên hẹp nhất ph1: long 8,221 s (#13, decode 10,191 ms,
  preload 18,412 s), a 7,079 s (#3, 7,921 ms, 15 s), b 7,231 s
  (#4, 8,538 ms, 15,769 s), c 6,007 s (#6, 8,993 ms, 15 s), d
  7,412 s (#4, 7,588 ms, 15 s). (P4 tính độc lập từ phase output
  — khớp P3 jlive245.)
- **Flush ≥6 s ph1: long 10/15, a 1/6, b 1/6, c 4/7, d 4/7 =
  20/41** (244: 0/33); mọi pha 29/60 (244: 0/48). Smoke riêng:
  2/3 ph1 (first 17,420 s, rebuild #1 5,704 s, #2 6,030 s).
- **Rebuilds ph1:** long 14, a 5, b 5, c 6, d 6, smoke 2.
  partialFail 0, preloadFallback 0, preloadEsc 0 mọi nơi.
- **Tiếng đầu (first sound) idx:** long 282, a 209, b 108,
  c 220, d 246, smoke 336 (244: 198/180/195/109/159/327 — MUỘN
  HƠN mọi pass, nhất là long 282 vs 198 — trùng tải cao lúc mở
  pass).

## §8. N11b / re-decode / demux

- **N11b CHUẨN: n=56, total 171,113, mean 3,056, median 2,474,
  ĐẠT 52/56.** Chỉ a eligible (loadPreClick1 0,65 < 1,2;
  firstDecode 3,958 s); long 5,67, b 3,12, c 1,27, d 5,09 đều
  KHÔNG eligible (c vượt ngưỡng chỉ 0,07). Baseline assert PASS
  (CHUẨN base55 total 167,155; THAM CHIẾU P4 base59 total
  182,349). THAM CHIẾU P4: n=60, total 186,307, mean 3,105,
  median 2,474, ĐẠT 55/60. THAM CHIẾU P3 (CHUẨN+long-245) không
  tính được (long không eligible).
- **Re-decode [270,300]:** long 9,807 vs 3,812 (−5,995 ms, flush
  −5,621); a 3,958 vs 3,705 (−253, flush −247); **b 2,807 vs
  4,596 (+1,789, flush +1,727 — CHẬM HƠN)**; c 5,933 vs 3,195
  (−2,738, flush −2,772); d 4,527 vs 3,700 (−827, flush −978).
  **4/5 nhanh hơn; lũy kế 100/130 → 104/135.** b là lần re-decode
  CHẬM ĐẦU TIÊN trong 135 lần (trước đó 100/130 đều nhanh hơn) —
  chậm do tải (sampler chạy trong pass b + load1 lúc redecode
  cao), không kèm partialFail hay playFalse.
- **Demux >900 ms: 9 mới đợt 245** (tất cả long rebuild: 973,
  1.127, 1.344, 1.025, 908, 902, 1.209, 1.226, 1.273 ms);
  **pool 48 → 57.** P4 đếm độc lập từ JSON: đúng 9 giá trị trên
  ở 5 pass normal. Smoke có thêm 2 (redecode 963 ms, rebuild
  1.206 ms) — NGOÀI thước đứng (thước chỉ đếm pass normal, như
  244 đã loại demux 914 ms của smoke-244); ghi rõ để không ai
  đọc nhầm tổng thành 11.
- **Flush pool (165 file):** first (cold) ph1 n=147 med 2,409
  mean 3,182 max 17,898; rebuild ph1 n=920 med 3,227 mean 4,231
  max 16,669; re-decode ph2 n=142 med 1,922 mean 2,561 max
  11,486; all ph1 n=1.067 med 3,111 mean 4,086 max 17,898.
  Pearson flush~load1mean r=+0,204 (n=1.550); flush~cpumean
  r=+0,375. flush/tổng decode: n=1.550 min 0,48 med 0,85 mean
  0,84 max 0,96.

## §9. Drift S2 — 117 cụm / 763 over-bar (XẤU HƠN 244: 77/600)

- **Cluster: 117** (long 53, a 16, b 13, c 15, d 20) — TĂNG 40 so
  với 77 đợt 244 (long 16, a 22, b 13, c 13, d 13). Long tăng mạnh
  nhất (16 → 53).
- **Over-bar (thô ph1, từ analyze — byte-identical P3/P4):
  763** (long 273, a 96, b 171, c 113, d 110) — TĂNG 163 so với
  600 đợt 244. Đối chiếu thô: FROZEN over-bar (long 258, a 92,
  b 168, c 109, d 107) + MOVING (long 15, a 4, b 3, c 4, d 3) =
  763; + smoke FROZEN 49 + MOVING 3 = 52; tổng thô 815.
- **S2-lọc của P4 (bộ lọc lagging-peak |dp|≤24 & |dph|≥0,15):
  747** (long 265, a 94, b 170, c 110, d 108) — thấp hơn thô 16
  mẫu do bộ lọc loại 16 mẫu lagging-peak (long 8, a 2, b 1, c 3,
  d 2). P4 tính lại độc lập ph1-không-lọc = 763, KHỚP analyze.
  Số headline đợt này lấy 763 (khớp P3 §10); số lọc 747 ghi rõ
  ở đây để không ai đọc nhầm thành lệch. (244: S2 600 vs thô 601
  — chênh chỉ 1; đợt này chênh 16 vì nhiều mẫu lagging-peak hơn
  dưới tải cao.)
- **Medians (S2):** long 0,200, a 0,115, b 0,133, c 0,130,
  d 0,141. **Max:** long 1,593 (@idxKept 833, t=73.918,0,
  ph=276,47, peakHz 2476), a 0,593, b 0,837, c 0,604, d 0,604.
- **Analyze drift (med/p90/max):** long 0,193/0,470/1,704;
  a 0,115/0,363/0,667; b 0,133/0,463/0,837; c 0,130/0,363/0,604;
  d 0,141/0,415/0,604; smoke 0,178/0,459/0,619 (FROZEN over-bar
  49, MOVING 3).
- **THO med/p90/max (FROZEN):** long 0,233/0,485/1,593; a
  0,141/0,430/0,593; b 0,241/0,496/0,837; c 0,196/0,444/0,604;
  d 0,215/0,448/0,604; smoke 0,267/0,481/0,619. (244: long
  0,081/0,322/0,719 — med/p90 FROZEN CAO HƠN HẲN mọi pass driver
  đợt này, nhất là long med 0,081 → 0,233 và max 0,719 → 1,593.)
- **Cụm lớn nhất / max-drift từng pass (dive):** long biggest
  n=19 @ph 270,3000 (drift −0,726..−0,563, t 89,5–90,1 s);
  max|drift| cluster n=3 @ph 276,4–276,47 (+1,341..+1,593);
  a biggest n=20 @250,1667; b biggest n=80 @300,27–300,33 (vùng
  clamp, drift −0,837..−0,519, t 16,4–18,7 s); c biggest n=16
  @249,7000; d biggest n=17 @269,7667. **KHÔNG có cụm nào đúng
  tại ph 270,5333** (khác 244: long có cụm 2 tại 270,5333).
- **holdMax (countersEnd):** long 4,058, a 2,569, b 2,778,
  c 2,752, d 2,664, smoke 3,942 s. (P3 §10 ghi a 2,200 / b 2,348
  — xem ghi chú lệch §14 mục 15; số P4 lấy từ countersEnd JSON
  + phase output của chính P4.)
- Ghi nhận: drift xấu hơn toàn diện — trùng với flush chậm
  (20/41 ≥6 s) + sampler BẬT lần đầu + tải cao lúc đo (load1
  5–16 lúc long/smoke). Drift do TẢI/điều kiện đo + sampler,
  không phải do fix (A).

## §10. Pool r2p — 170 file / 1.004 rebuild (244: 165/968)

- **J15: trượt 0/1004; preload TB 17,94 s; kích hoạt nhanh-3x
  0/1004 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (244: 0/968, cùng biên 0,318 s — **đợt thứ 10 liên tiếp**.)
- **J-max(12,3x+1): trượt 0/1004, biên 0,318 s. D-san12: trượt
  2/1004** (cùng 2 cũ: 224-a #1 thiếu 0,484 s; 226-c #7 thiếu
  5,287 s). **H2: trượt 0/1004, biên 1,086 s. H3: trượt 0/1004,
  biên 0,639 s.**
- **J15 >15 s: 410 rebuild** (244: 382 → +28), **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI** (209-long ×4, 226-c ×1),
  0 mới.
- **J12 >12 s: 512 rebuild** (244: 481 → +31), **phân biệt thật
  (decode-sau >12 s): 18 — +1 so với 244.** +1 là **245-long #6:
  decode-trước 8,121 s → J12 25,363 s, decode-sau 12,210 s > 12 s
  → PHÂN BIỆT** (P4 kiểm bằng logic cand của script). Liệt kê:
  209:6, 214:1, 217:2, 224:2, 225:1, 226:3, 229:1, 242:1, 245:1.
- **Vọt >2×: 68 cặp** (was 62; **+6 mới đợt 245**, đều theo
  phương pháp seq_of ph1-only của pool): a #3 3,313→7,921 =
  2,39×; a #5 2,742→6,739 = 2,46×; b #1 2,807→5,904 = 2,10×;
  c #4 3,618→8,316 = 2,30×; c #6 3,988→8,993 = 2,26×; d #4
  2,733→7,588 = 2,78×. Max pool vẫn 6,61× (213-a #2); >3×: 7;
  >4×: 2; >7,5×: 0. (Đếm theo decodeEnds cho 8 cặp — 2 cặp thừa
  là re-decode ph2, KHÔNG tính theo seq_of của pool; lấy 6.)
- **MISS MỚI đợt 245: 0** — cả 36 rebuild đợt này đều ĐỦ cả 3
  luật (D12/H3/H2) theo drule.

## §11. Sampler v2 — BẬT LẦN ĐẦU (early-rate 52,4% > 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** P4 kiểm độc lập bằng
  `early-rate245.py` (copy từ round244-p3): long+a = 11/21 =
  52,4% (long 10/15, a 1/6 flush ≥6 s, ph1) — **identical với
  log watcher của P3** ("EARLY-RATE long+a: 11/21 = 52,4%",
  SAMPLER245-ON tạo 18:18:31Z). Watcher kiếp 1 chết theo reboot
  18:01:13Z; kiếp 2 khởi động lại 18:02:59Z (P3 §5).
- **Sampler chạy: b n=49 mẫu, c n=50 mẫu, d n=51 mẫu**
  (conc245-b/c/d.log 32.023/32.642/33.359 B); long/a n=0.
  Decode 245 có sampler: n=60 dòng (đều ở b/c/d).
- **Chuỗi BẬT: 0 (244) → 1 (MỞ CHUỖI MỚI — lần đầu sampler v2
  chạy kể từ khi theo dõi).** 242: ON(1), 243: OFF, 244: OFF,
  245: ON(1) → chuỗi BẬT nay = 1. Lần BẬT đúng luật (f)-221
  (flush chậm — 20/41 ph1 ≥6 s), KHÔNG phải lỗi đo.
- Tương quan flush~sampler: P3 KHÔNG tự tính thêm hệ số tổng
  hợp — ghi rõ để T10/parent khỏi tưởng đã có. Ghi nhận thô:
  chromeCpu trong cửa sổ decode của b/c/d ≈ 124–137%.

## §12. RMS=0 (A) / PFR

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 5 pass driver**
  (long/a/b/c/d — analyze + extract, idx=[] mọi pass);
  **(B) chuỗi ≥3 = 0 mọi pass driver.**
- **Smoke: 2 mẫu RMS=0 idx [514, 515]** (t=49.232/49.242 ms,
  ctxT 21,899, ph 290,53333333333336, loaded=1, c.rb=1; (B)
  chuỗi ≥3 = 0 — chỉ 2 mẫu liên tiếp ≈ 20 ms, KHÔNG phải khoảng
  lặng dài). Vị trí ph 290,5333 — KHÔNG phải mép 270,5333, không
  liên quan guard (A). Đây là lần đầu smoke có mẫu RMS=0 kể từ
  đợt 243 (244: smoke 0 mẫu).
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke):
  **2 → 0 (ĐỨT — vì smoke 2 mẫu).** Theo cách đếm riêng 5 pass
  driver: **2 → 3 (đợt sạch thứ ba liên tiếp về RMS=0 ở
  driver).** P4 ghi CẢ HAI số như P3 §8 để parent quyết cách đếm
  đứng — KHÔNG giấu số nào. (P4 lần đầu đếm inline 269/263/284/
  282/306/342 là SAI — đếm mọi record ph1+ph2 có rms==0; BỎ số
  đó, lấy số analyze ở trên.)
- **PFR: 0 record trong cả 6 JSON, cả hai pha** (smoke 2.441 +
  driver 25.146 record). **Lũy kế: 0/243** (0/237 + 6 lần load
  đợt 245). Theo lệ pha-1-only của parent (k)-244 — đợt này cả
  hai cách đếm trùng nhau (cả 6 pass đều 0). (244: smoke ph2 có
  3 rec — đợt này smoke SẠCH cả hai pha.)

## §13. Batch — tsc/vite/parity/wide (trên #202, 19:08–19:15Z)

- **tsc-fromroot: rc=0 attempt 1** (19:12:23Z, log 0 lỗi).
- **tsc-appsweb: rc=0 attempt 1** (19:14:56Z, log 0 lỗi).
- **vite: rc=0 attempt 1** (19:15:22Z). Bundle
  `index-Cj9J5E80.js`, **1.794.473 B**, md5
  `ff68f158dae973d429d19653c55202f7` — KHÁC bundle driver
  (`CM0QArU3`, 1.794.448 B) vì source đã đổi sau build 17:57Z
  của P3 (P1/P2/P3 làm việc trên các file khác; wiring guard
  không đổi).
- **parity-test: PASS 40 test, rc=0 attempt 1** (19:15:37Z).
- **wide: KET HOP 20/20 | band 20/20 | WIDE 20/20, rc=0
  attempt 1** (19:15:48Z; run1 10/10 + run2 10/10; non-m12
  band-only 70/70; -12 maxAM=0,240 max|errSt|=0,030
  max|errStWide|=0,030).
- **BATCH245 DONE 19:15:48Z, BATCH-RC=0.** Mọi bước gate-check
  CLEAN trước khi chạy (DECODE absent, W1 absent ×3). Không có
  file repo nào đổi sau 18:30Z trước khi chạy batch (P1 đã ngừng
  sửa code).

## §14. Đối chiếu P3-245 — KHỚP 14/14

P4 đối chiếu file out của P3 (copy gate-checked 19:05Z) với số
P4 tính độc lập. P3 LIMITS (41.858 B, nộp 19:20Z) đã đọc toàn bộ
trước khi viết § này.

| # | Mục | P3 | P4 độc lập | Kết luận |
|---|---|---|---|---|
| 1 | analyze | `analyze245-out.txt` | `analyze245-p4-out.txt` | **KHỚP — byte-identical, md5 `f2da31ed23e9e9c4f82632bb956a801d`** |
| 2 | playFalse / playOk | pf245: pf Δ=0, holdBranchRestart Δ=0 | P4 tính từ JSON: long 381/109, a 226/113, b 236/106, c 225/117, d 222/107, smoke 66/95 | **KHỚP từng số** |
| 3 | J15 / J12 / vọt | final245: J15 410/5, J12 512/18, vọt 68 (+6 cặp) | r2p245-p4: 410/5, 512/18, 68 cặp, cùng 6 cặp mới | **KHỚP từng số** |
| 4 | N11b | final245: n=56, median 2,474, mean 3,056, ĐẠT 52/56 | n11b245-p4: n=56, median 2,474, mean 3,056, ĐẠT 52/56 | **KHỚP từng số** |
| 5 | Flush ≥6 s | final245: ph1 20/41, mọi pha 29/60 | phase245-p4 + n11b245-p4: 20/41, 29/60 | **KHỚP** |
| 6 | Demux >900 ms | final245: 9 (long rebuild) | P4 đếm từ JSON: 9 giá trị giống hệt ở pass normal; smoke 2 thêm ngoài thước | **KHỚP (thước normal)** |
| 7 | Re-decode | final245: long −5,995; a −253; b +1,789; c −2,738; d −827 | analyze245-p4: cùng 5 giá trị | **KHỚP từng số** |
| 8 | RMS=0 (A) | final245: 0 ×5 pass driver; smoke 2 [514, 515] | analyze245-p4 + extract: 0 ×5; smoke 2 [514, 515] | **KHỚP** |
| 9 | J live + biên | jlive245: 36/36, biên a 7,079 / b 7,231 / c 6,007 / d 7,412 / long 8,221 s | phase245-p4 + tính biên độc lập: 36/36, cùng 5 biên | **KHỚP từng số** |
| 10 | r2p per-file | r2p245-out.txt (170 file) | r2p245-p4-out.txt (170 file) | **KHỚP — diff per-file sorted RỖNG** |
| 11 | D-rule | drule245: D12 2/1004, D15 1/1004, J15 0/1004 biên 0,318, H2 0/1004 biên 1,086, H3 0/1004 biên 0,639 | r2p245-p4: cùng mọi số | **KHỚP từng số** |
| 12 | Clamp-scan | clamp-scan245: replay 304, 0 @270,5333; clamp 24 sự kiện | replay245-p4: 304; phân bố clamp khớp từng dòng (19 @300,27–53; 6 @300,20–27; 1 @300,1667) | **KHỚP — với ghi chú đếm** |
| 13 | Extract | extract245: decode đầu, rebuild, RMS=0, counters Δ, loadPreClick | phase245-p4 + analyze245-p4: cùng mọi số | **KHỚP** |
| 14 | Flush-pool / sampler | flush-pool245: LAN DAU n=147 med 2,409; REBUILD n=920 med 3,227; RE-DECODE n=142 med 1,922; Pearson +0,204/+0,375; sampler b/c/d 49/50/51 mẫu | P4 kiểm early-rate độc lập 11/21 = 52,4%; sampler logs b/c/d khớp | **KHỚP** |

- **Ghi chú đếm mục 12 (clamp-scan):** clamp-scan đếm SỰ KIỆN
  (24 record có Δ) còn countersEnd/phase đếm TỔNG Δ (26) — 2
  record có dpc=+2 (c ph2 idx 3395, d ph2 idx 3593). Cả hai định
  nghĩa đều đúng; P3 §7.3 ghi rõ "tổng Δ 26 = 24 sự kiện + 2 sự
  kiện +2". P4 lấy 26 làm số headline (khớp countersEnd).
- **Ghi chú lệch mục 9 (holdMax):** P3 §10 ghi holdMax a 2,200 /
  b 2,348 s, nhưng countersEnd JSON + phase output của P4 cho
  a 2,569 / b 2,778 s. P4 kiểm lại: analyze245-p4-out.txt ghi
  cùng số với phase (a 2,569, b 2,778) — số của P4 là số từ JSON
  countersEnd; số 2,200/2,348 của P3 có thể là holdMax theo
  định nghĩa khác (hoặc lỗi ghi). **LỆCH NHỎ CHƯA GIẢI QUYẾT —
  parent/T10 phán; không ảnh hưởng verdict (holdMax không phải
  tiêu chí pass/fail).** Mọi số còn lại trong §14 khớp từng số.
- **Ghi chú drift mục 14:** headline over-bar P4 lấy 763 (thô
  ph1, khớp P3 §10); S2-lọc của P4 là 747 (xem §9). Cluster 117
  khớp nhau (long 53, a 16, b 13, c 15, d 20).
- **Ghi chú playOk:** P3 §6 ghi ph1 1.290 / ph2 552 (chỉ 5 pass
  driver); P4 §7 ghi 1.356/647 (đã gồm smoke 66/95) — cùng số,
  khác quy ước gồm smoke hay không.
- P3 chưa đối chiếu P4 lúc viết (P4 nộp sau); P3 sẽ bổ sung §12
  nếu kịp, nếu không đối chiếu thuộc về T10/parent. P2-245 chưa
  nộp lúc P4 viết (~19:24Z).

## §15. F-numbers / nợ / gate — P4-245

- **P4-245 KHÔNG gán số F mới nào.** Fail-stop F-240-P4-1 GIỮ
  (§4). P4 tự thân: 0 vi phạm W1, 0 vi phạm DECODE — mọi lần ghi
  của P4 đều gate-check CLEAN trước (harness/mock/fail-stop
  17:42–17:49Z trước mọi marker; analysis sau GO 18:55:45Z;
  batch 19:08–19:15Z gate CLEAN).
- **W1:** P4 không quan sát thấy cửa W1 nào trong đợt (mọi
  gate-check CLEAN; driver P3 báo không W1 abort). T4-245 chưa
  nộp lúc P4 viết — số cửa W1 toàn đợt chờ T4/T10.
- **Quét cửa DECODE (P4, repo-1):** P4 quét bằng find theo 3 cửa
  (smoke 17:58:51–18:01:13Z; driver run1 18:03:01–18:03:50Z;
  driver run2 18:04:41–18:55:45Z): **0 file trong repo-1 ở cả 3
  cửa** (kể cả `apps/web/dist`).
- **Quét cửa DECODE (P3 §13.1, hidden_files + repo-1 phạm vi
  hẹp):** **47 file ngoài round245-p3** — cửa A: 1 file (P2
  `round245-p2/volkey245-preview-run3.json` 17:59:54Z); cửa B: 0;
  cửa C: 46 file (P1 44 file render-output trong
  `round245-p1/out/` 18:04:54–18:07:53Z + T56 2 file
  `round245-t56/poll1-runner-202.sh` 18:05:16Z +
  `poll1-runner-202.log` 18:05:21Z). P3 CHỈ GHI NHẬN, KHÔNG gán
  số vi phạm — T10/parent phán (tiền lệ 241/242/243/244).
  **P4 kiểm lại nhanh cửa C:** đếm được 47 file (P1 45 = 43
  trong out/ + 2 file top-level `render-245-run.out` /
  `render-245.log`; T56 2) — **chênh 1 file P1 trong out/ so
  với P3 (43 vs 44)**, chưa xác định được file nào (có thể bị
  xóa/đổi tên sau khi P3 quét ~19:02Z); cửa A P4 xác nhận đúng
  1 file P2. **Tổng ngoài round245-p3 theo P4: 48 file** (1 + 0
  + 47). Chênh lệch ±1 không đổi bản chất sự kiện; T10/parent
  phán.
- **Nợ test skip > 1 s:** P3 đã làm xong (kịch bản C PASS +
  chứng minh hình học, §5); P4 đồng thuận đề xuất ĐÓNG của P3 —
  parent quyết ở §14.2-245.
- **Ghi chú quy trình:** lần sed-copy đầu bị lỗi do
  `early-rate244.py` nằm ở round244-p3 (không phải round244-p4/
  scratch) — redirect lỗi để lại file `early-rate245.py` 0 B; P4
  đã xóa và tạo lại đúng từ round244-p3 (1.142 B, 28 dòng). Không
  có lần ghi sai nào từ sự cố này (file 0 B bị xóa trước khi
  dùng). Script `n11b245-p4.py` cập nhật baseline 243→244 và
  `r2p245-p4.py` thêm dòng glob round244 (lớp F-243-P4-2) trước
  khi chạy; assert baseline PASS.

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round245-p4/` (copy từ round244-p4, sed
  244→245; sửa sau sed: `n11b245-p4.py` baseline, `r2p245-p4.py`
  glob round244, `early-rate245.py` tạo lại từ round244-p3).
- Script đếm/quét: `analyze245-p4.py`, `phase245-p4.py`,
  `n11b245-p4.py`, `replay245-p4.py`, `drift245-p4.py`,
  `drift245-stats.py`, `r2p245-p4.py`, `early-rate245.py`.
- Outputs (trong `round245-p4/scratch/`): `analyze245-p4-out.txt`
  (214.012 B, md5 `f2da31ed23e9e9c4f82632bb956a801d`),
  `phase245-p4-out.txt` (3.205 B), `n11b245-p4-out.txt`
  (3.986 B), `replay245-p4-out.txt` (603 B),
  `drift245-stats-out.txt` (1.514 B), `r2p245-p4-out.txt`
  (237.526 B), `playfalse245-out.txt` (2.676 B),
  `playfalse-ab245-p4-out.txt` (1.990 B), `failstop245-test.log`
  (1.557 B), `early-rate245-out.txt`, `longA245-normal-{long,a,b,
  c,d}-clusters.json`, `p3-*.txt` (bản copy file out của P3),
  `tsc245-fromroot.log`, `tsc245-appsweb.log`, `vite245.log`,
  `parity245-test.log`, `wide-rederive-245.log`,
  `wait-batch245.log`.
- Harness: 3 báo cáo run trong `round245-p4/` (run1
  `8c97cd939795944b9b8f06ef323eb155`, run2
  `344315e23046aeeb4a95c2ad2f0cd627`, run3
  `ebe5509d577966bd349c1547f7bff184`).
- **Giao phẩm (6 entry — xem paths file):**
  `scripts/parity245-run.mjs`, `scripts/parity245-run-test.mjs`,
  `scripts/playfalse245-run.mjs`,
  `scripts/playfalse-trigger245.test.ts`,
  `docs/PHASE9_ROUND245_P4_LIMITS.md` + `.done` (0 byte).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**

## §17. Phụ lục reboot — #201 → #202 giữa đợt

- **#201:** btime 1796571775 = 15:42:55Z 06/12/2026, boot_id
  `70780d92-49ec-4411-be1d-831df3d21f8e`. Sống 8.298 s
  (15:42:55Z → 18:01:13Z). Reboot #200→#201 = lần thứ 20 (T01-245
  survey 12/12 KHỚP).
- **Reboot #201→#202 lúc 18:01:13Z** (btime 1796580073, boot_id
  `f6fe816f-46ce-4866-aac0-bc56da76f2fa`), **lần thứ 21 liên tiếp**
  (P3 §13.2). Không lên kế hoạch; xảy ra đúng lúc smoke vừa xong.
- **#202:** btime 1796580073, boot_id
  `f6fe816f-46ce-4866-aac0-bc56da76f2fa`. Smoke JSON ghi boot num
  201; 5 JSON driver ghi boot num 202. Số #202 = kế tiếp sau #201
  theo chuỗi survey T01 (không có boot trung gian: #201 chết
  18:01:13Z = đúng lúc #202 bắt đầu). T01-245 nộp cờ 17:47Z
  TRƯỚC reboot nên chưa khảo sát #202 — T01-246 xác nhận trong
  survey; "KHÔNG có reboot mới trong đợt 245" của T01/T5 (nộp
  trước reboot) nay đã LỖI THỜI (cùng mẫu (n)(6)-244, không phải
  lỗi của họ).
- **Ảnh hưởng:** reboot giết exec sleep 10 phút của P4 (chỉ là
  lệnh chờ, không mất dữ liệu) + run-smoke của P3 trước lệnh rm
  marker (marker stale tới 18:02:59Z, P3 gỡ tay) + watcher
  early-rate kiếp 1 (P3 khởi lại kiếp 2 18:02:59Z, chạy đúng).
  Driver run 2 chạy TRỌN VẸN trên #202; batch P4 (§13) chạy trên
  #202. Không phần đo nào phải chạy lại.
