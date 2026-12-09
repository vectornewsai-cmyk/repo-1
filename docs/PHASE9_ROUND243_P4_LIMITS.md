# P4-243 — Harness + playFalse fix (A) đối chiếu

Đợt 243 (đợt thứ 51 thực chạy theo hướng mới; mở lượt cron 12:35 +07 06/12/2026).
Boot đo: **#196** (btime 1796536148; reboot #195→#196 05:49:08Z giữa đợt — xem §3/§17).
Bundle probe: **index-8Lc9feK-.js** (không đổi so với 242 — P1 chưa rebuild xong
lúc driver P3 chạy; P1 rebuild sau đó, bundle drill CRSG2aye — xem §7 ghi chú).

## §0. Verdict — HARNESS 55/56 ×3; FIX (A) ĐÃ ĐƯỢC KIỂM CHỨNG (LIVE + ÉP TRIGGER)

- **Harness 55/56 ×3** (chỉ N2a, lần thứ 45 — GIỮ CHƯA theo (k)-232).
- **playFalse 0 hit cả 6 pass / cả 2 pha** — VÀ LẦN NÀY fix (A) ĐÃ ĐƯỢC KIỂM
  CHỨNG Ở TẦNG CƠ CHẾ: (1) test ép trigger (mock độc lập P4 + kịch bản
  chung P3, A/B 17/17 PASS — bản trước-fix tái hiện đúng chữ ký 3 hit
  đợt 241); (2) **2 lần clamp C3-loop NỔ LIVE tại đúng mép 270,6**
  (ph=270,5333, pass c pha2 idx 6302 + smoke pha2 idx 3564), playFalse
  giữ 0. **Nợ đợt 242 ("fix CHƯA kiểm chứng bởi trigger thật") ĐÓNG
  cho cơ chế clamp.** Đính chính trung thực (theo P3 §7.4, P4 xác
  nhận): 2 lần live chạy trên bundle rút gọn (8Lc9feK-); bản guard
  (áp 06:58Z, md5 5ebec720…) mới chỉ kiểm bằng mock (P4 chạy lại độc
  lập, 2 test PASS) — bằng chứng driver cho bản guard chờ đợt 244.
- **N11b CHUẨN n=52, median 2,474 s, ĐẠT 48/52** (mới c 2,278 + d 2,187;
  a/b không đủ điều kiện — loadPreClick 2,10/2,96).
- **J live 29/29 pha1 + smoke 2/2; J15 0/940 trượt, biên 0,318 s KHÔNG ĐỔI
  (đợt thứ 8); J12 475/17, 0 mới; sampler v2 TẮT (early-rate 6,2%); RMS=0
  (A) 0 mẫu cả 6 pass (chuỗi sạch 0 → 1); flush ≥6 s chỉ 1/49 (242: 32/61).**
- **Fail-stop F-240-P4-1 VẪN GIỮ.**

## §1. Harness — 55/56 ×3 (chỉ N2a)

- run1: generatedAt 2026-12-06T05:45:08.044Z, md5
  `1c23eac6500f7e9b85c84f156b1eca66`, 101.917 B, **55/56**, 11 GHI NHẬN.
- run2: 05:46:06.225Z, md5 `d9a3540f593b40fd36df62d1e8a6340d`, 101.918 B, **55/56**.
- run3: 05:46:58.020Z, md5 `8d4c93e1a26a4046443549cb96f58b25`, 101.918 B, **55/56**.
- Cả 3 run chạy trên **boot #195** (trước reboot 05:49:08Z); sau reboot đã
  kiểm lại md5 từng file — **khớp từng số** (xem §3).
- Diff run1↔run2, run1↔run3, 242-run1↔243-run1: **chỉ 4 timing ffmpeg**
  (chirp/longA/polluted/longB). Mọi verdict giống hệt.
- Scripts repo (đã stage): `scripts/parity243-run.mjs`,
  `scripts/parity243-run-test.mjs` (sed từ bản 242, `node --check` OK,
  không còn chuỗi "242" trong file).

## §2. N2a — CHƯA ĐẠT, lần 45 (bit-identical với 242)

- worstErr 0,39800236722239146 st; worstAM 0,533859756390392; worstSB
  0,16009137668798298; +12 domFreq 889 Hz err +0,176 st AM 0,453; −12
  domFreq 215 Hz err −0,398 st AM 0,525 — **giống hệt đợt 242 từng số**.
- GIỮ CHƯA theo (k)-232. Không có thay đổi nào ở harness hay ở N2a.

## §3. Gate, reboot #195→#196 (05:49:08Z), lần lưu A/B bị chặn 1 lần

