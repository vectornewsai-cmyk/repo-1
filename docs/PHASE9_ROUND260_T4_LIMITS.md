# PHASE9_ROUND260_T4_LIMITS.md — T4-260: YÊN #125 / P3' / SỔ ĐỀ XUẤT / W1 / DECODE

- Mở đợt: 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). Hạn cứng: 20:35:51Z. Hạn nộp sớm: ~19:35:51Z.
- Boot đợt mở #226: btime 1796745142 = 15:52:22Z, boot_id `86e54f40-e21d-45a5-a8e8-a037757c5afb`.
  **Reboot #46 giữa đợt** (xem §14): #226 chết ~17:52:58Z; boot mới #227, btime 1796752378,
  boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`. Đợt 260 nay chạy trên #227.
- Neo parent-259 (aggregate 71.751 B / md5 `51c66d3e`, ĐỢT SẠCH #40, (q) parent-259 = 53):
  yên #124 0 lượt hợp lệ (0 attempt, gate không mở); chuỗi lượt hợp lệ 2 → 0 (ĐỨT);
  chuỗi 0-valid 0 → 1. P3' GIỮ 77 (verified_core n 72, mean 48,1528; gap 5).
  Sổ đề xuất GIỮ 213/216 distinct, occ 333/352. Labellag (b) chuỗi 10; lag5 (b) chuỗi 0.
  W1: 0 cửa đợt 259; chuỗi 0-vi-phạm GIỮ 0. DECODE 107 → 113 (6 F đợt 259).
- **KHÔNG PUSH. KHÔNG sửa aggregate-259, GAP, MEMORY.md. KHÔNG tự phán đợt sạch/pre-fill —
  parent quyết FINAL ở §14.2-260.** Mọi claim có số đo thật trên đĩa.

## §0. Verdict — đề xuất (parent quyết FINAL ở §14.2-260)

- **Yên #125: 1 LƯỢT HỢP LỆ — attempt3-a4ea1cdc.** 3 attempt trên #227 (poll #20/#21/#22):
  attempt1 exit 0, 20/20 — KHÔNG HỢP LỆ (class B VI PHẠM B2, load1 max 4,12 > 4);
  attempt2 exit 2 (wedged/timeout, JSON partial n=177) — KHÔNG HỢP LỆ (class B VI PHẠM B5,
  RAM min 498 MB < 500 MB); attempt3 exit 0, 20/20, class B ĐẠT 5/5 — **LƯỢT HỢP LỆ**.
  Đề xuất: chuỗi lượt hợp lệ 0 → 1; chuỗi 0-valid 1 → 0. **P3' 77 → 78 (đề xuất).**
- **Sổ đề xuất 213/216 → 216/219 distinct, occ 333/352 → 337/356, valid_rounds_p3 74 → 75
  (đề xuất).** Seq mới [157, 319, 423] (393 đã có). Analyzer attempt3: labellag (c2) n=4,
  lag 1f; lag5 (b) 0 occurrence; stall P3' 4/4 ĐẠT (3, 3, 2, 7); c2coverage 4/4; F6' ĐÓNG;
  P1 DUNG (p=0,000195922), P3-A1 DUNG (p=0,0015289), P7 DUNG; perpass 20/20.
- **Median chain: verified_core n 72 → 73, mean 48,1528 → 48,1918, min 39,0, max 60,0,
  over60 0; claimed 78; gap GIỮ 5.** Xcheck LECH giữ nguyên 2 (141, 142); problems 34 = 34.
- **W1: 3 cửa — 2 CÓ SỰ KIỆN.** W1-1: P1 3 file + P3 1 file → **F-260-T4-1 mới**;
  W1-2: SẠCH (0 file); W1-3: T8 1 file → **F-260-T4-2 mới**. Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
  Chi tiết §7.3.
- **DECODE-260: P3 đề xuất 113 → 120 (7 F); T4 XÁC MINH ĐỘC LẬP 2 LẦN — KHỚP P3 về nhóm
  và số file mọi cửa** (S1 15 file; G1 16 theo P3 / 13 theo T4 — chênh 3 file P3 ở biên b
  17:49:13Z do khoảng đóng/mở, nhóm khớp; D1 52 file). G1 0 F theo tiền lệ. repo-1: 0 file
  trong S1/D1 theo cả 3 lần quét (P3 18:51:40Z + T4 ×2). Chi tiết §7.2.
- **(A): P3 ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS; đề xuất chuỗi (A) 1 → 2.** Sampler v2 KHÔNG CHẠY
  (early-rate 0/14); watcher chạy đúng lúc — nợ (q)-259 ĐÃ ĐÓNG (xem §7.1).
- **Reboot #46: REBOOT THẬT (T4 xác minh độc lập trên đĩa — xem §14).** #226 sống 7.236 s.
  Không attempt yên nào chết dở theo #46 (3 attempt chạy 18:25–18:35Z trên #227, sau #46);
  không chạy lại attempt đã hoàn tất (tiền lệ 258). Poller i3 + monitor chết theo #46,
  khởi động lại 18:19:32Z.
- **Handoff (§8):** POSTBOOT #225 + #226 PASS — FINAL (T56-260 xác nhận); POSTBOOT #227 PASS
  đề xuất, CHƯA FINAL; (m) #226 = 1 đề xuất FINAL (T5); Replay #226: T2 giữ QUAN SÁT,
  T5 phán FULL — parent chọn; STALE 23 → 24 (T56, orphan mới do #46); Marker 150 → 151
  đề xuất; CA #92 CHƯA PHÁN (T7, run ec9fe94c đang chạy lúc T7 nộp); OUTAGE KHÔNG MỚI
  (T7, tổng GIỮ 23). P1/P2/P4/T8/T9 chưa nộp lúc T4 đóng (kiểm 19:03Z).

## §1. Poll — 22 poll, 2 boot, 3 cửa yên

- Poller: instance **i3** chạy poll #1–11 trên #226 (17:41:25–17:49:01Z), chết theo reboot #46;
  monitor khởi động lại 18:19:32Z cùng instance i3 (POLL_RESUME=11) chạy poll #12–22 trên #227
  (18:19:32–18:32:21Z). Poller thoát 0 lúc 18:36:12Z sau lượt hợp lệ (xem §12 — đính chính:
  instance thực chạy là i3 từ đầu, KHÔNG phải i1; bằng chứng §12).
- Poll #1–11 (#226): load1 9,11 → 1,10; RAM min **545 MB** (i3 #226); tree YES md5 `1d0e6d8b`
  mọi poll; gate0 không đạt (DECODE đang chạy / load cao / blockers).
- Poll #12–22 (#227): load1 0,69–1,13; RAM min **701 MB** (i3 #227); RAM max quan sát **3.088 MB**.
- Cửa yên mở 3 lần trên #227 (gate0 T4-check-only + gateA đủ — RAM ≥ 1.024 MB, tree YES,
  apt=0, dpkg_lines=1519 ổn định):
  - **poll #20 18:25:34Z** — load1 1,10, load5 1,96, RAMavail 1.810 MB, blockers 0,
    lock=stale-boot (t56-round260 pid 190374 port 5390 — T4 thu hồi stale, xem §6/§12) →
    **attempt1** chạy ngay.
  - **poll #21 18:29:33Z** — load1 0,75, load5 1,73, RAMavail 1.096 MB, blockers 0,
    lock=không → **attempt2** chạy 18:29:34Z.
  - **poll #22 18:32:21Z** — load1 1,13, load5 1,42, RAMavail 2.172 MB, blockers 0,
    lock=không → **attempt3** chạy ngay.
- Quan sát cửa DECODE của poller (final_flush, `decode-windows-260.txt`, poller thoát 18:36:12Z):
  cửa 1 mở giữa poll #6 (17:45:11Z, flag=0) và #7 (17:45:57Z, flag=1), đóng giữa #10
  (17:48:16Z, flag=1) và #11 (17:49:01Z, flag=0) — ~184 s theo poll; cửa 2 mở từ poll #12
  (18:19:32Z, flag=1), đóng giữa #18 (18:24:04Z, flag=1) và #19 (18:24:49Z, flag=0) —
  ~317 s theo poll. Cửa thật theo P3 §13.1: S1 [17:45:27Z, 17:48:49Z], G1 24 s,
  D1 [17:49:13Z, 18:24:48Z] — poller chỉ quan sát được phần cửa nằm ngoài khoảng chết
  của reboot #46 (17:49:01–18:19:32Z).
- Poll log: `round260-t4/poll-t4.log` (47 dòng `^poll #`, poll #1–22 liên tục, không trùng);
  chain log: `round260-t4/chain-t4.log`; monitor log: `round260-t4/monitor-260.log`.

