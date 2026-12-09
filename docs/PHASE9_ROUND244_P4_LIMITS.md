# P4-244 — Harness + playFalse guard (A) đối chiếu trên bundle guard

Đợt 244 (đợt thứ 52 thực chạy theo hướng mới; mở lượt cron 18:35:51 +07 06/12/2026).
Boot đo: **#198** (harness + mock/A-B, btime 1796556807) rồi **#199**
(driver + batch, btime 1796557724; reboot #198→#199 11:48:44Z giữa đợt — xem §3/§17).
Bundle driver: **index-CRSG2aye.js** (1.789.730 B, md5
`d72d89ef6708ac6d57ec509b8983c5d8`, build 11:42Z — byte-identical với
bundle đợt 243; chứa guard (A), source md5 `5ebec720ac1cd1100f817d99a201294a`).

## §0. Verdict — HARNESS 55/56 ×3; FIX (A) GUARD ĐÃ CÓ BẰNG CHỨNG DRIVER THẬT

- **Harness 55/56 ×3** (chỉ N2a, lần thứ 46 — GIỮ CHƯA theo (k)-232).
- **playFalse 0 hit cả 6 pass / cả 2 pha** — VÀ LẦN NÀY fix (A) guard
  ĐÃ CÓ BẰNG CHỨNG DRIVER THẬT: **2 lần clamp C3-loop NỔ LIVE tại đúng
  mép 270,5333 trong driver thật, trên BẢN GUARD** (long ph2 idx 7642 +
  c ph1 idx 1778, cả 2 pf=0), trên 278 lần replay tại ph ≤270,6 với
  0 false. **Nợ đợt 243 §6.4 ("bằng chứng driver cho bản guard chờ
  đợt 244") ĐÓNG cho cơ chế clamp.** Mock/A-B/kịch bản chung P3 đợt
  này chạy TRÊN BẢN GUARD NGAY TỪ ĐẦU (khác 243: mock đầu chạy bản
  rút gọn) — A/B 17/17 PASS, kịch bản P3 2/2 PASS, số khớp 243 từng số.
- **N11b CHUẨN n=55, median 2,473 s, ĐẠT 51/55** (mới a 2,230 + b
  2,731 + d 2,134; c/long không đủ điều kiện).
- **J live 28/28 ph1 + smoke 2/2; J15 0/968 trượt, biên 0,318 s KHÔNG ĐỔI
  (đợt thứ 9); sampler v2 TẮT (early-rate 0/15 = 0,0%); RMS=0
  (A) 0 mẫu cả 6 pass (chuỗi sạch 1 → 2); flush ≥6 s 0/33 ph1, 0/48
  mọi pha (chỉ pass normal); demux >900 ms 0; re-decode 5/5 nhanh hơn.**
- **PFR (analyze, chỉ pha 1): 0 rec cả 6 pass → lũy kế 0/237 — NHƯNG
  smoke pha 2 có partial fail thật** (3 rec pfr, flush timeout 30 s,
  decode cuối 42,092 s) — ghi riêng ở §12, không gộp vào số 0.
- **Fail-stop F-240-P4-1 VẪN GIỮ.**

## §1. Harness — 55/56 ×3 (chỉ N2a)

- run1: generatedAt 2026-12-06T11:40:53.090Z, md5
  `a48cf47cd7e93cba988915fe9ed9a919`, 101.918 B, **55/56**, 11 GHI NHẬN.
- run2: 11:42:46.758Z, md5 `efc1ca5a3773ae08ce77e7f7fba21e28`,
  101.918 B, **55/56**.
- run3: 11:44:31.272Z, md5 `cd4ac686abd6cb4c53eb406668bd8643`,
  101.918 B, **55/56**.
- Cả 3 run chạy trên **boot #198** (trước reboot 11:48:44Z); sau reboot đã
  kiểm lại md5 từng file — **khớp từng số** (xem §3).
- Diff run1↔run2, run1↔run3: **chỉ 4 timing ffmpeg**
  (chirp/longA/polluted/longB). Mọi verdict giống hệt.
- Diff 243-run1↔244-run1: **S7c playSegment_calls 8→9** + 4 timing
  ffmpeg (chirp 0,21→0,302; longA 1,357→2,731; polluted 1,965→1,949;
  longB 1,299→1,468). S7c 8→9 KHÔNG phải thay đổi hành vi: đó là số
  lần xuất hiện chuỗi `playSegment` trong file (đếm tĩnh) — khối guard
  thêm 1 dòng COMMENT nhắc tới playSegment (dòng 591: "→ KHÔNG gọi
  playSegment, chỉ tắt segActive…"). Verdict S7c vẫn ĐẠT.
- Scripts repo (đã stage): `scripts/parity244-run.mjs`,
  `scripts/parity244-run-test.mjs` (sed từ bản 243, `node --check` OK,
  không còn chuỗi "243" trong file).

## §2. N2a — CHƯA ĐẠT, lần 46 (bit-identical với 242/243)

- worstErr 0,39800236722239146 st; worstAM 0,533859756390392; worstSB
  0,16009137668798298; +12 domFreq 889 Hz err +0,176 st AM 0,453; −12
  domFreq 215 Hz err −0,398 st AM 0,525; +7 domFreq 663,4785796780179
  err +0,111 st; −7 domFreq 289,56533754218526 err −0,243 st —
  **giống hệt đợt 242 và 243 từng số**.
- GIỮ CHƯA theo (k)-232. Không có thay đổi nào ở harness hay ở N2a.

## §3. Gate, reboot #198→#199 (11:48:44Z), driver chạy 2 lần

- **Reboot #198→#199 lúc 11:48:44Z (lần thứ 18 liên tiếp)** — btime
  1796556807 → 1796557724; boot_id #199
  `6aef000a-3fca-4f9c-91e4-351504836055`; `uptime -s` 2026-12-06
  11:48:44. #198 sống 917 s (11:33:27Z → 11:48:44Z). #199 còn sống lúc
  P4 viết LIMITS này (uptime 2.798,9 s lúc 12:35:23Z). Postboot #199:
  T56 poll1 = T5 poll0 byte-identical (md5 `bc3c305b…`), KET LUAN "DU
  DIEU KIEN chay WebKit"; file `POSTBOOT_PASS_199` tồn tại.
- **Harness KHÔNG mất gì:** 3 báo cáo parity244-report-run{1,2,3}.json
  + attempt-log đã ghi xong trước reboot; kiểm lại sau reboot md5 khớp
  từng số. Mock/A-B/fail-stop (11:44–11:45Z) cũng xong trước reboot;
  các file out trong scratch còn nguyên (md5 đã kiểm lại, §16).
  Thư mục stage /tmp của harness + /tmp/failstop244-test/ bị xóa theo
  reboot (như mọi lần) — bằng chứng đã ở hidden_files nên không mất.
- **Mốc DAT/GO của driver P3 (đọc từ driver-244.log + smoke log):**
  - Smoke: marker DAT 11:46:01Z; app ready 11:46:12 (bundle
    CRSG2aye); ph2 xong 11:48:45; KET LUAN 11:48:46 (records 1564).
    Script smoke KHÔNG tới dòng `exit=` và KHÔNG gỡ marker (chết theo
    reboot) → marker STALE.
  - Driver lần 1: bắt đầu 11:50:17Z, cảnh báo "marker DECODE da co
    truoc khi driver bat dau (stale…)", DAT lại, **bị kill 11:51:17Z
    (trap GO, đúng 60 s sau khi bắt đầu)** — lý do kill không ghi
    trong log (P3/T10 xác minh nếu cần); không pass nào chạy xong.
  - Driver lần 2: bắt đầu 11:51:41Z, DAT; long OK 11:56:56, a OK
    12:04:54, b OK 12:11:36, c OK 12:16:34, d OK 12:21:32; marker GO
    12:21:32Z (kết thúc bình thường). **Cả 5 pass att1, không W1
    abort, không retry.**
- **Dị thường thời gian smoke (ghi nhận, chưa giải thích được):**
  smoke JSON mtime 11:48:45.963Z và dòng log cuối 11:48:46.044Z —
  ~2 s SAU giờ boot #199 (11:48:44Z). Đã kiểm đồng hồ: `date -u` −
  uptime khớp btime trong 0,8 s nên không phải lệch đồng hồ hệ thống.
  Dữ liệu smoke tự nó đầy đủ và nhất quán nội bộ (1564 records,
  countersEnd đầy đủ, JSON parse được, boot field = #198) nên các số
  đo vẫn dùng được; chỉ mốc giờ cuối smoke là dị thường. P3/T10 phán
  nếu cần. Không suy diễn thêm.
- **P4 không ghi file nào trong cửa marker.** Mọi lần ghi của P4 đều
  gate-check trước (check-gate244.sh CLEAN), trừ 1 lần nhẹ F-244-P4-1
  (viết replay244-p4.py không check mới ngay trước đó — xem §15;
  marker đã GO nên thực tế không có cửa nào).
- **Ghi nhận cho đợt quét cửa của P3/T10 (không phải phán của P4):**
  trong cửa DECODE (marker lên 11:46:01Z → gỡ 12:21:32Z) có ĐÚNG 1
  file repo-1 được ghi: `apps/web/scripts/clicktest-enhance-preview244-pipe.mjs`
  (mtime 11:48:37Z, trong cửa smoke). Các file enhance/i18n khác cùng
  đợt (EnhancePanel.tsx 11:45:21, i18n en/vi.json 11:45:17,
  enhancePreview60Q1.test.ts 11:45:26) đều TRƯỚC khi marker lên
  (11:46:01Z) nên sạch. Không có file repo nào ghi sau khi driver gỡ
  marker (quét 12:21:32–12:37Z, các subtree apps/web/src, scripts,
  apps/web/scripts, server). P4 không gán số vi phạm — P3/T10 quét
  và phán.
- **Không quan sát thấy cửa W1 nào đợt 244** (không có marker
  W1-ACTIVE nào lúc kiểm 12:34Z; T4 poll-t4.log các poll #65–67
  decode-flag=0, boot #199). Verdict W1 chính thức thuộc T4/T10.

## §4. Fail-stop F-240-P4-1 — VẪN GIỮ (test có kiểm soát)

- Test lần 2 (bản chuẩn) 11:45:26–11:45:29Z trên **#198**: bản sao
  wait-batch244.sh với 3 attempt + marker GIẢ qua env `GATE_FLAG`
  tại `/tmp/failstop244-test/` (không chạm marker thật; đã copy đủ
  check-gate244.sh + gate-run244.sh vào /tmp). 3 attempt BLOCKED
  precheck (gate script thật, cờ giả) → `FAIL-STOP: tsc244-fromroot
  rc=3 — batch DUNG, khong sang buoc sau (F-240-P4-1)`, exit 3,
  KHÔNG chạy appsweb/vite/test/wide (không file log nào được tạo —
  /tmp/failstop244-test/ chỉ còn FAKE-MARKER + 3 script).
- Test lần 1 (11:45:17Z) LỖI SETUP, KẾT QUẢ ĐÃ BỎ: check-gate244.sh
  không có trong /tmp nên precheck "BLOCKED" do lệnh không tìm thấy,
  không phải do marker giả (xem F-244-P4-2, §15).
- Lưu ý cũ (giữ như 242/243): chữ "EXHAUSTED 20 attempts" hardcode
  trong run_gated là sai với bản test 3-attempt nhưng đúng ở production
  (20 attempt); chữ "sleep 60" trong thông báo precheck cũng hardcode
  (thực tế sleep 1) — không sửa.

## §5. Fix (A) guard — kiểm chứng bằng ép trigger (mock P4 + kịch bản P3)

- Fix (A) guard trong repo, md5 **`5ebec720ac1cd1100f817d99a201294a`**
  (không đổi từ khi P3 áp 06:58Z đợt 243). Bundle driver
  `index-CRSG2aye.js` (build 11:42Z, 298 modules, 14,85 s) chứa guard.
  **MỌI kiểm chứng dưới đây chạy TRÊN BẢN GUARD NGAY TỪ ĐẦU** — không
  còn lệch thời gian như đợt 243 (mock đầu chạy bản rút gọn).
- **Cách 1 — mock độc lập của P4** (`scripts/playfalse-trigger244.test.ts`
  + `scripts/playfalse244-run.mjs`, đã stage; chạy 11:44:00Z trên #198,
  RC=0): clip 300,64 s, sr=1000, phát ngược từ source 285,73 s, bước
  tick 0,17 s; decode đầu ngủ 4,55 s wall → preloadSec=15; trigger
  rebuild tại tick n=89 (ctxT 15,13, source 270,6): cửa sổ mới
  [240,6, 270,6], base 30040; đoạn active bắt đầu ctxT 14,96, offset
  29870 — NGOÀI cửa sổ mới 170 mẫu. **Fingerprint NỔ tại hold ctxT
  15,38, ph=270,6: dPc=+1, dPo=+1, dHlr=+1, dPf=0.** Đối chứng âm
  (1 tick moving sau trigger rồi freeze): pc delta 0, hlr delta 7,
  pf 0. Đối chứng đơn vị: player trần cửa sổ [240,6, 270,6], base
  30040, playSegment(29870)=false, playSegment(30040)=true. Số khớp
  từng số với mock 243 (cùng outsideBy=170, trigger n=89, fingerprint
  ctxT=15,38).
- **Cách 2 — kịch bản CHUNG của P3**
  (`apps/web/src/lib/reverseAudio244P3.test.ts`, hàm
  `forcedTriggerScenario`; P4 chạy lại độc lập bằng
  `node --experimental-strip-types`, 11:44:21Z, RC=0): **2 test PASS,
  số khớp từng số với 243**: A (seg@270,6, freeze@270,5333):
  outsideBy=67 mẫu (0,067 s), window2 [240,5330, 270,5330], base
  30107; loop1 pc=1, po=1, hlr=1, pf=0, hbr=0, relStart=0; loop2 pc=0,
  po=1, hlr=1, pf=0; replays=2, clamps=1, hits=0. B (seg@270,5,
  freeze@270,5, đối chứng 242): outsideBy=-33, loop1 pc=0, po=1,
  hlr=1, pf=0, relStart=0,033.
- **A/B fix vs no-fix** (script P4 `scratch/playfalse-ab244-p4.ts`,
  runner `scratch/playfalse-ab244-run.mjs`, log lưu
  `scratch/playfalse-ab244-p4-out.txt`; chạy 11:44:26Z, RC=0):
  NOFIX = `round244-p3/reverseAudioWiring-244-NOFIX.ts`, md5
  `4ef19ee74757f9c18fbc2b0cd6172ef2` = md5 trước-sửa đợt 242,
  byte-identical giữa 243/244; diff với repo hiện tại đúng khối guard
  587–621 (35 dòng thêm, 0 dòng xóa). **FIX A: loop1 pc=1 po=1 hlr=1
  pf=0 hbr=0 relStart=0; loop2 pc=0 po=1 hlr=1 pf=0; hits=0.
  NOFIX A: loop1 pf=1, hbr=1, po=1, pc=1, hlr=0, relStart=0; loop2
  pc=0, hlr=1, pf=0; hits=1** — đúng chữ ký 3 hit đợt 241.
  **17/17 kiểm tra PASS.**
- **Kết luận: fix (A) guard ĐÃ ĐƯỢC KIỂM CHỨNG bởi trigger thật trên
  cả 3 lớp** (mock P4 + kịch bản P3 + A/B), và lần này có thêm bằng
  chứng driver thật (§6.2).

## §6. playFalse sau fix (A) guard — 0 hit, VÀ clamp đã nổ live tại mép 270,6 TRÊN BẢN GUARD

### §6.1 Số hit: 0/6 pass, 0/2 pha

- pf244.py (P3) + đếm độc lập P4 (n11b244-p4.py, phase244-p4.py) khớp
  từng số: **playFalse Δ=0 mọi pass, mọi pha** (long/a/b/c/d/smoke,
  ph1+ph2). playOk pha1: long 434, a 253, b 242, c 260, d 249
  (tổng 1.438); pha2: long 115, a 127, b 120, c 122, d 124 (tổng 608);
  smoke 56/83. holdBranchRestart Δ=0 mọi pass.
- playClamped tổng **51**: long 7 (pha1 4 / pha2 3), a 12 (5/7),
  b 12 (7/5), c 12 (8/4), d 8 (5/3), smoke 0 (0/0). Phân bố theo ph:
  **2 tại ph=270,5333** (xem §6.2), **41 tại ph 300,27–300,53**,
  **8 tại ph 300,20–300,27** (nhánh tickEntry iii — clamp ở cuối cửa
  sổ, như 243).

### §6.2 Dấu vân tay của fix: 2 lần clamp LIVE tại đúng mép 270,6 — TRÊN BẢN GUARD

- **Pass c, pha1, idx 1778** (t=51.245,5 ms, ctxT=34,397, ph=
  270,53333333333336): playhead đóng băng tại 270,5333; tại idx 1778
  windowRebuilds 1→2 (rebuild hoàn tất, lastWindowDecodeMs 2523→2015
  ms) **đồng thời playClamped 7→8**, playFalse giữ 0. Đúng hình học
  ép trigger: rebuild hoàn tất giữa lúc hold tại mép → đoạn đang lặp
  nằm ngoài cửa sổ mới → clamp nổ thay vì false. (Cùng mẫu với 243
  pass c idx 6302.)
- **Pass long, pha2, idx 7642** (t=239.482 ms, ctxT=151,081, ph=
  270,53333333333336): playhead đóng băng tại 270,5333; playClamped
  6→7 tại idx 7642 (không có rebuild cùng record — windowRebuilds giữ
  10, lastWindowDecodeMs giữ 1866 ms; clamp nổ ở lần loop replay sau
  trong lúc hold tại mép), playFalse giữ 0. (Cùng mẫu với 243 smoke
  idx 3564.)
- ph=270,5333 = đúng freeze ph của kịch bản ép trigger A (seg@270,6,
  freeze@270,5333, outsideBy=67 mẫu). Đợt 243: **2 lần** clamp tại
  mép này nhưng trên bundle rút gọn. Đợt 244: **2 lần, cả 2 trên BẢN
  GUARD trong driver thật** (1 ở pha1, 1 ở pha2), pf=0.
- Không suy diễn thêm về tần suất: 2/278 replay (xem §6.3).

### §6.3 278 lần replay tại ph ≤270,6 — 2 clamp, 0 false

- Đếm độc lập từ 6 JSON (mẫu có holdLoopRestart tăng so với mẫu trước
  và ph ≤270,6; cùng phương pháp 242/243): long **69** (ph1 61 / ph2
  8), a **57** (46/11), b **43** (37/6), c **49** (39/10), d **60**
  (51/9), smoke **0** → **tổng 278** (ph1 234, ph2 44; 243: 307).
  Trong 278 lần: **2 lần playClamped-delta > 0** (đúng 2 ca §6.2) và
  **0 lần playFalse-delta > 0**.
- Playhead đóng băng tại đúng ph=270,53333333333336: long 213 mẫu
  (pha1 72, pha2 141), a 4 (1/3), b 114 (0/114), c 140 (139/1),
  d 179 (63/116), smoke 0 → tổng 650 mẫu. (243: long 225, a 3, b 3,
  c 107, d 4, smoke 121.)

### §6.4 Kết luận — nợ 243 ĐÓNG

- **Fix (A) guard ĐÃ ĐƯỢC KIỂM CHỨNG Ở TẦNG CƠ CHẾ + CÓ BẰNG CHỨNG
  DRIVER THẬT.** Bốn lớp bằng chứng độc lập cùng hướng: (1) ép trigger
  mock P4 trên bản guard (fingerprint nổ, §5); (2) kịch bản chung P3
  2/2 PASS trên bản guard (§5); (3) A/B 17/17 PASS, no-fix tái hiện
  hit 241 (§5); (4) **2 lần clamp live tại đúng mép 270,6 trong
  driver thật trên bản guard** (pha1 + pha2), pf=0 (§6.2). Nợ đợt 243
  ("bằng chứng driver cho bản guard chờ đợt 244") **ĐÓNG**.
- Không tuyên bố gì thêm về (A) ngoài phạm vi này: 2 lần live là
  bằng chứng đủ để đóng nợ kiểm chứng cơ chế trên bản guard, không
  phải thống kê tần suất. Phía đồng hồ (P2-244) chờ P2 nộp LIMITS —
  P4 không phán thay.

## §7. Bảng 6 pass (driver #199, smoke #198, bundle CRSG2aye)

| pass | decode đầu (ms) | loadPreClick | rebuild ph1 | J live ph1 | playOk ph1/ph2 | playClamped ph1/ph2 | holdMax (s) | flush ≥6 s ph1 | demux >900 ms | re-decode |
|---|---|---|---|---|---|---|---|---|---|---|
| long | 3.689 | 2,83 | 8 | 8/8 | 434/115 | 4/3 | 2,725 | 0/9 | 0 | −0,970 s / flush −1,106 s |
| a | 2.230 | 0,82 | 5 | 5/5 | 253/127 | 5/7 | 2,020 | 0/6 | 0 | −0,568 s / −0,386 s |
| b | 2.731 | 0,84 | 5 | 5/5 | 242/120 | 7/5 | 2,261 | 0/6 | 0 | −0,712 s / −0,809 s |
| c | 2.340 | 2,38 | 5 | 5/5 | 260/122 | 8/4 | 1,849 | 0/6 | 0 | −0,328 s / −0,126 s |
| d | 2.134 | 0,50 | 5 | 5/5 | 249/124 | 5/3 | 1,730 | 0/6 | 0 | −0,015 s / −0,050 s |
| smoke | 22.511 | 8,91 | 2 | 2/2 | 56/83 | 0/0 | 3,811 | 3/3 | 0 | n/a (redecode 13,214 s) |

- Ghi chú J live: đếm theo decodeEnds pha1 (decodeMs ≤ preloadSec) —
  cùng phương pháp 242/243. Đợt này **28/28 mẫu đều live** (long 8 +
  a/b/c/d 5 mỗi pass), smoke 2/2. Biên hẹp nhất (P3 jlive244): long
  10,699 s (rebuild #3 decode 4,301 ms, preload 15 s), a 11,803 s,
  b 12,663 s, c 11,366 s, d 12,402 s.
- Ghi chú holdMax: số CHUẨN là countersEnd (cả 2 pha). Lát cắt ph1
  của analyze ghi a = 1,950 s (max của a ở pha2 — 2,020 s) — P4 đã
  lấy theo countersEnd 2,020 s (lớp F-243-P4-6, xem §15).
- Ghi chú smoke: chạy trên #198, máy rất tải lúc mở (load 8,91 /
  8,05 / 4,21), decode đầu 22,511 s (demux 914, flush 21,005),
  preloadEsc=1, preloadSecUsed=25, partialFail=1 (pha 2 — xem §12).
  3 flush ≥6 s pha1 của smoke (22,511 / 13,409 / 14,799 s) KHÔNG nằm
  trong số 0/33 của final244 (chỉ tính pass normal) — ghi riêng ở đây.
- Re-decode 5/5 nhanh hơn (lũy kế 100/130 sau 244 — 95/125 sau 243
  + 5). Lần 2 luôn nhanh hơn lần 1 (decode lẫn flush).
- RMS=0 (A): **0 mẫu cả 6 pass** (xem §0 — chuỗi sạch 1 → 2).

## §8. N11b — CHUẨN n=55, median 2,473 s, ĐẠT 51/55

- Baseline 243 (P4-243 §8 + P3-243 final243-out.txt khớp từng số):
  CHUẨN n=52, tổng 160,060, mean 3,078, median 2,474, ĐẠT 48/52;
  THAM CHIẾU P3 n=53, tổng 168,933, mean 3,187, median 2,475, ĐẠT
  48/53; THAM CHIẾU P4 n=56, tổng 175,254, mean 3,130, median 2,474,
  ĐẠT 51/56. Script n11b244-p4.py đã sửa sang baseline 243 TRƯỚC khi
  chạy (assert tổng 160,060/168,933/175,254 đều pass — bài học
  F-243-P4-1).
- Điểm mới 244 (decode đầu / loadPreClick1 / đủ điều kiện <1,2):
  long 3,689 s / 2,83 / KHÔNG; a 2,230 / 0,82 / CÓ; b 2,731 / 0,84 /
  CÓ; c 2,340 / 2,38 / KHÔNG; d 2,134 / 0,50 / CÓ.
- **KẾT QUẢ CHUẨN (loại long): n=55, tổng 167,155, mean 3,039, median
  2,473, ĐẠT 51/55** (mới a 2,230 + b 2,731 + d 2,134). Khớp final244.py
  của P3 từng số (cùng sorted list).
- **THAM CHIẾU P4 (mang long lịch sử): n=59, tổng 182,349, mean 3,091,
  median 2,473, ĐẠT 54/59.**
- THAM CHIẾU P3 (CHUẨN-244 + long-244) KHÔNG tính được theo định nghĩa
  (long-244 không đủ điều kiện, loadPreClick 2,83); nếu cộng long cho
  tham khảo: n=56, tổng 170,844, mean 3,051, median 2,503, ĐẠT 52/56
  — chỉ để tham khảo, không dùng để phán.
- N11b thuoc1/thuoc2 (analyze): long thuoc1 click→loaded vs thuoc2
  decode — xem analyze244-p4-out.txt (diff rỗng với P3 khi cùng thứ
  tự đối số, §14).

## §9. Drift — cụm 77 / over-bar S2 600 (giảm mạnh so với 243: 113/811)

- drift244-stats (S2, pha1, thước |peakHz/ph|, bar 0,5 s):

| pass | kept | med | p90 | max | overBar | FROZEN | MOVING |
|---|---|---|---|---|---|---|---|
| long | 5.624 | 0,081 | 0,322 | 0,719 | 122 | 122 | 0 |
| a | 4.317 | 0,137 | 0,381 | 0,663 | 203 | 201 | 2 |
| b | 4.265 | 0,115 | 0,333 | 0,604 | 73 | 70 | 3 |
| c | 4.469 | 0,122 | 0,367 | 0,926 | 131 | 126 | 5 |
| d | 4.435 | 0,130 | 0,348 | 0,763 | 71 | 70 | 1 |

- **Tổng overBar S2 600** (243: 811). **Tổng cụm (dive): 77**
  (long 16, a 22, b 13, c 13, d 13 — 243: 113 = 26/28/23/20/16).
  Analyze thô: FROZEN over-bar 589 (122/201/70/126/70) + MOVING 11
  (0/2/3/5/1) = 600; S2 lọc còn 600 — **thô = S2 từng pass** (khác
  243: thô 812, S2 811, chênh 1).
- Medians so với 243: long giảm 0,111→0,081; a tăng nhẹ 0,126→0,137;
  b giảm 0,126→0,115; c giảm 0,130→0,122; d giảm 0,133→0,130. Max:
  long 0,711→0,719 (tăng nhẹ), a 0,752→0,663 (giảm), b 0,685→0,604
  (giảm), c 0,752→0,926 (tăng), d 0,685→0,763 (tăng). Smoke: med 0,263 /
  p90 0,452 / max 1,189 (243: 0,133/0,333/0,859 — smoke đợt này nhiễu
  hơn hẳn, máy tải nặng lúc mở).
- holdMax (countersEnd — số CHUẨN): long 2,725 s, a 2,020, b 2,261,
  c 1,849, d 1,730, smoke 3,811 (243: 2,804 / 1,710 / 1,881 / 1,460 /
  1,852 / 3,019 — long/a/b/d giảm, c tăng, smoke tăng).
- Long dive (P4, longA244-dive-p4.mjs, argv file long): **16 cụm**;
  max drift −0,719 @ idxKept 1111, t=58.383,1 ms, ph=270,53,
  peakHz=2950 (cụm 2, n=7, ph 270,5333 — đúng mép clamp). Các cụm đều
  là hold đóng băng tại ph cố định (270,53 / 290,6 / 279,53 / 250,43 /
  220,43 / 210,43 / 180,33) — cùng chữ ký như 242/243.
- P3 analyze244-out.txt vs P4 analyze244-p4-out.txt: **IDENTICAL
  khi cùng thứ tự đối số** (glob a,b,c,d,long,smoke — 183.406 B mỗi
  file, md5 khớp sau khi chạy lại; xem §14).

## §10. Pool r2p — 165 file / 968 rebuild; D 2/968, H2/H3/J15 0/968

- Pool (r2p244-p4.py — **đã sửa lỗi lớp F-243-P4-2**: bản sed ban đầu
  thiếu dòng glob round243; đã thêm trước khi chạy):
  **165 file / 968 rebuild** (243: 160/940; +5 file 244, +28 rebuild
  mẫu). J12: 481 rebuild có preload >12 s (243: 475); J15: 382 rebuild
  có preload >15 s (243: 382 — không đổi).
- **J15: trượt 0/968, biên nhỏ nhất khi ĐỦ = 0,318 s — KHÔNG ĐỔI (đợt
  thứ 9).** Pool "phân biệt thật" (decode-sau >15 s): 5 — **đều cũ**
  (209-long ×4: k=2,3,6,7; 226-c ×1: k=7, prev 5,605 → actual 17,497);
  **0 mới đợt 244**.
- **J12: 481/17, 0 mới đợt 244.** 17 ca phân biệt thật theo đợt:
  209:6, 214:1, 217:2, 224:2, 225:1, 226:3, 229:1, 242:1 (long #1).
- Quy tắc lịch sử (P4-233, offline): D-san12 trượt **2/968** (không
  đổi — 224-a #1 thiếu 0,484 s; 226-c #7 thiếu 5,287 s); H2-count8
  trượt 0/968 (biên nhỏ nhất khi ĐỦ 1,086 s); H3 trượt 0/968 (biên
  0,639 s); J-max(12,3x+1) trượt 0/968 (biên 0,318 s).
- **Vọt >2×: 62 cặp (243: 61), +1 mới đợt 244: 244-normal-a #3, 2,14×
  (1,493 s → 3,197 s).** Max pool 6,61× (213-a #2, không đổi).
  (Vọt là dòng vọt, KHÔNG phải case J12 — bài học F-242-P4-13.)
- NHANH J15 đợt 244 (analyze, per-file): long sàn 8 + hệ số 0
  (4,199→15,000; …; 3,224→15,000), phân biệt thật 0; a/b/c/d sàn 5,
  hệ số 0, phân biệt thật 0; smoke sàn 0 + hệ số 2 (13,409→25,000;
  14,799→25,000), phân biệt thật 1 (smoke ngoài pool).
- Đối chiếu r2p P3 vs P4: **per-file sorted IDENTICAL** (165 file),
  mọi tổng (J15 382/5, J12 481/17, vọt 62, 968 rebuild) khớp từng số;
  diff thô 131 dòng chỉ là thứ tự liệt kê file khác nhau (§14).

## §11. Sampler v2 — TẮT (early-rate 0,0%)

- Luật (f)-221: đo early-rate ngay sau pass a (flush ≥6 s pha1 của
  long+a). 244: long 0/9, a 0/6 → **early-rate 0/15 = 0,0% ≤ 15%
  → KHÔNG chạy sampler v2** (P4 chạy lại early-rate244.py độc lập,
  khớp; P3 watcher log `early-rate244.log` khớp).
- **Khác đợt 243: early-rate watcher ĐÃ để lại log đầy đủ lần này**
  (watcher bắt đầu 11:44:30, khởi động lại 11:51:38 sau reboot;
  12:05:09 pass a OK — chạy early-rate 0/15 — KHÔNG chạy sampler v2
  — watcher kết thúc 12:05:09). Bất thường quy trình đợt 243 (watcher
  không để lại log) không tái diễn. **Chuỗi BẬT: 0** (242: 1; 243: 0).
- Flush ≥6 s: pha1 **0/33**, mọi pha **0/48** (chỉ pass normal; 243:
  pha1 1/34, mọi pha 1/49). Smoke riêng: pha1 3/3 (xem §7). Demux
  >900 ms: **0** đợt 244 (pool tổng 48 lần, lần mới nhất vẫn là
  243-long first 1.931 s + rebuild 0,906 s).

## §12. PFR — 0/237 (analyze, pha 1) — NHƯNG smoke pha 2 có partial fail thật

- PFR (analyze, chỉ tính pha 1 như mọi thước cũ): **0 record có pfr
  cả 6 pass** (pfr=null xuyên suốt pha 1; partialFail ph1 = 0). Lũy kế:
  0/231 sau 243 → **0/237** sau 244 (+6/đợt theo lệ đứng). P3
  analyze244-out.txt khớp từng dòng.
- **Đính chính phạm vi (P4 tự nêu, không giấu):** smoke pha 2 có
  partial fail thật — **3 record pfr** (idx 1561–1563, ph2,
  ph=280,0333, lý do "partial fail: AudioDecoder flush timeout 30 s"),
  countersEnd partialFail=1, decode cuối 42,092 s (path=full, frames=0, flush timeout 30 s). Đây là lần re-decode
  rebuild #3 của smoke trên #198, máy tải nặng (load1 8,91 lúc mở).
  Vì analyze chỉ đếm pfr trên pha 1 nên 3 record này KHÔNG nằm trong
  số 0/237 — P4 không tuyên bố "đợt này 0 partial fail" cho toàn bộ
  đợt. T10/parent phán xem có cần sửa lệ đếm PFR (tính cả pha 2) hay
  ghi nhận riêng ca smoke này.

## §13. Batch — DONE 12:33:42Z (toàn attempt 1, không block/abort)

- wait-batch244.sh: tsc-fromroot rc=0 (12:31:09Z), tsc-appsweb rc=0
  (12:32:25Z), vite rc=0 (12:33:11Z), parity-test rc=0 (12:33:32Z),
  wide rc=0 (12:33:42Z). **BATCH244 DONE 12:33:42Z.**
- tsc: 0 error cả 2 log (fromroot + appsweb).
- vite: bundle `index-DX-Ro3-k.js`, 1.789.711 B, md5
  `c7af17377b12ae947b3706941fedaa24` — **KHÁC tên bundle với driver
  (CRSG2aye)** vì có code mới vào sau khi P3 build 11:42Z: EnhancePanel.tsx
  (11:45:21), i18n en/vi.json (11:45:17), enhancePreview60Q1.test.ts
  (11:45:26), clicktest-enhance-preview244-pipe.mjs (11:48:37) — xem
  §3. Batch phản ánh đúng repo mới nhất lúc chạy; bundle driver vẫn là
  CRSG2aye (số đo P3 không bị ảnh hưởng).
- parity-test: **PASS 40 test** (parity244-test.log).
- wide: **KET HOP 20/20 | band 20/20 | WIDE 20/20** (run1 10/10 +
  run2 10/10, file chrome-2026-11-28T11-49-11-642Z.json; non-m12
  band-only 70/70; -12 maxAM=0,240 max|errSt|=0,030).
- Batch chạy sau khi driver P3 xong (marker gỡ 12:21:32Z) và sau khi
  P1 không còn sửa code repo (file nguồn mới nhất là của P3 11:40 +
  P4 11:39; P1-244 chỉ render trong thư mục riêng, không sửa code).
  Batch chạy chậm hơn thường (tsc ~2 phút mỗi bước) do P1 đang render
  nặng tranh CPU. Không reboot trong lúc batch (khác 243: batch trên
  #196 sau reboot; đợt này batch trên #199, không reboot thêm).

## §14. Đối chiếu P3 — KHỚP TOÀN BỘ 14 HẠNG MỤC (đối chiếu file out của P3)

- **P3 LIMITS chưa nộp lúc P4 viết** (kiểm lần cuối 12:37Z) — bảng
  dưới đối chiếu trực tiếp các file out của P3 (analyze244-out.txt,
  pf244-out.txt, final244-out.txt, r2p244-out.txt, jlive244-out.txt,
  flush-pool244-out.txt, extract244-out.txt, drule244-out.txt) với
  script độc lập của P4 trên cùng 6 JSON. Nếu LIMITS P3 nộp sau có số
  khác các file out này, T10 đối chiếu lại.
- P4 chạy lại độc lập mọi script P3 (analyze244.py, pf244.py,
  final244.py, r2p244.py) + script riêng (analyze244-p4.py,
  phase244-p4.py, drift244-p4.py, drift244-stats.py,
  longA244-dive-p4.mjs, r2p244-p4.py, n11b244-p4.py, early-rate244.py,
  replay244-p4.py) trên cùng 6 JSON. Quy ước đếm đã thống nhất với P3
  từ các đợt trước (vọt ≠ J12; rebuild đếm theo decodeEnds ph1;
  replay đếm theo ΔholdLoopRestart>0; holdMax CHUẨN là countersEnd).

| # | Hạng mục | P3 (file out) | P4 độc lập | KHỚP |
|---|---|---|---|---|
| 1 | playFalse | 0 mọi pass/pha (pf244) | 0 mọi pass/pha (pf244 + n11b + phase) | KHỚP |
| 2 | playClamped | 51 (chưa có LIMITS P3 — theo analyze/final: long 7, a 12, b 12, c 12, d 8, smoke 0) | 51 (long 4/3, a 5/7, b 7/5, c 8/4, d 5/3, smoke 0/0; 2 @270,5333 + 41 @300,27–300,53 + 8 @300,20–300,27) | KHỚP |
| 3 | playOk | ph1 1.438 / ph2 608, smoke 56/83 (pf244) | ph1 1.438 (434/253/242/260/249), ph2 608 (115/127/120/122/124), smoke 56/83 | KHỚP |
| 4 | RMS=0 (A) | 0 mẫu cả 6 pass (final244) | 0 mẫu cả 6 pass (final244 + analyze) | KHỚP |
| 5 | J live | 28/28 ph1 + smoke 2/2 (jlive244) | 28/28 (8+5+5+5+5) + smoke 2/2 | KHỚP |
| 6 | J15/J12 | 382/5; 481/17; 0/968, biên 0,318 s (final244 + r2p244) | 382/5; 481/17; 0/968, biên 0,318 s | KHỚP |
| 7 | Vọt >2× | 62 cặp, +1 a #3 2,14× (final244) | 62 cặp, +1 a #3 2,14× (1,493→3,197 s) | KHỚP |
| 8 | N11b | n=55, median 2,473, mean 3,039, ĐẠT 51/55 (final244) | n=55, median 2,473, mean 3,039, ĐẠT 51/55 | KHỚP |
| 9 | Flush ≥6 s | ph1 0/33, mọi pha 0/48 (final244) | ph1 0/33, mọi pha 0/48 (normal); smoke ph1 3/3 riêng | KHỚP |
| 10 | Demux >900 ms | 0 (final244 + flush-pool244) | 0 đợt 244 (pool tổng 48, mới nhất 243-long) | KHỚP |
| 11 | Re-decode | 5/5 nhanh hơn (final244) | 5/5 (long −970 ms, a −568 ms, b −712 ms, c −328 ms, d −15 ms) | KHỚP |
| 12 | Drift/analyze | 77 cụm / 600 over-bar; analyze 2.282 dòng (analyze244-out.txt 183.406 B) | 77 cụm (16/22/13/13/13) / 600 over-bar (122/203/73/131/71); analyze P3 vs P4 **byte-identical khi cùng thứ tự đối số** | KHỚP |
| 13 | PFR | 0 rec (analyze, pha 1) | 0 rec pha 1 cả 6 pass; lũy kế 0/237; smoke ph2 3 rec pfr ghi riêng (§12) | KHỚP (với đính chính §12) |
| 14 | Sampler | TẮT, early-rate 0/15 = 0,0% (early-rate244.log) | TẮT, early-rate 0/15 = 0,0% (chạy lại độc lập) | KHỚP |

- **Replay tại ph ≤270,6:** P4 đếm độc lập **278 (ph1 234, ph2 44 —
  long 69, a 57, b 43, c 49, d 60, smoke 0)**. Trong 278: 2 clamp
  (long ph2 idx 7642 + c ph1 idx 1778), 0 false. P3 chưa công bố số
  replay đợt này trong file out (không có mục replay trong final244)
  — T10 đối chiếu khi P3 nộp LIMITS; phương pháp đếm giống 242/243.
- **Kiểm chứng diff (không chỉ tin tên file giống nhau):**
  analyze P4 vs P3 **byte-identical** khi chạy cùng thứ tự đối số
  (glob a,b,c,d,long,smoke; 183.406 B mỗi file) — diff lần đầu lệch
  chỉ vì P4 truyền đối số theo thứ tự long,a,b,c,d,smoke (nội dung
  từng pass giống hệt, chỉ khác thứ tự mục); pf/final **identical**
  ngay lần đầu; r2p per-file **sorted identical** (165 file), chỉ
  khác thứ tự liệt kê (diff thô 131 dòng).
- **(A):** cơ chế clamp ĐẠT trên bản guard cả mock lẫn driver thật
  (§5–§6); phía đồng hồ (P2-244) chờ P2 nộp LIMITS — P4 không phán
  thay. **(A) GIỮ làm lệ đứng** tới khi parent quyết (theo (k)-242 +
  (m)-242).

## §15. F-numbers đợt 244 (P4)

- **F-244-P4-1** (mới, TỰ NHẬN — vi phạm quy trình nhẹ): viết
  `scratch/replay244-p4.py` bằng `muse.write` mà KHÔNG chạy
  check-gate244.sh ngay trước đó (lần check gần nhất 12:24:18Z, ~1
  phút trước; marker đã GO từ 12:21:32Z nên thực tế không có cửa
  nào, và file vẫn được kiểm lại gate trước khi chạy). Không ảnh
  hưởng số đo. Bài học: **gate-check trong CÙNG lệnh với lần ghi**,
  không dựa vào lần check trước đó — dù chỉ cách 1 phút.
- **F-244-P4-2** (mới): fail-stop lần 1 lỗi setup — bản sao
  wait-batch244.sh trong /tmp thiếu check-gate244.sh + gate-run244.sh
  nên precheck "BLOCKED" do lệnh không tìm thấy, không phải do marker
  giả. Kết quả lần 1 đã bỏ; chạy lại chuẩn sau khi copy đủ bộ script
  (lần 2: 3× BLOCKED bởi marker giả thật, FAIL-STOP đúng). Bài học:
  **test copy phải mang đủ bộ script gate**, không chỉ file chính.
- **F-244-P4-3** (mới): replay244-p4.py lần 1 crash FileNotFoundError
  — tên file smoke thiếu "normal-" (đúng tên là
  `audio-probe-244-…-smoke.json`). Đã sửa + chạy lại, rc=0. Cùng lớp
  F-243-P4-3/F-242-P4-8 (đường dẫn mặc định sai) — luôn kiểm tên file
  thật trên đĩa trước khi chạy script mới.
- **F-244-P4-4** (mới): đếm phân bố clamp lần đầu sai — đếm số RECORD
  có delta thay vì TỔNG delta (49 thay vì 51; có record dpc=2). Đã
  đếm lại theo tổng delta, khớp countersEnd 51. Bài học: **khi đếm
  delta, cộng delta chứ không đếm record**.
- F-243-P4-1 (baseline sed cũ): đợt này đã sửa đúng TRƯỚC khi chạy —
  n11b baseline 243, assert tổng 160,060/168,933/175,254 đều pass.
- F-243-P4-2 (glob r2p thiếu round): đợt này đã thêm dòng glob
  round243 trước khi chạy (pool 165 file / 968 rebuild, khớp P3).
- F-243-P4-6 (holdMax đọc nhầm lát cắt ph1): đợt này đọc đúng
  countersEnd (a=2,020 s, không phải 1,950 s của lát cắt ph1).
- F-243-P4-5 (vi phạm gate đợt 243): đợt này KHÔNG tái diễn ở mức
  vi phạm — mọi lần ghi trong cửa đều không có (trừ F-244-P4-1 nhẹ,
  ngoài cửa).
- F-240-P4-1 (fail-stop): VẪN GIỮ (xem §4).

## §16. File nộp cờ + xác minh

- `scripts/parity244-run.mjs` (harness runner đợt 244; sed từ bản 243,
  `node --check` OK, không còn "243")
- `scripts/parity244-run-test.mjs` (parity test đợt 244; 40 test PASS
  trong batch, §13)
- `scripts/playfalse-trigger244.test.ts` (mock ép trigger độc lập của
  P4 — kịch bản trigger + đối chứng âm + đối chứng đơn vị, §5)
- `scripts/playfalse244-run.mjs` (runner cho mock ép trigger P4, §5)
- `docs/PHASE9_ROUND244_P4_LIMITS.md` (file này)
- `docs/PHASE9_ROUND244_P4_LIMITS.md.done` (0 byte)
- Paths file NUL-delimited:
  `~/workspace/repo-1-push/paths-loop/phase9-round244-p4.txt` (6 entry
  trên, đường dẫn tương đối từ repo-1, không header, không binary).
- Xác minh sau lần viết cuối (size/md5 đo sau khi viết xong, KHÔNG sửa
  file sau đó — bài học P4-241): xem báo cáo nộp cờ của P4-244 gửi parent
  (size/md5 LIMITS + paths md5 + kiểm tra từng entry tồn tại + `.done`
  0 byte + đếm dòng).
- Scratch P4 đợt 244:
  `hidden_files/round244-p4/` (báo cáo harness run1/run2/run3 +
  canonical, log gate/batch/tsc/vite/test/wide, script phân tích
  n11b/analyze/phase/drift/r2p/replay + out file tương ứng, log
  fail-stop test, log A/B playfalse, draft LIMITS này).
- Ghi chú: `scripts/playfalse244-run.mjs` + `playfalse-trigger244.test.ts`
  chạy bằng esbuild bundle ra /tmp (ngoài vùng gate); bundle /tmp bị
  xóa theo reboot #198→#199 nhưng kết quả đã lưu trong scratch
  (playfalse244-out.txt, playfalse-ab244-p4-out.txt) nên không mất.

## §17. Phụ lục — Reboot #198→#199 11:48:44Z: ảnh hưởng chi tiết

### §17.1 Sự kiện (đã kiểm trực tiếp trên đĩa)

- Btime #198 = 1796556807 (11:33:27Z); btime #199 = 1796557724
  (11:48:44Z); boot_id #199 6aef000a-3fca-4f9c-91e4-351504836055;
  `uptime -s` 2026-12-06 11:48:44. #198 sống 917 s. **Lần thứ 18
  liên tiếp** (243: lần 16, #196→#197 08:06:39Z; #197→#198 11:33:27Z
  là lần 17).
- Kiểm đồng hồ: `date -u` − uptime khớp btime trong 0,8 s (12:35:23Z)
  — đồng hồ hệ thống nhất quán; dị thường 2 s ở §3 không phải do
  lệch đồng hồ hệ thống (xem §3).
- T56-244: postboot #199 PASS (poll1 = poll0 byte-identical, md5
  bc3c305b…; file POSTBOOT_PASS_199). T5-244: cache .deb không sống
  qua reboot (theo mẫu các đợt trước — T5 LIMITS đã nộp, xem đó).

### §17.2 Phép đo — KHÔNG bị gián đoạn (trừ smoke dở dang, xem §17.3)

- Harness run1/2/3 xong trước reboot (11:40–11:44Z); md5 kiểm lại
  sau reboot khớp từng số. Mock ép trigger + kịch bản P3 + A/B
  (11:44Z) + fail-stop test (11:45Z) đều xong trước reboot; các file
  out đã ở hidden_files nên không mất. Toàn bộ probe P3 (driver lần 2)
  chạy trên #199. Không phép đo nào của P4 phải chạy lại vì reboot.
- P3 driver lần 1 (11:50:17Z) chết 11:51:17Z — SAU reboot, không phải
  do reboot (lý do không ghi trong log; P3/T10 xác minh nếu cần).
  Driver lần 2 (11:51:41Z) chạy trọn 5 pass trên #199.

### §17.3 Những gì reboot ĐÃ gián đoạn (đầy đủ)

- Smoke P3 (11:46–11:48Z) dở dang: script smoke không tới dòng
  `exit=`, không gỡ marker (marker STALE tới 11:50:17Z, driver lần 1
  ghi nhận); nhưng JSON smoke đã đầy đủ (1564 records, countersEnd
  đầy đủ, mtime 11:48:45.963Z) và các số smoke dùng được — xem dị
  thường 2 s ở §3.
- 2 waiter nền của P4 (chờ driver P3) bị SIGTERM theo reboot
  (11:49Z + 11:51Z) — P4 chuyển sang chờ foreground (sleep 115 s +
  kiểm trạng thái) nên không mất theo dõi; driver vẫn được chờ đủ tới
  khi GO 12:21:32Z.
- /tmp mất: thư mục stage mktemp của harness, /tmp/failstop244-test/
  (bản sao test + marker giả), bundle A/B /tmp/playfalse-ab244-p4.mjs
  — đều đã có bản lưu trong hidden_files nên không mất bằng chứng.
  Draft LIMITS KHÔNG nằm trong /tmp (viết trong
  `hidden_files/round244-p4/scratch/` sau reboot).
- Phiên exec của P4 bị ngắt giữa chừng (11:48–11:51Z) — subagent tự
  nối lại. Không file repo-1 nào bị ảnh hưởng (lần ghi repo đầu tiên
  sau reboot là của luồng enhance 11:48:37Z — xem §3; P4 ghi repo
  lần đầu lúc 11:39Z, trước reboot).