- **Reboot #195→#196 lúc 05:49:08Z (lần thứ 15 liên tiếp)**, giữa lúc
  harness xong (run3 05:47:00Z) và test fail-stop (06:07:42Z). #195 sống
  7.969 s (btime 1796528179 → 1796536148). Boot mới #196, boot_id
  `a8b69959-304b-442b-954c-d167b9ed5c90` — đã kiểm trực tiếp
  `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + `uptime -s`
  (khớp ghi chú P1-243 `reboot196-note.md` từng trường; T5-243 ghi cache
  0 .deb trên #196).
- **Harness KHÔNG mất gì:** 3 báo cáo parity243-report-run{1,2,3}.json +
  attempt-log đã ghi xong trước reboot; kiểm lại sau reboot md5 khớp
  từng số (run1 1c23eac6…, run2 d9a3540f…, run3 8d4c93e1…). Thư mục stage
  /tmp của harness bị xóa theo reboot (như mọi lần) — không ảnh hưởng vì
  báo cáo đã copy về hidden_files.
- **Test fail-stop + test ép trigger chạy trên #196** (sau reboot) — không
  bị ảnh hưởng. **Toàn bộ probe P3 (smoke + driver 5 pass) chạy trên #196.**
- Gate: marker DECODE-MEASURING lên 06:18Z (P3 smoke) → gỡ 06:57:03Z
  (driver xong). Trong cửa đó P4 **không ghi file repo nào**; lần lưu log
  A/B lúc 06:19:36Z **bị check-gate243.sh chặn đúng luật (exit 3)** — đã
  chạy lại + lưu sau khi gate sạch (06:58Z, 17/17 PASS, số khớp lần chạy
  đầu từng số). Không có abort harness đợt này (khác 242: run3 abort ×2).
- **VI PHẠM GATE CỦA P4 (tự nhận — F-243-P4-5, xem §15):** P3 quét cửa
  smoke thấy file `round243-p4/scratch/playfalse-ab243-p4.ts` mtime
  06:19:12Z — rõ ràng trong cửa smoke (06:18:01–06:20:59Z). P4 viết
  file này bằng `muse.write` mà KHÔNG chạy check-gate trước (gate
  script chỉ chặn lần lưu output sau đó, không chặn lần viết source).
  Cùng cửa còn có bundle esbuild `/tmp/playfalse-ab243-p4.mjs`
  (06:19Z, ngoài phạm vi quét của P3). Ảnh hưởng: không đáng kể lên
  số đo (ghi text 4 KB + chạy node trong /tmp; smoke exit=0, load
  gate 1,31) — nhưng vẫn là 1 sự kiện vi phạm, P4 tự báo, T10/parent
  phán. Bài học: **gate-check trước MỌI lần ghi (kể cả scratch qua
  muse.write), không chỉ ghi repo.**
- **Không có cửa W1 nào đợt 243** (theo P3 §13.1 + T4 poll-t4.log):
  T56 ghi "cửa W1 ≈06:17:36–06:21:07Z" là GÁN NHẦM — đó là cửa DECODE
  smoke của P3 (marker 06:18:01Z; decode-flag T4 0 lúc 06:17:51Z → 1
  lúc 06:18:36Z; 0 lần nhắc "W1").

## §4. Fail-stop F-240-P4-1 — VẪN GIỮ (test có kiểm soát)

- Test 06:07:42–06:07:57Z trên **#196**: bản sao wait-batch243.sh với
  3 attempt + marker GIẢ qua env `GATE_FLAG` tại `/tmp/failstop243-test/`
  (không chạm marker thật). 3 attempt BLOCKED precheck →
  `FAIL-STOP: tsc243-fromroot rc=3 — batch DUNG, khong sang buoc sau
  (F-240-P4-1)`, exit 3, KHÔNG chạy appsweb/vite/test/wide (không file
  log nào được tạo).
- Lưu ý cũ (giữ như 242): chữ "EXHAUSTED 20 attempts" hardcode trong
  run_gated là sai với bản test 3-attempt nhưng đúng ở production
  (20 attempt) — không sửa.

## §5. Fix (A) — đã áp dụng, kiểm chứng bằng ép trigger (mock P4 + kịch bản P3)

- Fix (A) đợt 242 (+2 dòng clamp ở
  `apps/web/src/lib/reverseAudioWiring.ts:589-590`), md5 repo lúc P4
  kiểm (trước 06:58Z) `61cac9282a3e8dd8e1e6d781b5bf5d09` — **không đổi
  từ 242**. Mọi kiểm chứng mock/A-B dưới đây (06:09–06:19Z) chạy trên
  bản rút gọn này.
- **Bản GUARD đúng gốc (P3 áp 06:58Z, sau khi driver GO 06:57:03Z,
  gate CLEAR 06:57:34Z):** thay 4 dòng rút gọn bằng guard đầy đủ
  (dòng 587–622: tươi ≤3 s + ngoài ≤1 s → clamp + cập nhật
  `segStartSample`; ngoài >1 s → skipReplay, `segActive=false`,
  KHÔNG đếm playFalse — theo đúng (A) gốc + mẫu nhánh (ii)/(iii);
  không xóa cờ trong nhánh (i)). **md5 hiện
  `5ebec720ac1cd1100f817d99a201294a`** (P4 kiểm trực tiếp).
- **P4 chạy lại độc lập kịch bản P3 trên BẢN GUARD** (07:3xZ,
  `node --experimental-strip-types src/lib/reverseAudio243P3.test.ts`):
  **2 test PASS, số khớp từng số với P3 §7.2** — A: outsideBy=67,
  loop1 pc=1, po=1, hlr=1, pf=0, hbr=0, relStart=0; loop2 pc=0,
  po=1, hlr=1, pf=0. B: outsideBy=-33, loop1 pc=0, po=1, hlr=1,
  pf=0, relStart=0,033. Nhánh skip >1 s KHÔNG có mock riêng (P3
  §7.2 ghi rõ — đoạn sống 0,5 s < bước-xuống 1,067 s nên test sẽ
  flaky; chỉ kiểm bằng đọc code + mẫu (ii)/(iii)).
- **Cách 1 — mock độc lập của P4** (`scripts/playfalse-trigger243.test.ts`
  + `scripts/playfalse243-run.mjs`, đã stage): clip 300,64 s, sr=1000,
  phát ngược từ source 285,73 s, bước tick 0,17 s (1×); decode đầu ngủ
  4,55 s wall → preloadSec=15 (sàn); trigger rebuild tại tick n=89
  (ctxT 15,13, source 270,6 — đúng mép 270,6): cửa sổ mới [240,6, 270,6],
  base 30040; đoạn active bắt đầu ctxT 14,96, offset 29870 — NGOÀI cửa
  sổ mới 170 mẫu. **Fingerprint NỔ tại hold ctxT 15,38, ph=270,6:
  dPc=+1, dPo=+1, dHlr=+1, dPf=0.** Đối chứng âm (1 tick moving sau
  trigger rồi freeze): pc delta 0, hlr delta 7, pf 0. Đối chứng đơn vị:
  player trần cửa sổ [240,6, 270,6], base 30040, playSegment(29870)=
  false, playSegment(30040)=true. Bài học lần chạy 1 (06:09Z): bước
  0,31 s làm trigger rơi vào đúng tick restart (đoạn re-sync về đúng mép,
  playClamped=0) — bước 0,17 s sửa đúng chỗ này (trigger = keep tick).
- **Cách 2 — kịch bản CHUNG của P3**
  (`apps/web/src/lib/reverseAudio243P3.test.ts`, hàm
  `forcedTriggerScenario(WiringCtor, segStartPh, freezePh)`): P4 chạy lại
  độc lập bằng `node --experimental-strip-types` → **2 test PASS, số
  khớp từng số với P3**: A (seg@270,6, freeze@270,5333): outsideBy=67
  mẫu (0,067 s), window2 [240,5330, 270,5330], base 30107; loop1 pc=1,
  po=1, hlr=1, pf=0, hbr=0, relStart=0; loop2 pc=0, po=1, hlr=1, pf=0;
  replays=2, clamps=1, hits=0. B (seg@270,5, freeze@270,5, đối chứng
  242): outsideBy=-33, loop1 pc=0, hlr=1, pf=0, relStart=0,033.
- **A/B fix vs no-fix** (script P4 `scratch/playfalse-ab243-p4.ts`,
  bundle esbuild ra `/tmp/playfalse-ab243-p4.mjs`, log lưu
  `scratch/playfalse-ab243-p4-out.txt`): FIX A như trên; **NOFIX A:
  loop1 pf=1, hbr=1, po=1, pc=1, hlr=0, relStart=0; loop2 pc=0, hlr=1,
  pf=0; hits=1** — đúng chữ ký 3 hit đợt 241. **17/17 kiểm tra PASS.**
  Bản NOFIX của P3 đã xác minh độc lập: md5 `4ef19ee7…` = md5 trước-sửa
  đợt 242, byte-identical với backup
  `round242-p3/reverseAudioWiring-242-BEFORE.ts`, diff với repo đúng 4
  dòng fix (587–590). P3 cũng có `round243-p3/ab-nofix243.ts` riêng và
  suite P3 141 test OK (gồm reverseAudio243P3.test 2/2).
- **Kết luận: fix (A) ĐÃ ĐƯỢC KIỂM CHỨNG bởi trigger thật** — clamp
  C3-loop nổ đúng lúc trigger, playFalse giữ 0; bản trước-fix tái hiện
  đúng hit 241 trên cùng hình học.

## §6. playFalse sau fix (A) — 0 hit, VÀ clamp đã nổ live tại mép 270,6

### §6.1 Số hit: 0/6 pass, 0/2 pha

- pf243.py (P3) + đếm độc lập P4 (n11b243-p4.py, phase243-p4.py) khớp
  từng số: **playFalse Δ=0 mọi pass, mọi pha** (long/a/b/c/d/smoke,
  ph1+ph2). playOk pha1: long 424, a 261, b 248, c 242, d 240
  (tổng 1.415); pha2: long 126, a 125, b 122, c 110, d 125 (tổng 608);
  smoke 103/119. holdBranchRestart Δ=0 mọi pass.
- playClamped tổng **48**: long 6 (pha1 0 / pha2 6), a 9 (6/3), b 5
  (1/4), c 6 (3/3), d 12 (6/6), smoke 10 (4/6). Trong đó **46 tại
  ph 300,27–300,53** (nhánh tickEntry iii — clamp ở cuối cửa sổ, như
  242) và **2 tại ph=270,5333** — xem §6.2.

### §6.2 Dấu vân tay của fix: 2 lần clamp LIVE tại đúng mép 270,6

- **Pass c, pha2, idx 6302** (t=156.911,2 ms, ctxT=115,003, ph=
  270,53333333333336, rms=0,341, loaded=1): playhead đóng băng tại
  270,5333 từ idx 6299; tại idx 6302 windowRebuilds 6→7 (rebuild hoàn
  tất, lastWindowDecodeMs 3469→1610 ms) **đồng thời playClamped 5→6**,
  playFalse giữ 0. Đúng hình học ép trigger: rebuild hoàn tất giữa
  lúc hold tại mép → đoạn đang lặp nằm ngoài cửa sổ mới → clamp nổ
  thay vì false.
- **Smoke, pha2, idx 3564** (t=101.291,9 ms, ctxT=68,702, ph=
  270,53333333333336, rms=0,252, loaded=1): playhead đóng băng tại
  270,5333 từ idx 3561; playClamped 9→10 tại idx 3564 (không có
  rebuild cùng record — windowRebuilds giữ 4, lastWindowDecodeMs giữ
  1839 ms; clamp nổ ở lần loop replay sau trong lúc hold tại mép),
  playFalse giữ 0.
- ph=270,5333 = đúng freeze ph của kịch bản ép trigger A (seg@270,6,
  freeze@270,5333, outsideBy=67 mẫu). Đợt 242: **0 lần** clamp tại
  mép này (fingerprint 0). Đợt 243: **2 lần, cả 2 ở pha2, cả 2 pf=0**.
- Lưu ý: 2 lần này đều ở pha2 (re-decode [270,300]) — pha1 không có
  clamp tại mép 270,6 (pha1 chỉ có clamp 300.x). Không suy diễn thêm
  về tần suất: 2/307 replay (xem §6.3).

### §6.3 307 lần replay tại ph ≤270,6 — 2 clamp, 0 false

- Đếm độc lập từ 6 JSON (mẫu có holdLoopRestart tăng so với mẫu trước
  và ph ≤270,6; cùng phương pháp 242): long **82**, a **62**, b **58**,
  c **46**, d **48**, smoke **11** → **tổng 307** (242: 263 — long 82,
  a 46, b 48, c 42, d 45, smoke 0). Trong 307 lần: **2 lần
  playClamped-delta > 0** (đúng 2 ca §6.2) và **0 lần playFalse-delta
  > 0**.
- Playhead đóng băng tại đúng ph=270,53333333333336: long 225 mẫu
  (pha1 188 — khớp 242), a 3, b 3, c 107 (chủ yếu pha2 — 2 ca clamp),
  d 4, smoke 121 (pha1 2). (242: long 188 cả 2 pha, a 145 pha1, c 150
  pha1, d 155 cả 2 pha, b 2.)

### §6.4 Kết luận — nợ 242 ĐÓNG

- **Fix (A) ĐÃ ĐƯỢC KIỂM CHỨNG Ở TẦNG CƠ CHẾ.** Ba lớp bằng chứng độc lập cùng
  hướng: (1) ép trigger mock P4 + kịch bản chung P3 trên cả hai bản
  (rút gọn: A/B 17/17 PASS; guard: P4 chạy lại độc lập 2 test PASS,
  khớp P3 §7.2 từng số; no-fix tái hiện hit 241); (2) 2 lần clamp
  live tại đúng mép 270,6 trong probe thật (pha2), pf=0; (3) 307
  replay tại ph ≤270,6 với 0 false. Kết luận trung thực đợt 242
  ("0 hit KHÔNG kiểm chứng được fix — tương thích cả hai giả
  thuyết") **không còn đúng**: đợt 243 trigger đã xuất hiện và fix
  đã xử lý đúng.
- **Đính chính phạm vi (theo P3 §7.4 — P4 xác nhận):** 2 lần live
  chạy trên bundle rút gọn (8Lc9feK-); **bản guard chưa chạy driver
  thật lần nào** (guard áp sau driver; P3 không rebuild bundle giữa
  đợt — đúng quy ước 1 bundle/đợt). Mock chứng minh guard KHÔNG
  chặn clamp tại mép, nhưng bằng chứng driver cho bản guard phải chờ
  đợt 244 (build bundle mới chứa guard rồi chạy driver). P4 KHÔNG
  tuyên bố "bản guard đã làm việc trong driver thật". Nợ còn lại →
  P3/P4-244.
- Không tuyên bố gì thêm về (A) ngoài phạm vi này: 2 lần live là
  bằng chứng đủ để đóng nợ kiểm chứng cơ chế, không phải thống kê
  tần suất.

## §7. Bảng 6 pass (boot #196, bundle 8Lc9feK-)

| pass | decode đầu (ms) | loadPreClick | rebuild ph1 | J live ph1 | playOk ph1/ph2 | playClamped ph1/ph2 | holdMax (s) | flush ≥6 s ph1 | demux >900 ms | re-decode |
|---|---|---|---|---|---|---|---|---|---|---|
| long | 8.873 | 0,79 | 9 (+2 trước mẫu đầu) | 9/9 | 424/126 | 0/6 | 2,804 | 1/10 (8.873) | first 1.931, rebuild 0,906 | −6.672 s / flush −5.067 s |
| a | 2.288 | 2,10 | 5 (+2) | 5/5 | 261/125 | 6/3 | 1,710 | 0/6 | 0 | −0,385 s / −0,337 s |
| b | 2.345 | 2,96 | 5 (+2) | 5/5 | 248/122 | 1/4 | 1,881 | 0/6 | 0 | −0,410 s / −0,088 s |
| c | 2.278 | 0,30 | 5 (+2) | 5/5 | 242/110 | 3/3 | 1,460 | 0/6 | 0 | −0,775 s / −0,739 s |
| d | 2.187 | 0,39 | 5 (+2) | 5/5 | 240/125 | 6/6 | 1,852 | 0/6 | 0 | −0,399 s / −0,560 s |
| smoke | 2.517 | 2,77 | 2 | 2/2 | 103/119 | 4/6 | 3,019 | 0/3 | 0 | n/a (redecode 1.694 s) |

- Ghi chú J live: đếm theo decodeEnds pha1 (decodeMs ≤ preloadSec) —
  cùng phương pháp 242 (35/35). Đợt này mẫu đầu đã có windowRebuilds=2
  (mỗi pass long/a/b/c/d: 2 rebuild xảy ra trước mẫu có counters đầu
  tiên) nên số đếm mẫu là 9+5+5+5+5=29; tổng rebuild thật pha1 theo
  decodeEnds là 11+7+7+7+7=39. **Cả 29/29 mẫu đều live** (decode ≤
  preload), smoke 2/2.
- Ghi chú bundle: probe chạy bundle 8Lc9feK- (bản 242 — P1 chưa rebuild
  lúc driver chạy 06:21–06:57Z). P1 rebuild sau đó: bundle drill
  `index-CRSG2aye.js` (chứa guard — P3 áp guard 06:58Z, trước khi P1
  build snapshot 07:04Z). P1 drill-in click-test: Run 1 exit 2
  (lỗi seed), Run 2 6/8 (D3/D6 FAIL — lỗi seed), Run 3 6/8 (D3 PASS,
  D4/D6 FAIL — kỳ vọng test sai), **Run 4 (07:21Z) 8/8 PASS, exit 0**
  — verdict P1 HOÀN THÀNH 3/3 nợ (xem P1-243 LIMITS §3). P4 không chạm
  code P1; batch P4 (§13) chạy sau khi P1 xong.
- Ghi chú holdMax: số CHUẨN là countersEnd JSON (cả 2 pha). Lát cắt
  ph1 của analyze ghi c = 1,071 s (hold dài nhất của c ở pha2) —
  P4 đã sửa theo countersEnd 1,460 s (lớp F-230-P4-10, xem §15).
- Re-decode 5/5 chạy (lũy kế 95/125 sau 243 — 90/120 sau 242 + 5).
  Lần 2 luôn nhanh hơn lần 1 (decode lẫn flush) — mạnh nhất ở long
  (−6.672 s, do lần 1 flush 6.702 s).
- RMS=0 (A): **0 mẫu cả 6 pass** (xem §0 — chuỗi sạch 0 → 1).

## §8. N11b — CHUẨN n=52, median 2,474 s, ĐẠT 48/52

- Baseline 242 (P4-242 §8 + P3-242 final242-out.txt khớp từng số):
  CHUẨN n=50, tổng 155,595, mean 3,112, median 2,502, ĐẠT 46/50;
  THAM CHIẾU n=53, tổng 161,916, mean 3,055, median 2,475, ĐẠT 49/53.
  **Sửa lỗi suýt lặp F-242-P3-1:** script n11b243-p4.py bản sed ban đầu
  vẫn giữ baseline 241 (n=47, tổng 144,738) — đã phát hiện khi đối
  chiếu final243.py của P3 (base n=50 đúng) và sửa trước khi chạy:
  đổi sang baseline 242, assert tổng 155,595/161,916 đều pass.
- Điểm mới 243 (decode đầu / loadPreClick1 / đủ điều kiện <1,2):
  long 8,873 s / 0,79 / CÓ (ghi long riêng); a 2,288 / 2,10 / KHÔNG;
  b 2,345 / 2,96 / KHÔNG; c 2,278 / 0,30 / CÓ; d 2,187 / 0,39 / CÓ.
- **KẾT QUẢ CHUẨN (loại long): n=52, tổng 160,060, mean 3,078, median
  2,474, ĐẠT 48/52** (mới c 2,278 + d 2,187). Khớp final243.py của P3
  từng số (cùng sorted list).
- **THAM CHIẾU P3 (CHUẨN-243 + long-243): n=53, tổng 168,933, mean
  3,187, median 2,475, ĐẠT 48/53** — khớp final243.py từng số.
- **THAM CHIẾU P4 (mang long lịch sử): n=56, tổng 175,254, mean 3,130,
  median 2,474, ĐẠT 51/56.** Hai định nghĩa tham chiếu khác nhau
  (P3 chỉ cộng long đợt này; P4 cộng mọi long lịch sử) — đã nêu rõ để
  tránh nhầm khi đối chiếu; số CHUẨN là số duy nhất dùng để phán.
- N11b thuoc1/thuoc2 (analyze): long thuoc1 click→loaded vs thuoc2
  decode — xem analyze243-p4-out.txt (diff rỗng với P3).

## §9. Drift — cụm 113 / over-bar S2 811 (giảm so với 242: 146/838)

- drift243-stats (S2, pha1, thước |peakHz/ph|, bar 0,5 s):

| pass | kept | med | p90 | max | overBar | FROZEN | MOVING |
|---|---|---|---|---|---|---|---|
| long | 5.773 | 0,111 | 0,367 | 0,711 | 160 | 156 | 4 |
| a | 4.617 | 0,126 | 0,400 | 0,752 | 176 | 175 | 1 |
| b | 4.278 | 0,126 | 0,381 | 0,685 | 169 | 167 | 2 |
| c | 4.355 | 0,130 | 0,381 | 0,752 | 152 | 150 | 2 |
| d | 4.296 | 0,133 | 0,367 | 0,685 | 154 | 152 | 2 |

- **Tổng overBar S2 811** (242: 838). **Tổng cụm (dive): 113**
  (long 26, a 28, b 23, c 20, d 16 — 242: 146 = 39/30/19/36/22).
  Analyze thô: FROZEN over-bar 800 (156/175/167/150/152) + MOVING 12
  (5/1/2/2/2) = 812; S2 lọc còn 811 (chênh 1 — cùng hướng như 242:
  thô 851, S2 838, chênh 13).
- Medians đều giảm so với 242 (long 0,174→0,111; a 0,156→0,126;
  b 0,130→0,126; c 0,163→0,130; d 0,141→0,133); max cũng giảm
  (long 1,378→0,711; d 1,019→0,685). Smoke: med 0,133 / p90 0,333 /
  max 0,859 (242: 0,233/0,470/1,259).
- holdMax (countersEnd — số CHUẨN): long 2,804 s, a 1,710, b 1,881,
  c 1,460, d 1,852, smoke 3,019 (242: 4,098 / 2,839 / 2,490 / 2,760 /
  2,740 / 4,809 — đều giảm). Tải máy đợt này nhẹ hơn hẳn (cell #196
  mới reboot, flush nhanh — xem §11).
- Long dive (P4, longA243-dive-p4.mjs, argv file long): **26 cụm**;
  max drift +0,711 @ idxKept 730, t=50.501,3 ms, ph=279,53, peakHz=366
  (cụm 11, n=13). Các cụm đều là hold đóng băng tại ph cố định
  (290,6 / 279,53 / 250,43 / 220,43 / 210,43 / 180,33) — cùng chữ ký
  như 242.
- P3 analyze243-out.txt vs P4 analyze243-p4-out.txt: **IDENTICAL
  2.420 dòng** (diff rỗng) — drift, PFR, rebuild, decode-end khớp
  từng dòng.

## §10. Pool r2p — 160 file / 940 rebuild; D 2/940, H2/H3/J15 0/940

- Pool (r2p243-p4.py — **đã sửa lỗi sed**: bản đầu thiếu dòng glob
  round242, pool nhảy 241→243; đã thêm lại round242 trước khi chạy):
  **160 file / 940 rebuild** (242: 155/911; +5 file 243, +29 rebuild
  mẫu). J12: 475 rebuild có preload >12 s (242: 469); J15: 382 rebuild
  có preload >15 s (242: 379).
- **J15: trượt 0/940, biên nhỏ nhất khi ĐỦ = 0,318 s — KHÔNG ĐỔI (đợt
  thứ 8).** Pool "phân biệt thật" (decode-sau >15 s): 5 — **đều cũ**
  (209-long ×4: k=2,3,6,7; 226-c ×1: k=7, prev 5,605 → actual 17,497);
  **0 mới đợt 243**. Đính chính cách đọc: con số "0/911" ở P4-242 §5
  là 0 mới trong file đợt 242 / 911 rebuild pool — pool khi đó đã có
  5 ca phân biệt thật (final242-out.txt ghi rõ); P4-243 ghi rõ cả hai
  số để tránh nhầm.
- **J12: 475/17, 0 mới đợt 243.** 17 ca phân biệt thật theo đợt:
  209:6, 214:1, 217:2, 224:2, 225:1, 226:3, 229:1, 242:1 (long #1).
- Quy tắc lịch sử (P4-233, offline): D-san12 trượt **2/940** (không
  đổi — 224-a #1 thiếu 0,484 s; 226-c #7 thiếu 5,287 s); H2-count8
  trượt 0/940 (biên nhỏ nhất khi ĐỦ 1,086 s); H3 trượt 0/940 (biên
  0,639 s); J-max(12,3x+1) trượt 0/940 (biên 0,318 s).
- **Vọt >2×: 61 cặp (242: 60), +1 mới đợt 243: long #7, 2,87×
  (1,220 s → 3,502 s).** (Bài học F-242-P4-13: đây là dòng vọt, KHÔNG
  phải case J12 — tag/kèm ratio đã đối chiếu với final243.py.)
- NHANH J15 đợt 243 (analyze, per-file): long sàn 6 + hệ số 3
  (4,411→25,000; 5,470→15,130; 4,595→17,410), phân biệt thật 0;
  a/b/c/d/smoke hệ số 0, phân biệt thật 0.

## §11. Sampler v2 — TẮT (early-rate 6,2%)

- Luật (f)-221: đo early-rate ngay sau pass a (flush ≥6 s pha1 của
  long+a). 243: long 1/10, a 0/6 → **early-rate 1/16 = 6,2% ≤ 15%
  → KHÔNG chạy sampler v2** (P4 chạy lại early-rate243.py độc lập,
  khớp; P3 chạy tay, log `early-rate243-manual.log`, khớp).
- **Bất thường quy trình (P3 §5, P4 xác nhận): early-rate watcher
  KHÔNG để lại log** (không có `early-rate243.log`,
  `early-rate-watcher243-nohup.out`, không còn process watcher lúc
  kiểm ~07:11Z) — dòng khởi động watcher dường như đã không thực
  thi. Quyết định sampler vẫn đúng luật vì đã xác minh độc lập bằng
  tay (P3 + P4, cùng số 1/16 = 6,2%); P3 ghi nhận để điều phối sửa
  cách spawn ở đợt sau. **Chuỗi BẬT: 1 (242) → 0.**
- Flush ≥6 s sụp mạnh: pha1 **1/34**, mọi pha **1/49** (242: pha1
  23/40, mọi pha 32/61). Ca duy nhất: long decode đầu (flush 6.702
  s, decode 8.873 s). Demux >900 ms: **2** (long first 1.931 s, long
  rebuild 0,906 s — 242: 5). Cùng hướng với drift nhẹ + holdMax thấp:
  máy đợt này rảnh hơn (cell #196 sau reboot; không có vite nặng
  tranh lúc probe chạy — P1 rebuild sau driver).

## §12. PFR — 0/231

- PFR: **0 record có pfr cả 6 pass** (pfr=null xuyên suốt;
  partialFail=0). Lũy kế: 0/225 sau 242 → **0/231** sau 243 (+6/đợt
  theo lệ đứng). P3 analyze243-out.txt khớp từng dòng.

## §13. Batch — DONE 07:22:17Z (toàn attempt 1, không block/abort)

- wait-batch243.sh: tsc-fromroot rc=0 (07:21:07Z), tsc-appsweb rc=0
  (07:21:42Z), vite rc=0 (07:21:57Z), parity-test rc=0 (07:22:07Z),
  wide rc=0 (07:22:17Z). **BATCH243 DONE 07:22:17Z.**
- tsc: 0 error cả 2 log (fromroot + appsweb).
- vite: bundle `index-CRSG2aye.js`, 1.789.730 B, md5
  `d72d89ef6708ac6d57ec509b8983c5d8` — **cùng tên bundle với snapshot
  drill của P1 (07:04:29Z)** → vite rebuild của P4 tái hiện đúng bundle
  P1 (cùng content-hash = cùng nội dung).
- parity-test: **PASS 40 test** (parity243-test.log).
- wide: **KET HOP 20/20 | band 20/20 | WIDE 20/20** (run1 10/10 +
  run2 10/10, file chrome-2026-11-28T11-49-11-642Z.json; non-m12
  band-only 70/70; -12 maxAM=0,240 max|errSt|=0,030).
- Batch chạy sau khi P1 xong code (drill-debug xong 07:17:38Z, không
  còn tiến trình P1) và sau khi driver P3 xong (marker gỡ 06:57:03Z).
  Không reboot trong lúc batch (khác 242).

## §14. Đối chiếu P3 — KHỚP TOÀN BỘ 14 HẠNG MỤC (P3 LIMITS 07:30Z, 43.167 B)

P4 chạy lại độc lập mọi script P3 (analyze243.py, pf243.py,
final243.py) + script riêng (analyze243-p4.py, phase243-p4.py,
drift243-p4.py, drift243-stats.py, longA243-dive-p4.mjs,
r2p243-p4.py, n11b243-p4.py, early-rate243.py) trên cùng 6 JSON.
Quy ước đếm đã thống nhất với P3 trước khi phán (bài học F-242-P4-13:
vọt ≠ J12; rebuild đếm theo decodeEnds ph1; replay đếm theo
ΔholdLoopRestart>0).

| # | Hạng mục | P3 (LIMITS §) | P4 độc lập | KHỚP |
|---|---|---|---|---|
| 1 | playFalse | 0 mọi pass/pha (§7.1) | 0 mọi pass/pha (pf243 + n11b + phase) | KHỚP |
| 2 | playClamped | 48 (ph1 16 + ph2 22, smoke 4+6; 46 @300.x + 2 @270,5333) (§6) | 48 (long 0/6, a 6/3, b 1/4, c 3/3, d 6/6, smoke 4/6; 46 @300,27–300,53 + 2 @270,5333) | KHỚP |
| 3 | playOk | ph1 1.415 / ph2 608, smoke 103/119 (§6) | ph1 1.415 (424/261/248/242/240), ph2 608 (126/125/122/110/125), smoke 103/119 | KHỚP |
| 4 | RMS=0 (A) | 0 mẫu cả 6 pass (§8) | 0 mẫu cả 6 pass (final243 + analyze) | KHỚP |
| 5 | J live | 29/29 ph1 + smoke 2/2 (§2) | 29/29 (9+5+5+5+5) + smoke 2/2 | KHỚP |
| 6 | J15/J12 | 382/5; 475/17; 0/940, biên 0,318 s (§3) | 382/5; 475/17; 0/940, biên 0,318 s | KHỚP |
| 7 | Vọt >2× | 61 cặp, +1 long #7 2,87× (§3) | 61 cặp, +1 long #7 2,87× (1,220→3,502 s) | KHỚP |
| 8 | N11b | n=52, median 2,474, mean 3,078, ĐẠT 48/52; THAM CHIẾU n=53 (§4) | n=52, median 2,474, mean 3,078, ĐẠT 48/52; THAM CHIẾU P3 n=53 (median 2,475, mean 3,187, ĐẠT 48/53) | KHỚP |
| 9 | Flush ≥6 s | ph1 1/34, mọi pha 1/49 (§6) | ph1 1/34, mọi pha 1/49 | KHỚP |
| 10 | Demux >900 ms | 2 (long first 1.931, rebuild 0,906) (§6) | 2 (giống hệt) | KHỚP |
| 11 | Re-decode | 5/5 nhanh hơn (§9) | 5/5 (long −6.672 s, a −385 ms, b −410 ms, c −775 ms, d −399 ms) | KHỚP |
| 12 | Drift/analyze | 113 cụm / 811 over-bar; analyze 2.420 dòng (§10) | 113 cụm (26/28/23/20/16) / 811 over-bar (160/176/169/152/154); analyze P3 vs P4 **diff rỗng, 2.420 dòng** | KHỚP |
| 13 | PFR | 0/231 (§11) | 0 record pfr cả 6 pass; lũy kế 0/231 | KHỚP |
| 14 | Sampler | TẮT, early-rate 1/16 = 6,2% (§5) | TẮT, early-rate 1/16 = 6,2% (chạy lại độc lập) | KHỚP |

- **Replay tại ph ≤270,6:** P3 đếm 307 (ph1 243, ph2 64 — a 48/14,
  b 45/13, c 38/8, d 39/9, long 70/12, smoke 3/8); P4 đếm độc lập
  **307 (ph1 243, ph2 64 — cùng từng số)**. Trong 307: 2 clamp
  (c idx 6302 + smoke idx 3564), 0 false — cả hai luồng cùng kết
  luận (P3 §7.3, P4 §6.2).
- **Lỗi của P3 (P4 phát hiện, ghi để parent phán — không ảnh hưởng
  số đo):** P3 §9 ghi lũy kế re-decode "95/120" — **SAI số học**
  (90/120 qua 242 + 5/5 = **95/125**; P4 §7 ghi đúng 95/125).
  P3 §9 còn ghi "long −6.672 ms" (thiếu đơn vị s — phải là −6.672 s
  / −6672 ms; số chênh flush −5.067 ms ghi đúng đơn vị ms).
- P3 §12 ghi P4 "chưa nộp lúc P3 viết" — đúng tại thời điểm đó;
  bản này là bản P4 nộp (xem §16). P3 sẽ bổ sung §12.1 nếu kịp
  hạn cứng (P3 §12).
- **(A) tách pha:** P3 §14 — cơ chế ĐẠT lần 6, đồng hồ ĐẠT lần đầu
  (P2-243: 4/4 pass) → (A) ĐẠT CẢ HAI lần đầu; P2 đề xuất ĐÓNG
  F-227-P2-2 — parent quyết. **(A) GIỮ làm lệ đứng** tới khi parent
  quyết (theo (k)-242 + (m)-242).

## §15. F-numbers đợt 243 (P4)

- **F-243-P4-1** (mới): script n11b243-p4.py bản sed giữ baseline 241
  (n=47) — lặp đúng lỗi F-242-P3-1. Phát hiện khi đối chiếu
  final243.py của P3 (base n=50 đúng); đã sửa sang baseline 242
  trước khi chạy, assert tổng pass. Bài học: **mọi script sed-copy
  phải đối chiếu baseline/range với file P3 tương ứng TRƯỚC khi chạy**,
  không chỉ sau khi có số lạ.
- **F-243-P4-2** (mới): script r2p243-p4.py bản sed thiếu dòng glob
  round242 (pool nhảy 241→243). Phát hiện khi đọc lại danh sách glob;
  đã thêm dòng round242, pool 160 file / 940 rebuild (khớp
  final243.py + r2p tail). Cùng bài học F-243-P4-1.
- **F-243-P4-3** (mới): longA243-dive-p4.mjs default path
  `…-normal.json` không tồn tại (lặp F-242-P4-8) — đã sửa default
  sang file long; luôn chạy với argv là file long.
- **F-243-P4-4** (mới): phase243-p4.py chạy không tham số cho 0 dòng
  (không phải lỗi script — script có vòng main `for p in
  sys.argv[1:]`; P4 quên truyền argv). Đã chạy lại với đủ 6 JSON,
  54 dòng.
- **F-243-P4-5** (mới, TỰ NHẬN — vi phạm gate): P4 viết
  `scratch/playfalse-ab243-p4.ts` (mtime 06:19:12Z) + bundle esbuild
  `/tmp/playfalse-ab243-p4.mjs` (06:19Z) TRONG cửa DECODE smoke của
  P3 (06:18:01–06:20:59Z) mà không gate-check trước — `muse.write`
  đi vòng qua gate script (gate chỉ chặn lần lưu output 06:19:36Z).
  P3 quét cửa smoke thấy 1 file (P3 §13.1). Ảnh hưởng lên số đo:
  không đáng kể (smoke exit=0); nhưng vẫn là 1 sự kiện vi phạm —
  T10/parent phán. Bài học: **gate-check trước MỌI lần ghi, kể cả
  scratch qua muse.write; không bao giờ viết file trong lúc marker
  lên, dù là file nhỏ.** (Cùng cửa còn có P1 F-243-P1-1 tự báo +
  2 file trong cửa driver — xem P3 §13.1; repo-1: 0 file trong cả
  2 cửa.)
- **F-243-P4-6** (mới): holdMax pass c đọc nhầm từ lát cắt ph1 của
  analyze (1,071 s) thay vì countersEnd (1,460 s — số CHUẨN, cả 2
  pha). Lớp F-230-P4-10. Phát hiện khi đối chiếu P3 §10; đã sửa
  §7/§9 sang 1,460 s. Các pass khác analyze = countersEnd nên
  không sai.
- **F-243-P4-7** (mới): ghi chú P1 trong bản nháp ban đầu ("drill
  FAIL, đang debug") LỖI THỜI — P1 Run 4 (07:21Z) 8/8 PASS, verdict
  HOÀN THÀNH 3/3 (P1-243 LIMITS §3). Đã sửa §7 theo LIMITS P1.
  Bài học: **không ghi verdict luồng khác từ kết quả giữa chừng** —
  chỉ ghi sau khi luồng đó nộp LIMITS.
- F-242-P4-13 (đọc nhầm vọt thành J12): đợt này đã phân biệt đúng —
  vọt long #7 là dòng vọt, không phải case J12 (§10).
- F-242-P4-9 (reboot xóa /tmp): đợt này reboot xảy ra thật
  (#195→#196) — không mất gì vì báo cáo đã ở hidden_files (§3).
- F-240-P4-1 (fail-stop): VẪN GIỮ (xem §4).

## §16. File nộp cờ + xác minh

- `scripts/parity243-run.mjs` (harness runner đợt 243; sed từ bản 242,
  `node --check` OK, không còn "242")
- `scripts/parity243-run-test.mjs` (parity test đợt 243; 40 test PASS
  trong batch, §13)
- `scripts/playfalse-trigger243.test.ts` (mock ép trigger độc lập của
  P4 — kịch bản trigger + đối chứng âm + đối chứng đơn vị, §5)
- `scripts/playfalse243-run.mjs` (runner cho mock ép trigger P4, §5)
- `docs/PHASE9_ROUND243_P4_LIMITS.md` (file này)
- `docs/PHASE9_ROUND243_P4_LIMITS.md.done` (0 byte)
- Paths file NUL-delimited:
  `~/workspace/repo-1-push/paths-loop/phase9-round243-p4.txt` (6 entry
  trên, đường dẫn tương đối từ repo-1, không header, không binary).
- Xác minh sau lần viết cuối (size/md5 đo sau khi viết xong, KHÔNG sửa
  file sau đó — bài học P4-241): xem báo cáo nộp cờ của P4-243 gửi parent
  (size/md5 LIMITS + paths md5 + kiểm tra từng entry tồn tại + `.done`
  0 byte + đếm dòng).
- Scratch P4 đợt 243:
  `hidden_files/round243-p4/` (báo cáo harness run1/run2/run3 +
  canonical, log gate/batch/tsc/vite/test/wide, script phân tích
  n11b/analyze/phase/drift/r2p + out file tương ứng, log fail-stop test,
  log A/B playfalse, draft LIMITS này).

## §17. Phụ lục — Reboot #195→#196 05:49:08Z: ảnh hưởng chi tiết

### §17.1 Sự kiện (đã kiểm trực tiếp trên đĩa)

- Btime #195 = 1796528179 (03:36:19Z); btime #196 = 1796536148
  (05:49:08Z); boot_id #196 a8b69959-304b-442b-954c-d167b9ed5c90;
  `uptime -s` 2026-12-06 05:49:08. #195 sống 7.969 s. **Lần thứ 15
  liên tiếp** (242: lần 14, #194→#195 03:36:19Z).
- P1-243 `reboot196-note.md` (06:33Z) xác minh độc lập, khớp từng
  trường; T5-243: cache 0 .deb trên #196 (không sống qua reboot).

### §17.2 Phép đo — KHÔNG bị gián đoạn

- Harness run1/2/3 xong trước reboot (05:45–05:47Z); md5 kiểm lại
  sau reboot khớp từng số. Fail-stop test (06:07Z) + ép trigger
  (06:09–06:19Z) + toàn bộ probe P3 (smoke 06:18Z, driver
  06:21–06:57Z) đều trên #196. Không phép đo nào phải chạy lại
  vì reboot (cùng kết luận P1).

### §17.3 Những gì reboot ĐÃ gián đoạn (đầy đủ)

- Thư mục stage /tmp của harness (mktemp) bị xóa — báo cáo đã copy
  về hidden_files nên không mất. Phiên exec của P4 bị ngắt giữa
  run3 (05:47Z) và fail-stop test (06:07Z) — subagent tự nối lại.
  Không file repo-1 nào bị ảnh hưởng (P1 lần ghi repo đầu 06:06:35Z,
  sau reboot).

## §18. Bổ sung sau khi nộp cờ — xác minh §14.2-242 nguyên văn + checklist reboot (parent, lượt 14:40 +07 06/12/2026)

- **§14.2-242 đã đọc nguyên văn trên đĩa** (`docs/PHASE9_ROUND242_LIMITS.md`,
  90.376 B / `2309d2f8`, 304 dòng, 17 bullet (a)–(q) — parent đóng lượt
  12:31 +07 06/12): đợt 242 **ADOPTED 13/41/40/30** (KHỚP T10-242 từng
  số); lũy kế 111–242 = 1.417/4.343/3.903/3.687; chờ push 204–242 =
  480/2.415/2.320/2.280; tổng 1–242 = 2.065/10.213/6.670/6.670;
  **ĐỢT SẠCH #26, tổng điền sẵn GIỮ 38; (q) parent-242 = 19 →
  T10-243 = 20.** Rà soát LIMITS này: **không trích neo tạm nào của
  đợt 242** (không có "775776c3"/"55.218"/"13th") — các số 242 được
  trích đều là số đo (baseline N11b, harness, drift...), không cần
  sửa sang số ADOPTED.
- **(k) F-242-P4-4 — guard đúng (A) gốc: ĐÃ ĐỐI CHIẾU NGUYÊN VĂN.**
  Parent yêu cầu P3/P4-243 bổ sung guard freshness ≤3 s + gate khoảng
  cách ≤1 s (fix rút gọn LỆCH (A) đã duyệt ở (l)-241; chưa có bằng
  chứng đo về tính an toàn của lệch). Thực hiện: P3 áp guard 06:58Z
  (md5 `61cac928…` → `5ebec720…`, sau driver GO, gate CLEAR). Đánh giá
  trung thực của P4: mock/A-B đầu tiên của P4 (06:09–06:19Z) chạy
  trên bản rút gọn — tức CHƯA theo đúng thứ tự "(k) áp guard TRƯỚC
  test ép trigger" về mặt thời gian (guard chưa tồn tại lúc đó);
  NHƯNG P4 đã chạy lại độc lập kịch bản P3 trên BẢN GUARD (2 test
  PASS, khớp P3 §7.2 từng số — §5) và batch (§13) chạy trên source
  guard — nên **cả P3 lẫn P4 đều đã đo cùng 1 bản fix (guard)**;
  nội dung (k) được thỏa mãn, lệch thời gian đã công khai trong §5/
  §6.4 (không giấu). Bằng chứng driver cho bản guard vẫn chờ 244
  (P3 §7.4, P4 §6.4).
- **(n)(5) F-242-P4-13 — ĐÃ ĐỐI CHIẾU NGUYÊN VĂN, BÁC về nội dung.**
  P4 tuân thủ khi đối chiếu file P3 đợt này: vọt long #7 (2,87×) ghi
  là dòng vọt, KHÔNG phải case J12 (§10/§14); quy ước đếm rebuild
  1-based/0-based đã thống nhất với P3 trước khi phán.
- **Checklist reboot (theo thông báo reboot của parent — #195→#196
  05:49:08Z, lần 15; P4 kiểm trực tiếp: btime 1796536148, boot_id
  `a8b69959…`, `uptime -s` 2026-12-06 05:49:08 — khớp thông báo):**
  (1) Harness run1/2/3 xong TRƯỚC reboot (05:45–05:47Z), không chết
  theo reboot; batch chạy HOÀN TOÀN trên #196 sau reboot
  (07:20–07:22Z), **không có vite attempt nào bị giết** (khác 242:
  không cần bổ sung tay kiểu F-242-P4-7). (2) /tmp mất: chỉ thư mục
  stage mktemp của harness — **draft LIMITS KHÔNG nằm trong /tmp**
  (viết trong `hidden_files/round243-p4/scratch/` sau reboot);
  bundle A/B `/tmp/playfalse-ab243-p4.mjs` tạo 06:19Z (sau reboot)
  nên không mất. (3) Test ép trigger (06:09–06:19Z) + phân tích
  N11b/analyze/phase/drift/r2p (06:58Z+) đều chạy trên #196 —
  **không phải chạy lại phần nào**. (4) **Không viết lại verdict
  nào đã đo trên #195** (harness 55/56 ×3 giữ nguyên — md5 báo cáo
  kiểm lại sau reboot khớp từng số, §17.2).