## §2. preview.tsx — md5 1d0e6d8b ổn định cả đợt, không cập nhật tree-md5

- `apps/web/src/preview.tsx` md5 `1d0e6d8b9da08e3ba33e91fd219f1198` — kiểm lúc mở đợt,
  mọi poll (tree YES), lúc attempt3 start (18:32:21Z), và lúc đóng (19:01Z): **không đổi**.
  `tree-md5.txt` GIỮ `1d0e6d8b` (không cập nhật — không có flip).
- Dist: P3 build 17:41:37Z bundle duy nhất `index-DJQzwyP8.js` md5 `2fbf1676`
  (byte-identical bundle P1 rebuild ở 259) — bundle được đo ở cả smoke + driver
  (bundleBefore = bundleAfter ở cả 6 JSON, P3 §13.3). Không luồng nào rebuild dist trong S1/D1
  (quét DECODE §7.2: repo-1 0 file trong S1/D1).

## §3. Yên #125 — 3 attempt, 1 lượt hợp lệ (attempt3-a4ea1cdc)

### §3.1 Attempt

- **attempt1-a4ea1cdc** (cửa W1-1 18:25:34–18:29:07Z, poll #20): start 18:25:34Z,
  load 1,10/1,96/1,72, RAMavail 1.807 MB, preview.tsx `1d0e6d8b`. exit **0**, 20/20,
  tickCost total median 47,0 (n=600), hậu-flip 46,0. **KHÔNG HỢP LỆ — class B VI PHẠM B2
  (load1 max 4,12 > 4).** W1-1 có sự kiện (P1 3 file + P3 1 file — xem §7.3);
  không tách riêng phần đóng góp của W1-1 vào B2 (tiền lệ 258).
- **attempt2-a4ea1cdc** (cửa W1-2 18:29:34–18:32:00Z, poll #21): start 18:29:34Z,
  load 0,69/1,70/1,72, RAMavail 1.059 MB. exit **2** (wedged/timeout, JSON partial n=177,
  median 56,0). **KHÔNG HỢP LỆ — class B VI PHẠM B5 (RAM min 498 MB, 1 mẫu < 500 MB).**
  W1-2 SẠCH (0 file ngoài T4) — B5 là lỗi của chính attempt (RAM sụt), không do W1.
- **attempt3-a4ea1cdc** (cửa W1-3 18:32:22–18:35:50Z, poll #22): start 18:32:21Z,
  load 1,13/1,42/1,60, RAMavail 2.172 MB, preview.tsx `1d0e6d8b`. exit **0**, 20/20,
  class B **ĐẠT 5/5**: tickCost total median 51,0 (n=588), hậu-flip 50,0 (n=439);
  sampler n=100, load1_max 3,79, RAM_min 1.532 MB, 0 mẫu < 500 / < 1.024 MB,
  load5 cuối 1,76. **LƯỢT HỢP LỆ.** (W1-3 có 1 file T8 — xem §7.3; file ghi lúc 18:32:30Z,
  sau khi attempt3 bắt đầu 9 s, không làm attempt3 vi phạm B — attempt3 vẫn ĐẠT 5/5.)
- Ngân sách attempt: 3/3 đã dùng. **Không chạy lại attempt đã hoàn tất** (tiền lệ 258);
  không attempt nào chết dở theo reboot #46 (cả 3 chạy 18:25–18:35Z trên #227, sau #46).

### §3.2 Analyzer attempt3 (chạy NGOÀI cửa sổ attempt, quyết-p-dot-179)

- labellag (c2): n=4, seqs [157, 319, 393, 423], lag 1f. lag5 (b): **0 occurrence**.
- Stall P3': 4/4 ĐẠT (stall 3, 3, 2, 7). c2coverage 4/4. F6' ĐÓNG.
- P1 DUNG (p=0,000195922); P3-A1 DUNG (p=0,0015289); P7 DUNG. perpass 20/20.
- Đề xuất: chuỗi lượt hợp lệ 0 → 1; chuỗi 0-valid 1 → 0; **P3' 77 → 78** (parent quyết).

### §3.3 XEM LẠI ĐIỀU KIỆN MỞ GATE — vì sao gate không mở ở #124, và #125 mở được 3 lần

- Ở #124 gate không mở lần nào trong cả đợt (0 attempt). Ở #125 gate mở 3 lần trong 7 phút
  (18:25:34Z, 18:29:33Z, 18:32:21Z) — cùng một bộ luật gate, cùng boot #227 sau reboot.
  Khác biệt: #124 chạy trên #226 với tải nền cao kéo dài (poll #1–11 load1 9,11 → 1,10,
  RAM min 545 MB); #125 chạy trên #227 sau khi DECODE đóng (GO 18:24:48Z) + tải nền đã hạ
  (load1 0,75–1,13, RAMavail 1.096–2.172 MB). **Gate mở được khi tải nền hạ sau GO —
  không phải luật gate sai, mà là cửa sổ yên chỉ xuất hiện sau GO.**
- Phân tích trên log poll 259 (103 poll, làm ở đợt 260 trước khi attempt chạy):
  sau GO, #51–93 (n=43): gate0 ĐẠT 43/43, tree YES 42/43, apt=0 43/43, nhưng blockers=0
  chỉ 1/43, load5<2 chỉ 4/43, load1<2 11/43. Phân rã lỗi gateA (42 poll lỗi):
  blockers 42/42, load5 39/42, load1 32/42, RAM 9/42. Near-miss: #52 (chỉ blk=1),
  #54 (chỉ blk=6). Blocker sau GO: MiniBrowser-gtk 39x, vite 33+28+27x, clicktest 14+10+9x.
- Counterfactual (tính trực tiếp trên log 259): tree-provisional → đúng 1 poll FULL-gate:
  #51 15:20:22Z (tree-md5.txt cập nhật 15:20:33Z, muộn 11 s); +load5<3 không thêm poll nào;
  +bỏ blockers thêm #52, #54.
- **Đề xuất cụ thể (để parent quyết, T4 không tự đổi luật):**
  1. **tree-provisional** — chấp nhận khi md5 khác nhưng mtime < lúc S1 bắt đầu + md5 ổn định
     ≥ 3 poll liên tiếp + không process giữ file, rồi cập nhật tree-md5.txt sau GO.
  2. **Đếm blocker theo %CPU thực** thay vì sự hiện diện process (vite/MiniBrowser idle
     không nên veto).
  3. **GIỮ load5<2** (bằng chứng: không phải ràng buộc quyết định — nới load5<3 không thêm
     poll nào).
  4. **Khe yên (quiet slot) sau GO** — P1 đợt 259 bắt đầu 5 run 38 s sau GO, đúng lúc gate
     đầu tiên có thể mở; các luồng nặng nên tránh 60 s đầu sau GO.

## §4. Sổ đề xuất + median chain

- **Median chain 260** (`round260-t4/median-chain-260.json`): verified_core n=73
  (72 → 73, +attempt3), mean 48,1528 → **48,1918**, min 39,0, max 60,0, over60 0;
  claimed 78; **gap GIỮ 5**. Xcheck LECH giữ nguyên 2 (141, 142, như 258); problems 34 = 34.
- **Distinct-seq 260** (`round260-t4/distinct-seq-ledger-260-proposed.json`): 4/4 ĐẠT;
  seq mới [157, 319, 423] (393 đã có trong sổ). **Sổ đề xuất 213/216 → 216/219 distinct,
  occ 333/352 → 337/356, valid_rounds_p3 74 → 75 (đề xuất).**
- Ledger gốc 258 đã xác minh pristine trước khi cập nhật (seen_c2 216, seen_dat 213,
  occ 333/352). Labellag (b) chuỗi GIỮ 10 (attempt3 không thêm (b)); lag5 (b) chuỗi GIỮ 0.

## §5. Lớp B + spike

- attempt1: **B2 VI PHẠM** — load1 max 4,12 > 4 (ngưỡng B2). attempt2: **B5 VI PHẠM** —
  RAM min 498 MB, 1 mẫu < 500 MB (ngưỡng B5). attempt3: **B ĐẠT 5/5** (load1_max 3,79;
  RAM_min 1.532 MB; 0 mẫu < 500 / < 1.024 MB).
- Spike tải: poller quan sát RAM max 3.088 MB trong đợt; load1 cao nhất poll #1: 9,11
  (17:41:25Z, #226, trước S1). Trong các attempt: load1 max 4,12 (attempt1, B2),
  RAM min 498 MB (attempt2, B5).
- Không có spike nào làm hỏng attempt3 (load1_max 3,79 < 4; RAM_min 1.532 MB ≥ 1.024 MB).

## §6. Boot / POSTBOOT / Replay / pin (ghi nhận luồng khác — parent/T10 phán FINAL)

- **POSTBOOT #225 = PASS — FINAL** (T56-260 xác nhận: T56-259 verify PASS 15:20:33Z
  boot+52m49s 816 B / `10612a80` + poll2 + watcher check-only byte-identical + cờ
  `POSTBOOT_PASS-ba3acf6f` 728 B / `b3719cd4`; #225 chết 15:52:22Z theo reboot #45 →
  FINAL-eligible; verdict KHÓA). **POSTBOOT #226 = PASS — FINAL** (T56-260 xác nhận:
  poll0 PASS 17:40:17Z boot+1h47m55s 816 B / `96640834` + watcher check-only byte-identical
  17:40:58Z + selfcheck 929 B / `9bb8ba68` + cờ `POSTBOOT_PASS-86e54f40` 956 B / `7d6115fa`
  ghi 18:36Z sau khi #226 chết — verify chạy lúc #226 còn sống; #226 chết 17:52:58Z theo
  reboot #46 → FINAL-eligible). **POSTBOOT #227 = PASS (ĐỀ XUẤT), CHƯA FINAL** (T56-260:
  poll0 FAIL boot+1m53s — replay live; replay xong boot+5m31s, dpkg 2 → 1.519/`499cae61`,
  KHÔNG repair; verify PASS 18:27:05Z boot+34m07s 816 B / `90d3b899`, byte-identical
  poll2 + watcher check-only 18:24:57Z; cờ `POSTBOOT_PASS-a4ea1cdc` 919 B / `27f0cf57`;
  #227 còn sống lúc T56 nộp cờ).
- **(m) #226 = 1 đề xuất FINAL** (T5-260: triple eids 14264/65/66, legs 45,832/45,941/45,979 ms;
  n 116/136 → 117/137). **(m) #226 RAW = 1** (T2-260). **(m) #227 RAW = 1** (T5-260:
  legs 46,891/46,975/47,049 ms — cho T2-261).
- **Replay #225 = FULL FINAL** (T2-260, parent đã phán). **Replay #226: BẤT ĐỒNG T2/T5 —
  parent chọn ở §14.2-260:** T2 giữ QUAN SÁT (lists 37 ≠ 71); T5 phán FULL đề xuất FINAL
  (chuỗi 2 → 3). T4 không phán thay.
- **Pin #226 = KHÔNG GHIM đề xuất FINAL** (T5-260). **ENOSPC #225 = UNDETERMINED đề xuất FINAL**
  (T2-260, chuỗi 127 → 128).
- **RAM-min 259 đầy đủ 282.444/262.216** (T5-260 — THAY số frozen 639.212/745.508).
  B2 #69 = 456 (T5). Live #77 KHÔNG ĐẠT (8.227, T5). E-247 GIỮ 11 (T5 — run CEIL dài nhất 9
  < ngưỡng ≥10, sát ngưỡng nhất từ trước tới nay).
- **STALE 23 → 24** (T56-260, log-method): orphan mới duy nhất t56-round260 17:49:18Z
  port 5390 — ACQ chromium 84l10 của harness T56-260 trên #226, KHÔNG BAO GIỜ được RELEASED
  (driver pid 190374 bị reboot #46 giết lúc đang chờ trong `phase_gate_release`).
  **Thu hồi stale của T4:** 18:25:35Z T4 tự thu hồi hold chết khi acquire sau reboot
  (owner pid 190374 chết + không vite trên cổng 5390 + curl 000 + boot đổi, tuổi 2.177 s —
  đúng luật stale-recovery); T56-260 xác nhận harness #227 acquire lại port 5390 lúc
  18:37:20Z với wait_s=1, không bị chặn. Thu hồi không sinh REL nên orphan vẫn nằm trong
  số đếm log-method (tiền lệ t8-round257 ở 258/259).
- **CA #91 KHÔNG TÍNH** (parent, cf 15 s); **F-218 43 → 44** (T2-260, case #44 = 83213d9b;
  T7-260 adopted).

## §7. DECODE + W1 + (A)

### §7.1 (A) — P3-260 ĐẠT, 0 mẫu mọi pass (parent quyết)

- RMS=0 (A) sau tiếng đầu (pha 1): long 0, a 0, b 0, c 0, d 0, smoke 0; 0 chuỗi ≥3.
  Lần thứ hai liên tiếp (A) về 0 (259: 0 mẫu; 260: 0 mẫu). **Đề xuất chuỗi (A) 1 → 2.**
- Cơ chế (P3 §13.1): khoang đói lớn nhất driver 1.187,5 ms (long); pass d playhead ĐÓNG BĂNG
  ở ph 290,5333 trong khoang đói 623,4 ms — đúng chữ ký hình học của các sự kiện (A)
  256/257/258 — NHƯNG các mẫu trong khoang đều sounding (rms 0,3145–0,3193), KHÔNG có mẫu
  nào rms=0. Điểm phân biệt đứng vững đợt thứ 2: đóng băng ở vùng hold là điều kiện CẦN
  nhưng KHÔNG ĐỦ — cần thêm recorder đọc được rms=0 khi tỉnh dậy.
- Sampler v2 **KHÔNG CHẠY** (early-rate long+a 0/14 = 0,0% ≤ 15% → QUYẾT KHÔNG CHẠY,
  luật (f)-221); watcher khởi động 17:42:17Z (TRƯỚC driver) — chết theo reboot #227;
  khởi động LẠI 17:54:50Z (TRƯỚC driver attempt 2, 8 s trước driver khởi động lại 17:54:58Z)
  và quyết lúc 18:08:21Z. **Nợ (q)-259 ĐÃ ĐÓNG.**
- Marker S1 +9m36s sau mở đợt, TRƯỚC mốc 10 phút (17:45:51Z) 24 s — SỚM 24 s (259: SỚM 6 s;
  258: SAU mốc 39 s). Nguyên nhân (P3): AB-NOFIX xong 17:45:23Z, smoke khởi động ngay
  17:45:27Z không chờ qua mốc 10 phút; slot (A) là slot "tránh tải nặng", không phải luật
  cấm đo trước 10 phút. Ghi nhận, không ảnh hưởng verdict (smoke + driver exit=0).
- Bundle: driver đo HOÀN TOÀN trên frame-2 `index-DJQzwyP8.js` (md5 `2fbf1676`) —
  bundle cuối P1 rebuild ở 259; cả 6 JSON bundleBefore = bundleAfter; smoke trên boot 226,
  driver trên boot 227 (reboot giữa S1 và D1). Không còn caveat như 258/259.

### §7.2 DECODE-260 — T4 xác minh độc lập 2 lần, KHỚP P3

- Cửa thật theo P3-260 §13.1 (marker thật trên đĩa): **S1 [17:45:27Z, 17:48:49Z]**
  (smoke att1 exit=0 — KHÔNG có cửa ABORTED); **G1 [17:48:49Z, 17:49:13Z]** 24 s;
  **D1 [17:49:13Z, 18:24:48Z]** (driver attempt 2, 5/5 OK att1; attempt 1 bị giết bởi
  reboot #46 sau khi long-226 JSON ghi xong — không phải abortedW1); **GO 18:24:48Z**.
  D1 bao gồm reboot #46 (~17:52:58Z–17:54:58Z).
- **Quét T4 lần 1** (`scan-windows-260.py`, 18:46:37Z, gate CLEAR, 393.364 mtime / 393.367 birth
  file) và **lần 2** (`scan-windows-260-outer.py`, 18:59:17Z, gate CLEAR, 393.963 mtime /
  393.602 birth file): **kết quả mọi cửa giống hệt nhau** (chỉ khác tổng số file —
  file mới sinh giữa 2 lần quét). WINS đã cập nhật theo P3-260 §13.1 trước mỗi lần quét.
- **S1: 15 file — P3 3 (phép đo của chính mình) + ngoài P3 12: P1 6 + T5 5 + T8 1.**
  KHỚP P3 từng file (P1: wait-decode260b.log birth, DIAG260-NOTES.md birth, 3 .pyc
  birth+mtime, build260-verify.log mtime; T5: DRAFT birth, wait-gate.log birth,
  xcheck.sh/.txt birth+mtime, wait-gate.sh birth+mtime; T8: test-fail-loud log birth+mtime).
- **G1: 16 file theo P3 (P3 4 + T56 10 + T4 1 + T5 1) / 13 file theo T4 (P3 1 + T56 10 +
  T4 1 + T5 1)** — chênh 3 file P3 ở biên b 17:49:13Z (probe long log, driver-260.log,
  driver-260-start.log birth 17:49:13Z — P3 đếm khoảng ĐÓNG [a,b], T4 đếm khoảng MỞ [a,b));
  **nhóm KHỚP hoàn toàn**. File T4 trong G1: `postboot-t4-260-gate0wait-i3-11.log`
  (birth+mtime 17:49:01Z — check-only của poll #11 chạy lúc DECODE flag=0 trong khe flap
  S1→D1, xem §12). **G1 0 F theo tiền lệ (254/255/258/259)** — và các nhóm trong G1
  (T56, T4, T5) đều đã được tính qua S1/D1 nên tổng F không đổi dù tính hay không tính G1.
- **D1: 52 file — P3 16 + ngoài P3 36: T8 26 + T5 4 + T10 2 + T9 1 + T4 1 + T56 1 + P1 1.**
  KHỚP P3 từng file (T8: 26 file 17:56:31–17:56:51Z — 3 `.bak-boot226` + 23 script/py/mjs
  dựng lại kit sau reboot; T5: wait-gate2.sh/.log + wait-gate3.sh/.log; T10: poll.sh +
  poll.log; T9: autotrigger-nohup.out; T4: monitor-260.log; T56: harness log; P1:
  DIAG260-NOTES.md mtime — đã có trong S1).
- **D1 thêm 4 nhóm mới so với S1: T4, T9, T10, T56** (T5 + P1 + T8 đã có file trong S1).
- **Đề xuất DECODE 260 (parent phán): 113 → 120 (7 F: 1 F mỗi nhóm có file trong S1 —
  P1, T5, T8; + 1 F mỗi nhóm MỚI trong D1 — T4, T9, T10, T56; G1 0 F theo tiền lệ).**
  P3 KHÔNG gán số F — parent/T10 phán. (259: 107 → 113, 6 F; 260 nhiều hơn 1 F:
  T8/T10/T56/T4 thay cho P2/T7/P4 — P2, T7, T01, P4 không có file trong S1/D1 đợt này
  theo quét.)
- **repo-1: 0 file đổi trong S1/D1 THEO QUÉT** (cả 3 lần quét: P3 18:51:40Z 376.400 file +
  T4 ×2) — P3 build dist 17:41:37Z TRƯỚC S1; không luồng nào rebuild dist trong S1/D1.
- Caveat quét muộn (P3 §13.2, T4 đồng ý): quét P3 chạy 18:51:40Z, ~27 phút sau GO —
  như bài học 258/259, file nào bị ghi rồi xóa/ghi đè trước khi quét chạy sẽ bị bỏ sót
  (tiền lệ 259: file P4 tự xóa trước quét). Quét P3 stderr RỖNG (không có lỗi file biến mất
  giữa `find` và `stat` như 259). Quét T4 lần 1 chạy 18:46:37Z (sớm hơn P3 5 phút) và
  lần 2 chạy 18:59:17Z — cả hai cho cùng kết quả cửa, củng cố độ tin cậy.

### §7.3 W1 — 3 cửa, 2 CÓ SỰ KIỆN (F-260-T4-1/-2 mới)

- Cửa (DAT → GO, theo chain-t4.log): **W1-1 [18:25:34Z, 18:29:07Z]** (attempt1, rc=0);
  **W1-2 [18:29:34Z, 18:32:00Z]** (attempt2, rc=2); **W1-3 [18:32:22Z, 18:35:50Z]**
  (attempt3, rc=0). Quét W1 (`scan-windows-260-w1.py`, 18:40:04Z, gate CLEAR,
  393.221 mtime / 393.236 birth file).
- **W1-1: CÓ SỰ KIỆN — P1 3 file + P3 1 file.**
  - P1: `wait-decode260b.log` (mtime 18:25:34.486Z — cùng giây với lúc marker W1-ACTIVE
    được tạo 18:25:34Z; thứ tự trong giây không phân giải được ở độ chính xác 1 s —
    đếm theo luật [a,b) đứng, parent quyết), `wait-w1-260.sh` (birth+mtime 18:26:10Z),
    `wait-w1-260.log` (birth 18:26:17Z, mtime 18:36:37Z).
  - P3: `decode-scan260.py` (birth+mtime 18:26:50Z — P3 viết script quét DECODE của mình
    TRONG cửa W1-1 của T4).
  - Hậu quả: attempt1 đã KHÔNG HỢP LỆ (B2 — không tách riêng phần đóng góp của W1-1).
  - **F-260-T4-1 (mới, W1-1, P1+P3)** — parent phán mức độ.
- **W1-2: SẠCH — 0 file ngoài T4** (10 file birth đều là file đo của chính T4).
  attempt2 KHÔNG HỢP LỆ do B5 của chính nó (RAM min 498 MB), không do W1.
- **W1-3: CÓ SỰ KIỆN — T8 1 file:** `round260-t8/smoke/fixtures-check-260t8-boota4ea1cdc.txt`
  (birth+mtime 18:32:30Z — T8 kiểm fixtures TRONG cửa W1-3, 9 s sau khi attempt3 bắt đầu).
  Hậu quả: 0 (attempt3 exit 0, B ĐẠT 5/5 — file ghi không làm attempt3 vi phạm).
  **F-260-T4-2 (mới, W1-3, T8)** — parent phán mức độ.
- **Chuỗi 0-vi-phạm GIỮ 0 (đề xuất)** — đợt 260 có vi phạm W1 (2 cửa), như 258
  (F-258-T4-1/-2, 2 cửa có sự kiện). F-257-T4-1 KHÔNG tái diễn ở dạng đó;
  dạng P1-waiter-ghi-log trong W1 đã xuất hiện ở 258 (F-258-T4-1/-2) và tái diễn ở đây.
- mtime repo-1 = 0 (trừ dist=0) ở cả 3 cửa W1 — không luồng nào ghi vào repo-1 trong W1.

## §8. Handoff các luồng (ghi nhận — parent quyết FINAL ở §14.2-260)

- **T01-260** (53.053 B, .done 17:42Z): GAP §187 append 17:41Z; marker 150 → 151 đề xuất
  (chỉ +#226); #45 REBOOT THẬT (parent phán).
- **T1-260** (11.733 B, .done 17:40Z): đã nộp (T4 không đọc chi tiết — parent/T10 đối chiếu).
- **T2-260** (16.389 B, .done 17:42Z): (m) #226 RAW=1; ENOSPC #225 UNDETERMINED đề xuất FINAL
  (chuỗi 127 → 128); Replay #225 FULL FINAL (parent); Replay #226 QUAN SÁT (lists 37 ≠ 71);
  CA #91 KHÔNG TÍNH (parent); F-218 43 → 44 (case #44 = 83213d9b).
- **T5-260** (65.465 B / `94c0a42b`, .done 18:39Z): Replay #226 FULL đề xuất FINAL (chuỗi 2 → 3);
  (m) #226 = 1 đề xuất FINAL (triple 14264/65/66, legs 45,832/45,941/45,979 ms;
  n 116/136 → 117/137); pin #226 KHÔNG GHIM đề xuất FINAL; RAM-min 259 đầy đủ 282.444/262.216
  (THAY số frozen 639.212/745.508); B2 #69 = 456; live #77 KHÔNG ĐẠT (8.227); E-247 GIỮ 11
  (run CEIL dài nhất 9 < ngưỡng ≥10); (m) #227 RAW = 1 (legs 46,891/46,975/47,049 ms —
  cho T2-261). Bất đồng T2/T5 về Replay #226 — parent chọn ở §14.2-260.
- **T7-260** (67.707 B, .done 18:46Z): CA #92 CHƯA PHÁN (run ec9fe94c đang chạy lúc T7 nộp);
  OUTAGE KHÔNG MỚI (gap max 1.799,930 s, tổng GIỮ 23); F-219 "≤" thắng lần 3
  (30–7 → 30–8 đề xuất); backfill claimed VẪN REVERT lần 9; F-218 43 → 44 (adopted);
  (c2) GIỮ 11.
- **P3-260** (54.950 B / `9793e653`, .done 18:59Z): (A) ĐẠT, 0 mẫu mọi pass, chuỗi 1 → 2
  đề xuất; sampler v2 KHÔNG CHẠY (0/14), watcher chạy đúng lúc (nợ 259 ĐÃ ĐÓNG); bundle
  DJQzwyP8 đo trọn vẹn; S1 sớm 24 s; DECODE đề xuất 113 → 120 (7 F); repo-1 0 file trong S1/D1.
- **T56-260** (40.554 B / `3c33bdd8`, .done 19:02Z): POSTBOOT #225 + #226 PASS — FINAL
  (T56 xác nhận); POSTBOOT #227 PASS đề xuất, CHƯA FINAL; reboot #45 + #46 (xem §14);
  watcher-260 2 kiếp (kíp 1 pid 182741 chết theo #46, kíp 2 pid 5398 đang chạy trên #227);
  STALE 23 → 24 (orphan mới t56-round260 17:49:18Z port 5390 do #46); harness #226 3/5
  (gãy do #46 — chromium 85m4 + 86n2 không chạy, JSON chromium 84l10 mất theo /tmp),
  #227 5/5 PASS (18:37:16–18:50:18Z); fail-loud 29/30 (1 FAIL là artifact Xvfb của T8-260);
  Marker 150 → 151 đề xuất; prune 129: 0 xóa; DR vẫn tắt.
- **P1 / P2 / P4 / T8 / T9 — CHƯA NỘP lúc T4 đóng** (kiểm lần cuối 19:03Z — không có file
  `PHASE9_ROUND260_P{1,2,4}_LIMITS.md` / `T{8,9}_LIMITS.md` trong `repo-1/docs/`).
  Parent/T10 đối chiếu thêm khi họ nộp. (T8-260 đang chạy harness riêng trên #227 từ 18:56Z,
  theo T56 §3 — chưa có LIMITS lúc T4 đóng.)

## §9. F-numbers

- **F-260-T4-1 (MỚI — W1-1, P1+P3)**: P1 3 file (wait-decode260b.log mtime,
  wait-w1-260.sh birth+mtime, wait-w1-260.log birth) + P3 1 file (decode-scan260.py
  birth+mtime) trong cửa W1-1 [18:25:34Z, 18:29:07Z]. Parent phán mức độ. Xem §7.3.
- **F-260-T4-2 (MỚI — W1-3, T8)**: T8 1 file (fixtures-check-260t8-boota4ea1cdc.txt
  birth+mtime 18:32:30Z) trong cửa W1-3 [18:32:22Z, 18:35:50Z]. Hậu quả 0 (attempt3 vẫn
  ĐẠT 5/5). Parent phán mức độ. Xem §7.3.
- **F-260-T56-1..16** (T56-260, xem LIMITS T56): -1 POSTBOOT #226 PASS — FINAL; -2 POSTBOOT
  #227 PASS đề xuất, CHƯA FINAL; -3 POSTBOOT #225 PASS — FINAL; -4 2 reboot #45 + #46;
  -6 harness #226 gãy do #46; -13 fail-loud 29/30 artifact Xvfb; -15 JSON chromium 84l10
  mất theo /tmp (các số còn lại xem T56-260 §9).
- **F-260-T7-1** (T7-260, xem LIMITS T7).
- **F-218 43 → 44** (T2-260, case #44 = 83213d9b; T7 adopted). **F-219 "≤" 30–8** (T7-260).
- T5-260 và P3-260 không gán số F-260-xxx (P3: "P3 KHÔNG gán số F — parent/T10 phán").
- DECODE 260 đề xuất 7 F theo nhóm (P1, T5, T8 qua S1; T4, T9, T10, T56 mới qua D1) —
  số F cụ thể do parent/T10 gán ở §14.2-260 (xem §7.2).

## §10. Trạng thái nộp cờ (T4-260)

- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-t4/` —
  poll-t4.log, chain-t4.log, monitor-260.log, median-chain-260.json,
  distinct-seq-ledger-260-proposed.json, scan-windows-260.py / -outer.py / -w1.py
  (+ các file -out/-err), gate260.sh, decode-windows-260.txt, poll-test-260.log,
  tree-md5.txt, các file attempt/analyzer `*-a4ea1cdc.*`.
- Cờ nộp: (1) LIMITS này; (2) `.done` 0 B tạo SAU khi LIMITS chốt; (3) paths-loop file
  NUL-delimited (xem §13). Kiểm gate trước MỌI lần ghi vào repo-1 (6 marker — xem §12).
- P3-260 đã nộp 18:59Z; T56-260 đã nộp 19:02Z; P1/P2/P4/T8/T9 chưa nộp lúc T4 đóng (19:03Z).

## §11. Cập nhật neo cho 261 (đề xuất — parent quyết ở §14.2-260)

- Yên #126: chuỗi lượt hợp lệ **1** (nếu parent chấp nhận attempt3); chuỗi 0-valid **0**.
  P3' **78**. Sổ đề xuất **216/219 distinct, occ 337/356, valid_rounds_p3 75**.
  Median chain: verified_core n **73**, mean **48,1918**; gap **5**.
- DECODE **120** (nếu parent chấp nhận 7 F). W1: chuỗi 0-vi-phạm **0**.
  (A): chuỗi **2** (nếu parent chấp nhận). STALE **24**. Marker **151**.
  ENOSPC chuỗi **128** (nếu parent chấp nhận #225 UNDETERMINED FINAL).
  Replay chuỗi FULL **3** (nếu parent phán #226 FULL theo T5; **GIỮ 2** nếu theo T2 QUAN SÁT).
- Gate yên: 4 đề xuất §3.3 chờ parent quyết (tree-provisional, blocker theo %CPU,
  GIỮ load5<2, khe yên sau GO). Reboot #46 đã xác minh (xem §14); #227 là boot hiện tại
  cho đợt 261 mở (nếu còn sống).

## §12. Vận hành poller + monitor

- **Đính chính instance poller:** poller thực chạy là instance **i3** từ đầu (khởi động
  17:41:25Z), KHÔNG phải i1. Bằng chứng trên đĩa: chỉ có 1 dòng start trong poll-t4.log
  lúc 17:41:25Z (+ 1 dòng resume 18:19:32Z); chỉ có file gate0wait `i3-11` / `i3-19` /
  `i3-21` — **không có file `i1-*` nào**; poll #1–22 liên tục, không trùng số.
  Lệnh chạy trực tiếp poller (i1) không để lại instance riêng — monitor spawn i3 trước
  (dòng `MONITOR: poller CHET som (last poll #0) — khoi dong lai POLL_RESUME=0 POLL_INST=i3`
  17:41:25Z). Không ảnh hưởng số liệu (poll #1–22 đầy đủ).
- **Monitor trùng lúc mở:** 2 monitor chạy song song lúc 17:41:25Z (monitor nohup PPID 1 +
  monitor duplicate) — đã kill bản thừa (pid 183521, 13878); giữ bản PPID 1.
  Monitor (bản giữ) khởi động lại poller 18:19:32Z sau reboot #46 (POLL_RESUME=11).
- **Monitor biến mất KHÔNG ghi dòng verdict-break:** poller thoát 0 lúc 18:36:12Z sau lượt
  hợp lệ; monitor sau đó biến mất khỏi `ps` mà KHÔNG ghi dòng verdict-break vào
  monitor-260.log (nguyên nhân chưa rõ — ghi nhận; không ảnh hưởng số liệu vì poller đã
  thoát 0 và decode-windows-260.txt đã ghi đủ 2 cửa quan sát).
- **Check-only trong khe G1:** poll #11 (17:49:01Z) chạy check-only (ghi
  `postboot-t4-260-gate0wait-i3-11.log`, birth+mtime 17:49:01Z) vì DECODE flag=0 lúc đó
  (marker S1 đã gỡ, marker D1 chưa tạo — khe flap 17:48:49–17:49:13Z) + PB=chua-chay.
  File này rơi vào G1 (xem §7.2) — T4 tự ghi nhận; G1 0 F theo tiền lệ, T4 đã tính qua D1.
- **Thu hồi stale:** poll #20 (18:25:34Z) phát hiện lock stale-boot (t56-round260 pid 190374
  port 5390); T4 thu hồi 18:25:35Z (owner chết + boot đổi — xem §6). T56-260 xác nhận
  harness #227 acquire lại port 5390 lúc 18:37:20Z không bị chặn.
- **Gate-check trước mọi lần ghi:** `gate260.sh` kiểm 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round260-t4/W1-ACTIVE, round260-t4/DECODE-MEASURING,
  hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING) — CLEAR trước
  mọi lần ghi LIMITS/quét (18:40:04Z W1, 18:46:37Z DECODE lần 1, 18:59:17Z DECODE lần 2,
  19:04:31Z ghi LIMITS). Không lần ghi nào diễn ra khi gate BLOCKED.

## §13. Cờ nộp

- (1) `docs/PHASE9_ROUND260_T4_LIMITS.md` — file này.
- (2) `docs/PHASE9_ROUND260_T4_LIMITS.md.done` — 0 B, tạo SAU khi LIMITS chốt.
- (3) `~/workspace/repo-1-push/paths-loop/phase9-round260-t4.txt` — NUL-delimited,
  chỉ file text (LIMITS + .done), KHÔNG binary.

## §14. Bổ sung — reboot #46 giữa đợt 260 (T4 xác minh độc lập trên đĩa)

- **Loại reboot: REBOOT THẬT.** #226 chết ~17:52:58Z; #227 btime 1796752378, boot_id
  `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`. #226 sống **7.236 s** (15:52:22Z → 17:52:58Z;
  1796752378 − 1796745142). T5-260 và T56-260 xác minh độc lập cùng kết luận;
  parent xác minh trực tiếp 18:39:39Z.
- **Xác minh trực tiếp của T4 (18:42Z):** btime mới 1796752378; `uptime -s` = 17:52:58Z;
  boot_id mới `a4ea1cdc-...`; /proc/1 Modify 17:53:14Z (+16 s sau btime);
  journal chỉ idx 0 = #227 (first entry 17:53:14Z); **/tmp wipe đã xác minh độc lập:
  0 entry cũ hơn btime (maxdepth 2); entry cũ nhất 17:53:14Z.**
  Daemon linger tối đa 27 s (marker-watch tới 17:53:25Z, theo T5).
  Exec `sleep` của agent sống qua mốc btime là artifact của runtime, không phải bằng
  chứng VM (ghi rõ — đừng dùng làm bằng chứng reboot).
- **Run nào chết dở / chạy lại:**
  - Chết dở theo #46: poller i3 (poll #1–11) + monitor T4 (khởi động lại 18:19:32Z);
    T56 watcher kiếp 1 pid 182741 + harness driver pid 190374 (theo T56 — harness #226
    gãy 3/5, JSON chromium 84l10 mất theo /tmp); P3 driver attempt 1 (theo P3 — JSON long
    boot 226 đã ghi xong, không phải abortedW1); T8 O8-driver (theo P3 §13.3 — dist biến
    mất, P3 build lại 17:41:37Z).
  - Chạy lại trên #227: poller i3 resume (POLL_RESUME=11, poll #12–22); T56 watcher kiếp 2
    pid 5398 + harness đầy đủ 5/5 PASS; P3 driver attempt 2 (5/5 OK att1) + early-rate
    watcher khởi động lại 17:54:50Z; T8 dựng lại kit (26 file 17:56:31–17:56:51Z).
  - **KHÔNG chạy lại attempt yên đã hoàn tất** (tiền lệ 258): 0 attempt yên nào chết dở
    (cả 3 attempt chạy 18:25–18:35Z trên #227, sau #46).
- **Re-baseline kit bằng comm — 0 tham chiếu boot cũ:** mọi file đo mới đều mang hậu tố
  `-a4ea1cdc` (attempt/analyzer/gate0wait); poller resume ghi boot=a4ea1cdc từ poll #12;
  tree-md5 GIỮ `1d0e6d8b` (preview.tsx không đổi qua reboot); dpkg_lines 1.519 ổn định
  trên cả 2 boot (md5 dpkg.log đổi theo boot: `5d40cf56` #226 → `499cae61` #227 —
  theo T56; T4 chỉ kiểm số dòng).
- **Hệ quả lên các phép đo:** DECODE D1 bao gồm reboot (driver restart 17:54:58Z, D1 tiếp tục
  5/5 OK); W1 chạy hoàn toàn trên #227 (sau #46); yên #125 đo hoàn toàn trên #227.
  Marker DECODE-MEASURING stale sau reboot (driver att1 bị giết không gỡ marker) — P3 gỡ
  tay 17:54:40Z (marker của chính mình, trước khi khởi động lại watcher + driver att2).
