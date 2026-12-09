# PHASE9_ROUND261_T4_LIMITS.md — T4-261: YÊN #126 / P3' / SỔ ĐỀ XUẤT / W1 / DECODE

- Mở đợt: 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Hạn cứng: 23:35:51Z. Hạn nộp sớm: ~22:35:51Z.
- Boot đợt mở #229: btime 1796762024 = 20:33:44Z, boot_id `4ec0d965-0f3a-4310-a08e-741e07b49a77`.
  **Reboot #48 (#228→#229, ~20:33:44Z) xảy ra TRƯỚC khi mở đợt 2m07s; /tmp đã wipe theo reboot.**
  **Reboot #49 giữa đợt** (xem §14): #229 chết ~21:47:43Z; boot mới #230, btime 1796766463,
  boot_id `6dba31e3-624d-478e-8c12-77e5b6860814`. Đợt 261 chạy trên #230 từ poll #89.
- Neo parent-260 (aggregate 73.876 B / md5 `f824f6d9`, ĐỢT SẠCH #41, (q) parent-260 = 55):
  yên #125 1 lượt hợp lệ (attempt3-a4ea1cdc; P3' 77 → 78); chuỗi lượt hợp lệ 1; chuỗi 0-valid 0.
  Sổ đề xuất 216/219 distinct, occ 337/356, valid_rounds_p3 75. Median chain verified_core n 73,
  mean 48,1918; gap 5. W1: 3 cửa, 2 CÓ SỰ KIỆN — F-260-T4-1 (P1+P3) + F-260-T4-2 (T8) MỚI;
  chuỗi 0-vi-phạm GIỮ 0. DECODE 113 → 121 (8 F, tính T7). (A) chuỗi 2. STALE 24. Marker 151.
  ENOSPC chuỗi 128. Replay chuỗi FULL 3.
- **KHÔNG PUSH. KHÔNG sửa aggregate-260, GAP, MEMORY.md. KHÔNG tự phán đợt sạch/pre-fill —
  parent quyết FINAL ở §14.2-261.** Mọi claim có số đo thật trên đĩa.

## §0. Verdict — đề xuất (parent quyết FINAL ở §14.2-261)

- **Yên #126: 1 LƯỢT HỢP LỆ — attempt2-6dba31e3.** 2 attempt trên #230 (poll #137/#138):
  attempt1 exit 0, 20/20 — KHÔNG HỢP LỆ (class B VI PHẠM B5, RAM min 457 MB < 500 MB);
  attempt2 exit 0, 20/20, class B ĐẠT 5/5, tickCost median 46,0 ms — **LƯỢT HỢP LỆ**.
  Đề xuất: chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0. **P3' 78 → 79 (đề xuất).**
- **Sổ đề xuất 216/219 → 217/220 distinct, occ 337/356 → 341/360, valid_rounds_p3 75 → 76
  (đề xuất).** Seq mới [451] (172, 358, 407 đã có). Analyzer attempt2: labellag (c2) n=4,
  lag 1f; lag5 (b) 0 occurrence; stall P3' 4/4 ĐẠT (4, 6, 2, 3); c2coverage 4/4;
  P1 DUNG, P3-A1 DUNG, P7 DUNG; perpass 20/20.
- **Median chain: verified_core n 73 → 74, mean 48,1918 → 48,1622, min 39,0, max 60,0,
  over60 0; claimed 79; gap GIỮ 5.** Xcheck LECH giữ nguyên 2 (141, 142); problems 34 = 34.
- **W1: 2 cửa — 1 CÓ SỰ KIỆN.** W1-1: T9 1 file → **F-261-T4-1 mới**; W1-2: SẠCH (0 file).
  Chuỗi 0-vi-phạm GIỮ 0 (đề xuất). Chi tiết §7.3.
- **DECODE-261: P3 đề xuất 121 → 126 (5 F); T4 XÁC MINH ĐỘC LẬP 2 LẦN — KHỚP P3 về nhóm
  mọi cửa** (S1: P3 31 file / T4 mtime 16 + birth 20, nhóm khớp — chênh T56 do rebuild kit
  sau #49, xem §7.2; G1: P3 4 file / T4 1 file — chênh 3 file P3 ở biên b 20:49:18Z do
  khoảng đóng/mở, nhóm khớp (toàn P3); D1: P3 17 file / T4 mtime 16 + birth 16, union 17,
  toàn P3). G1 0 F theo tiền lệ. repo-1: 0 file trong S1/D1 theo cả 3 lần quét (P3 21:32:37Z
  + T4 ×2). Chi tiết §7.2.
- **(A): P3 ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS; đề xuất chuỗi (A) 2 → 3.** Sampler v2 **CHẠY**
  lần đầu kể từ 256 (early-rate long+a 14/21 = 66,7% > 15%); đề xuất chuỗi sampler BẬT 0 → 1.
  Xem §7.1.
- **Reboot #49: REBOOT THẬT (T4 xác minh độc lập trên đĩa — xem §14; parent xác minh trực
  tiếp 22:05:02Z + T9-261 kiểm lại 22:05:51Z, KHỚP từng số).** #229 sống 4.439 s. Kernel đổi
  7.0.0-44-generic → 7.0.0-56-generic (ghi nhận, chưa rõ nguyên nhân). Không attempt yên nào
  chết dở theo #49 (0 attempt chạy trước #49); poller + monitor chết theo #49, khởi động lại
  21:48:59Z trên #230.
- **Handoff (§8):** POSTBOOT #227 PASS — FINAL (T56-261); #228 UNDETERMINED (T56-261 —
  không có lần check nào chạy trên #228); #229 PASS — FINAL (T56-261); #230 PASS đề xuất,
  CHƯA FINAL (T56-261). (m) #228 = 1 đề xuất FINAL (T2-261; n 118/138 → 119/139);
  (m) #229 RAW = 0 (T2-261 — T2-262 phán FINAL); Replay #227 = FULL đề xuất FINAL (T5-261;
  chuỗi 3 → 4); ENOSPC #226 + #227 = UNDETERMINED đề xuất FINAL (T2-261; chuỗi 128 → 130);
  pin #227 = KHÔNG GHIM đề xuất FINAL (T5-261 + T9-261 đồng thuận); pin #229 = KHÔNG GHIM
  đề xuất FINAL (T9-261 — T5-262 phán); CA #93 CHƯA PHÁN (T7-261, run 5a986a49 đang chạy);
  OUTAGE-260 KHÔNG VERDICT (T7-261, ngoài brief); STALE GIỮ 24 (T56-261); Marker 151 → 152
  đề xuất (T01-261, chỉ +#229); O8 FULL PASS chuỗi 10 → 11 đề xuất (T8-261).
  P4 chưa nộp lúc T4 đóng (kiểm lần cuối 22:39Z).

## §1. Poll — 138 poll, 2 boot, 2 cửa yên

- Poller: instance **i3** chạy poll #1–88 trên #229 (20:40:58–21:47:36Z), chết theo reboot #49;
  monitor khởi động lại 21:48:59Z cùng instance i3 (POLL_RESUME=88) chạy poll #89–138 trên #230
  (21:48:59–22:29:29Z). Poller thoát 0 lúc 22:33:27Z sau lượt hợp lệ (attempt2).
- Poll #1–88 (#229): load1 0,14–13,33 (max poll #9); load5 1,03–7,97; RAM min **542 MB**
  (poll #54, 21:21:13Z); RAM max quan sát **3.333 MB**. RAM<1024: 22/88; blockers>0: 29/88;
  lock co: 21/88 (T8 O8-driver giữ port 5390); apt>0: 20/88 (replay #229); gate0 khong-dat:
  55/88 (T5 chưa có cờ #229 + check-only FAIL lúc replay chưa xong). Tree YES md5 `1d0e6d8b`
  mọi poll.
- Poll #89–138 (#230): load1 0,49–11,14 (max poll #94); load5 1,37–5,62; RAM min **726 MB**
  (poll #134, 22:23:13Z); RAM max quan sát **3.229 MB**. RAM<1024: 10/50; blockers>0: 46/50;
  lock co: 20/50 (T56 harness giữ port 5390/5490); apt>0: 17/50 (replay #230 tới ~22:02Z,
  dpkg.log 2 → 1.569 dòng); gate0 khong-dat: 20/50 (T4-check-only FAIL tới poll #108,
  PASS từ poll #109 22:04:14Z; T5 từ poll #115 22:08:45Z, POSTBOOT_PASS-6dba31e3).
  Tree YES mọi poll.
- Cửa yên mở 2 lần trên #230 (gate0 T5 + gateA đủ — RAM ≥ 1.024 MB, tree YES, apt=0,
  dpkg_lines=1.569 ổn định):
  - **poll #137 22:25:29Z** — load1 0,94, load5 1,53, RAMavail 1.250 MB, blockers 0,
    lock=khong → **attempt1** chạy ngay.
  - **poll #138 22:29:29Z** — load1 0,89, load5 1,49, RAMavail 1.988 MB, blockers 0,
    lock=khong → **attempt2** chạy ngay.
- Quan sát cửa DECODE của poller (final_flush, `decode-windows-261.txt`, poller thoát 22:33:27Z):
  cửa mở giữa poll #6 (20:44:47Z, flag=0) và #7 (20:45:33Z, flag=1), đóng giữa #55
  (21:21:58Z, flag=1) và #56 (21:22:43Z, flag=0) — ~2.230 s theo poll. Cửa thật theo P3 §13.1:
  S1 [20:45:29Z, 20:49:08Z], G1 10 s, D1 [20:49:18Z, 21:22:32Z] — poller chỉ quan sát được
  1 cửa DECODE duy nhất (không có cửa thứ hai sau GO).
- Poll log: `round261-t4/poll-t4.log` (138 dòng `^poll #`, poll #1–138 liên tục, không trùng);
  chain log: `round261-t4/chain-t4.log`; monitor log: `round261-t4/monitor-261.log`.

## §2. preview.tsx — md5 1d0e6d8b ổn định cả đợt, không cập nhật tree-md5

- `apps/web/src/preview.tsx` md5 `1d0e6d8b9da08e3ba33e91fd219f1198` — kiểm lúc mở đợt,
  mọi poll (tree YES), lúc attempt2 start (22:29:29Z), và lúc đóng (22:39Z): **không đổi**.
  `tree-md5.txt` GIỮ `1d0e6d8b` (không cập nhật — không có flip).
- Dist: bundle cuối `index-kGV2iAMw.js` md5 `ca7c2bf1` (P3 §13.1: driver đo hoàn toàn trên
  bundle này, 6 JSON bundleBefore = bundleAfter; P1 KHÔNG rebuild dist trong S1/D1;
  dist mtime 20:41:59Z). T4 kiểm lúc 21:07Z: `apps/web/dist/` TỒN TẠI, chứa
  index-kGV2iAMw.js + CSS + worker (3 file trong dist/assets/).

## §3. Yên #126 — 2 attempt, 1 lượt hợp lệ (attempt2-6dba31e3)

### §3.1 Attempt

- **attempt1-6dba31e3** (cửa W1-1 22:25:29–22:29:04Z, poll #137): start 22:25:29Z,
  load 0,94/1,53/1,60, RAMavail 1.250 MB, preview.tsx `1d0e6d8b`. exit **0**, 20/20,
  tickCost total median 48,0 (n=599), hậu-flip 47,0. **KHÔNG HỢP LỆ — class B VI PHẠM B5
  (RAM min 457 MB, 1 mẫu < 500 MB).** W1-1 có sự kiện (T9 1 file — xem §7.3);
  không tách riêng phần đóng góp của W1-1 vào B5 (tiền lệ 258/260).
- **attempt2-6dba31e3** (cửa W1-2 22:29:30–22:33:04Z, poll #138): start 22:29:29Z,
  load 0,89/1,49/1,60, RAMavail 1.988 MB, preview.tsx `1d0e6d8b`. exit **0**, 20/20,
  class B **ĐẠT 5/5**: tickCost total median 46,0 (n=592), hậu-flip 46,0 (n=434);
  sampler n=100, RAM_min 1.046 MB, 0 mẫu < 500 / < 1.024 MB. **LƯỢT HỢP LỆ.**
  (W1-2 SẠCH — 0 file ngoài T4, xem §7.3.)
- Ngân sách attempt: 2/3 đã dùng. **Không chạy lại attempt đã hoàn tất** (tiền lệ 258);
  không attempt nào chết dở theo reboot #49 (cả 2 chạy 22:25–22:33Z trên #230, sau #49).

### §3.2 Analyzer attempt2 (chạy NGOÀI cửa sổ attempt, quyết-p-dot-179)

- labellag (c2): n=4, seqs [172, 358, 407, 451], lag 1f. lag5 (b): **0 occurrence**.
- Stall P3': 4/4 ĐẠT (stall 4, 6, 2, 3). c2coverage 4/4. F6' ĐÓNG.
- P1 DUNG (p = 0,000214624, unsigned + signed); P3-A1 DUNG (p = 0,0022077);
  P7 DUNG (tre ≥+1f: 0/432 entry — làm yếu desync, không bác tuyệt đối).
  perpass 20/20.
- Đề xuất: chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0; **P3' 78 → 79** (parent quyết).
- Analyzer attempt1 (để đối chiếu — attempt KHÔNG hợp lệ nên không cộng sổ):
  labellag (c2) n=3, seqs [229, 387, 477], lag 1f; lag5 (b) 0 occurrence;
  stall P3' 3/3 ĐẠT (3, 3, 3); c2coverage 3/3; P1 DUNG (p=0,00447091);
  perpass 20/20; tickCost median 48,0.

### §3.3 Vì sao gate chỉ mở 2 lần, và mở muộn (22:25Z — 63 phút sau GO)

- Ở #125 gate mở 3 lần trong 7 phút sau GO (tải nền hạ ngay: load1 0,75–1,13,
  RAMavail 1.096–2.172 MB). Ở #126 gate không mở lần nào trong 63 phút đầu sau GO
  (21:22:32Z → 22:25:29Z) — cùng một bộ luật gate. Khác biệt: #126 chạy qua 2 boot với
  tải nền cao kéo dài: (a) trên #229, apt replay + P1 vite build + T8 O8-driver (lock
  port 5390, 5 blocker MiniBrowser/vite) giữ load5 4,74–7,97 sau GO; (b) reboot #49 giết
  poller lúc 21:47:43Z, sau đó các luồng khởi động lại (T56 rebuild kit 21:50:01–21:50:23Z,
  T8/T9 relaunch, P2 volkey + Chromium ~22:10Z, T56 harness giữ lock port 5390/5490 tới
  22:24:44Z) giữ load1/load5 cao + RAMavail < 1.024 MB nhiều poll + blocker vite preview
  --port 5193 dai dẳng. Gate chỉ mở khi T56 nhả lock (poll #136 lock=co → #137 lock=khong)
  + RAMavail vượt 1.024 MB (poll #137: 1.250 MB) + blockers về 0 cùng lúc.
- Phân rã lỗi gateA sau GO (poll #56–138, decode-flag=0, trừ 2 poll mở cửa #137/#138;
  n=81, tính trực tiếp trên poll-t4.log): load1 50/81, load5 63/81, RAM 18/81,
  blockers 74/81, lock 41/81, apt 17/81, gate0 20/81, tree 0/81. Blocker là ràng buộc
  quyết định (74/81), rồi load5 (63/81), load1 (50/81), lock (41/81).
  Near-miss: #57 (21:23:29Z, chỉ load5), #113 (22:07:15Z, chỉ blk=1).
- **Đề xuất cụ thể (để parent quyết, T4 không tự đổi luật — kế thừa §3.3-260, chưa quyết):**
  1. tree-provisional; 2. đếm blocker theo %CPU thực; 3. GIỮ load5<2; 4. khe yên sau GO.
  Bổ sung đợt này: (5) sau reboot giữa đợt, các luồng nặng khởi động lại dồn dập — cần
  "khe yên sau reboot" tương tự khe yên sau GO (đợt này tải cao kéo dài ~38 phút sau #49
  mới có cửa yên đầu tiên, không chỉ 60 s; parent quyết có cần luật mới).

## §4. Sổ đề xuất + median chain

- **Median chain 261** (`round261-t4/median-chain-261.json`): verified_core n=74
  (73 → 74, +attempt2), mean 48,1918 → **48,1622**, min 39,0, max 60,0, over60 0;
  claimed 79; **gap GIỮ 5**. Xcheck LECH giữ nguyên 2 (141, 142, như 258/259/260);
  problems 34 = 34. (Lưu ý: lần chạy builder đầu bỏ sót đợt 261 do `range(128, 261)`
  — đã sửa thành `range(128, 262)` và chạy lại; kết quả trên là của lần chạy lại.
  Xem §12.)
- **Distinct-seq 261** (`round261-t4/distinct-seq-ledger-261-proposed.json`): 4/4 ĐẠT;
  seq mới [451] (172, 358, 407 đã có trong sổ). **Sổ đề xuất 216/219 → 217/220 distinct,
  occ 337/356 → 341/360, valid_rounds_p3 75 → 76 (đề xuất).**
- Ledger gốc 260-proposed đã xác minh pristine trước khi cập nhật (seen_c2 219, seen_dat 216,
  occ 337/356 — KHỚP parent-260 (l)). Labellag (b) chuỗi GIỮ 10 (attempt2 không thêm (b));
  lag5 (b) chuỗi GIỮ 0.

## §5. Lớp B + spike

- attempt1: **B5 VI PHẠM** — RAM min 457 MB, 1 mẫu < 500 MB (ngưỡng B5);
  44/102 mẫu RAM < 1.024 MB (cảnh báo); load1_max 3,01; RAM_max 1.593 MB. B1/B2/B3/B4 ĐẠT.
  attempt2: **B ĐẠT 5/5** (RAM_min 1.046 MB; RAM_max 2.148 MB; load1_max 2,94;
  0 mẫu < 500 / < 1.024 MB; sampler n=100).
- Spike tải: poller quan sát RAM max 3.333 MB (#229) / 3.229 MB (#230) trong đợt;
  load1 cao nhất poll #9: 13,33 (20:44:47Z, #229, trước S1); load1 cao nhất sau GO:
  11,27 (poll #66, 21:30:30Z, #229, T8 O8-driver).
- Không có spike nào làm hỏng attempt2 (load1_max < 4; RAM_min 1.046 MB ≥ 1.024 MB).

## §6. POSTBOOT / (m) / ENOSPC / Replay / pin / RAM-min / STALE / Marker / CA / F-218 / (c2)

- **POSTBOOT** (T56-261, `PHASE9_ROUND261_T56_LIMITS.md` 25.349 B / `d31d31cf`, .done 22:36:03Z):
  #227 **PASS — FINAL** (T56-261 xác nhận); #228 **UNDETERMINED** — không có lần check nào
  chạy trên #228; #229 **PASS — FINAL** (T56-261 xác nhận; cờ `POSTBOOT_PASS-4ec0d965`
  981 B / md5 `340a7061fc4ab3a99b5bb6c261e8a92a`, ghi 21:29Z; watcher check-only 21:22:39Z
  byte-identical md5 `d4ed5286`); #230 **PASS** — chưa FINAL (#230 còn sống lúc T56 viết;
  cờ `POSTBOOT_PASS-6dba31e3` 1.129 B / md5 `d6f5c57fbfb632779ef71a13ed73ff9a`, ghi 22:07:44Z;
  watcher check-only 22:03:14Z byte-identical md5 `fb3aaeb9`). T4 thấy cờ #229 từ poll #66
  (21:22:39Z) và cờ #230 từ poll #115 (22:08:45Z) — khớp T56.
- **(m)**: #228 = **1 đề xuất FINAL** (T2-261; n 118/138 → 119/139); #229 **RAW = 0**
  (T2-261 — T2-262 phán FINAL khi #229 chết); (m) #230 RAW → T2-262.
  T7-261 kiểm lại (m) #228 = 1 — KHỚP T2-261.
- **ENOSPC**: #226 + #227 = **UNDETERMINED đề xuất FINAL** (T2-261; chuỗi 128 → 130 nếu parent
  chấp nhận); #229 → T2-261 (relaunch-261-229 = 4 @20:40:46Z; mid/close-261-229 MẤT theo #49);
  #230 → T2-262 (relaunch-261-230 = 0 @21:49:24Z; mid-261-230 = 14 @22:05:05Z).
- **Replay**: #227 **FULL đề xuất FINAL** (T5-261; chuỗi 3 → 4); #226 FULL FINAL (parent-260);
  Replay #227 đồng thuận T5-261 + T9-261 + T8-261 (T8 §13: "FULL — ĐỀ XUẤT FINAL (T5-261)").
- **Pin**: #227 = **KHÔNG GHIM đề xuất FINAL** (T5-261 + T9-261: 0 mẫu CEIL/112 mẫu, mẫu cuối
  93,93% CEIL, gap 391.336 kB = 6,07% — KHỚP TỪNG SỐ); #229 = **KHÔNG GHIM đề xuất FINAL**
  (T9-261: 68 mẫu/sampler, 0 mẫu CEIL, mẫu cuối 66,59% CEIL, gap 2.152.984 kB = 33,41% —
  T5-262 phán); #228 = KHÔNG CÓ SỐ LIỆU (mù toàn đời #228). E-247 GIỮ 11.
- **RAM-min**: 260 đầy đủ 284.632 kB main / 318.144 kB live — FROZEN ĐÚNG (T9-261; T5-261 §4
  đối chiếu KHỚP TỪNG SỐ). 261 frozen 22:35:18Z (114 main / 114 live) = 192.348 kB main /
  430.532 kB live (T9-261) — KHÔNG kỷ lục (live cao hơn kỷ lục dùng 156.960 kB đợt 254
  là 273.572 kB; main cao hơn main thấp nhất 163.772 kB là 28.576 kB).
  B2 #70 đầy đủ 463 (T5-261); live #78 đầy đủ KHÔNG ĐẠT (130 mẫu, max 3.181.964 = 50,58%
  GUARD; tổng live 8.357 — T5-261).
- **STALE: GIỮ 24** (T56-261 §5: 25 đo được lúc 21:29:48Z là hold đang chạy của T8-261,
  REL đã về lúc re-check 22:35:14Z). **Marker: 151 → 152 đề xuất** (T01-261 §5: chỉ +#229;
  #229 survey 12/12 trong đợt 261; #228 KHÔNG cộng — chỉ 9/12 live; #227 KHÔNG cộng).
- **CA**: #93 **CHƯA PHÁN** (T7-261; run 5a986a49 đang chạy lúc T7 nộp); #92 KHÔNG TÍNH
  (parent đã quyết ở (a)-260). **F-218 44 → 45** (case #45 = ec9fe94c — T7-261);
  **(c2) GIỮ 11** (T7-261). **OUTAGE-260 KHÔNG VERDICT** (T7-261: ngoài brief —
  T7-262/parent quyết).

## §7. DECODE / W1 / (A) / sampler

### §7.1 (A) + sampler (theo P3-261, 50.324 B / md5 `778d2eee`, .done 21:43:55Z)

- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass, 0 chuỗi ≥3; đề xuất chuỗi (A) 2 → 3** (lần thứ 3
  liên tiếp về 0). Khoang đói lớn nhất driver 2.595,1 ms (long, TRƯỚC tiếng đầu — không tính
  theo lệ (A)); vùng hold ph 290,533 mọi pass sounding.
- Sampler v2 **CHẠY — lần đầu kể từ 256** (early-rate long+a 14/21 = 66,7% > 15%, luật
  (f)-221; watcher 20:45:04Z, quyết 21:05:00Z, cờ SAMPLER261-ON 21:05:01Z; chạy b/c/d,
  conc261-b/c/d.log 48 mẫu/file); đề xuất chuỗi sampler BẬT 0 → 1. Marker S1 SỚM 22 s
  so với mốc 10 phút (20:45:51Z).

### §7.2 DECODE-261 — T4 xác minh độc lập 2 lần, KHỚP P3 về nhóm mọi cửa

- Cửa thật theo P3-261 §13.1: S1 [20:45:29Z, 20:49:08Z] (smoke att1 exit=0, không ABORTED),
  G1 [20:49:08Z, 20:49:18Z] 10 s, D1 [20:49:18Z, 21:22:32Z] (driver 5/5 OK att1; D1 KHÔNG
  bao gồm reboot nào — #49 xảy ra 21:47:43Z, sau GO 25 phút), GO 21:22:32Z.
- Quét T4 lần 1 (`scan-windows-261.py`, 21:50:15–21:54:00Z, 395.864 mtime / 395.904 birth)
  và lần 2 (`scan-windows-261-outer.py`, 21:54:37–21:55:18Z, 395.559 mtime / 395.564 birth):
  kết quả mọi cửa giống hệt nhau (chỉ khác tổng số file). Cả hai đã lưu:
  `round261-t4/scan-windows-261-out.txt` và `round261-t4/scan-windows-261-outer-out.txt`
  (mỗi 8.327 B); stderr rỗng cả hai.
- S1: P3 31 file (P3 3 + T56 13 + P1 8 + T5 4 + T7 1 + P2 2); T4 mtime 16 + birth 20, nhóm
  khớp. Chênh T56 (P3 13 / T4 5 mtime + 4 birth): 8 file T56 bị rebuild sau reboot #49
  (birth+mtime mới 21:50:01–21:50:23Z: o8-driver-261t56.sh, test-bootcheck-waiter,
  test-fail-loud, test-o8gate-glob, test-waiter-glob, run-webkit-261t56-5pha.sh,
  run-chromium-261t56.sh, run-webkit-261t56.sh) nên quét T4 (sau #49) không thấy trong S1;
  quét P3 (21:32:37Z, trước #49) thấy đủ. Nhóm không đổi; tổng F không đổi.
- G1: P3 4 file (toàn P3) / T4 1 file (smoke log mtime biên) — chênh 3 file P3 ở biên b
  20:49:18Z do khoảng đóng [a,b] của P3 vs mở [a,b) của T4 (cùng mẫu 260); nhóm khớp
  (toàn P3). G1 0 F theo tiền lệ.
- D1: P3 17 file / T4 mtime 16 + birth 16, union 17 — toàn P3, 0 nhóm mới (lần đầu D1
  không có file ngoài P3).
- repo-1: 0 file trong S1/D1 theo cả 3 lần quét (P3 21:32:37Z 377.839 file + T4 ×2).
- **Đề xuất DECODE 121 → 126 (5 F: T7, T5, P1, T56, P2 qua S1; 0 nhóm mới qua D1;
  G1 0 F).** P3 KHÔNG gán số F — parent/T10 phán.
- Lưu ý: P2 tự báo F-261-P2-1 (2 file trong S1: wait261-p2.log + wait261-p2.sh) — đã được
  P3 đếm trong 31 file S1 và T4 đếm trong nhóm P2; không cộng thêm F.

### §7.3 W1 — 2 cửa, 1 CÓ SỰ KIỆN (F-261-T4-1 mới)

- Quét `round261-t4/scan-windows-261-w1.py` 22:37:35–22:38:25Z (396.246 mtime / 396.248
  birth file; kết quả lưu `round261-t4/scan-windows-261-w1-out.txt`, 3.039 B; stderr rỗng).
- **W1-1 [22:25:29Z, 22:29:04Z] (attempt1): CÓ SỰ KIỆN — T9 1 file:**
  `round261-t9/b2-spikes.log` (birth 20:40:46Z, mtime 22:27:00.701Z, 239.396 B — daemon
  b2watch của T9 append trong cửa). Các file còn lại trong cửa đều là file đo của chính
  T4 (11 birth). repo-1 mtime = 0. → **F-261-T4-1 (MỚI — W1-1, T9)** — parent phán mức độ
  (xem §9). Không tách riêng đóng góp của W1-1 vào B5 của attempt1 (tiền lệ 258/260).
- **W1-2 [22:29:30Z, 22:33:04Z] (attempt2): SẠCH — 0 file ngoài T4** (10 birth đều là
  file T4).
- Chuỗi 0-vi-phạm GIỮ 0 (đề xuất). Đối chiếu chéo: T8 O8 chạy trên #230 22:12:03–22:14:54Z
  (webkit 21/21 ×2 + chromium 21/21, bundle kGV2iAMw ca7c2bf1) — KẾT THÚC TRƯỚC W1-1
  (22:25:29Z), không giao; T56 harness giữ lock vite port 5390/5490 tới poll #136
  (22:24:44Z) rồi nhả trước W1-1 (lock=khong ở poll #137) — quét W1 xác nhận 0 file
  T56/T8 trong cả hai cửa. T5-261 tự báo 0 vi phạm DECODE/W1.
- T9 b2watch daemon ghi `b2-spikes.log` liên tục khi có spike — đây là nguồn gây sự kiện
  W1 (tương tự T8 fixtures-check ở 260 W1-3).

## §8. Đối chiếu chéo các luồng (trạng thái lúc T4 đóng, kiểm lần cuối 22:39Z)

- T01-261: 54.323 B / `305c394b`, .done 20:45:12Z — Marker 151 → 152 đề xuất (chỉ +#229);
  STALE theo parent-260: 24 (T56-261 chưa nộp lúc T01 viết).
- T1-261: 15.741 B / `73d50ce3`, .done 20:42:00Z.
- T2-261: 19.891 B / `bcd1acd1`, .done 20:44:21Z — (m) #228 = 1 đề xuất FINAL (n 118/138 →
  119/139); (m) #229 RAW = 0 (T2-262 phán FINAL); ENOSPC #226 + #227 = UNDETERMINED đề
  xuất FINAL.
- T5-261: 58.057 B / `d4a5d16f`, .done 21:26:28Z — Replay #227 FULL đề xuất FINAL (chuỗi
  3 → 4); (m) #227 = 1 FINAL (parent đã phán); pin #227 KHÔNG GHIM đề xuất FINAL
  (0 mẫu CEIL/112 mẫu, mẫu cuối 93,93% CEIL, gap 391.336 kB = 6,07%); pin #228 KHÔNG CÓ
  SỐ LIỆU; E-247 GIỮ 11; RAM-min 260 đầy đủ 284.632/318.144 FROZEN; B2 #70 đầy đủ 463;
  live #78 đầy đủ KHÔNG ĐẠT (130 mẫu, max 3.181.964 = 50,58% GUARD; tổng live 8.357);
  T5 tự báo 0 vi phạm DECODE/W1.
- T7-261: 32.118 B / `aaaf6e2c`, .done 21:24:02Z — CA #93 CHƯA PHÁN (run 5a986a49 đang
  chạy); CA #92 KHÔNG TÍNH (parent đã quyết); F-218 44 → 45 (case #45 = ec9fe94c);
  (c2) GIỮ 11; (m) #228 = 1 — T2-261 đề xuất FINAL, T7 kiểm lại KHỚP; DECODE tự kiểm 0 F;
  OUTAGE-260 KHÔNG VERDICT (ngoài brief — T7-262/parent quyết).
- T8-261: 40.006 B / `1915e53a`, .done 22:18:31Z — **O8 FULL PASS trên bundle cuối
  kGV2iAMw ca7c2bf1** (webkit att1 21/21 22:12:03–22:12:59Z, webkit att2 21/21
  22:13:01–22:13:59Z, chromium 21/21 22:13:59–22:14:54Z; exit 0/0/0; chuỗi O8 FULL PASS
  10 → 11 đề xuất); O8 gate PASS ngay poll 1 (22:12:03Z) bằng POSTBOOT_PASS-6dba31e3;
  gst_so=269, gst_deb=269, inspect=1624, dpkg=1569; harness 4/5 trên #229 + reboot #49;
  fail-loud T2 process-scoped (F-260-T8-2); Replay #227 FULL đề xuất FINAL (T5-261).
- T56-261: 25.349 B / `d31d31cf`, .done 22:36:03Z — xem §6 (POSTBOOT #227/#229 PASS FINAL,
  #228 UNDETERMINED, #230 PASS chưa FINAL; STALE GIỮ 24; reboot #49 REBOOT THẬT).
- T9-261: 32.841 B / `4c1c33a4`, .done 22:37:42Z — reboot #49 REBOOT THẬT (phát hiện 21:48:47Z;
  kiểm lại 22:05:51Z — KHỚP parent từng số); 5 daemon lan 1 CHẾT theo #49 (linger 4–29 s),
  relaunch trên #230 lúc 21:49:23Z (sampler 2308, b2watch 2309, live 2310, marker-watch
  2311, driver-230 2312); khe mù #49: sampler 87 s, live 97 s, marker-watch 91 s;
  pin #227 KHÔNG GHIM đề xuất FINAL; pin #229 KHÔNG GHIM đề xuất FINAL; pin #228 KHÔNG
  CÓ SỐ LIỆU; E-247 GIỮ 11; ENOSPC #229 → T2-261, #230 → T2-262; RAM-min 261 frozen
  192.348/430.532 kB (114/114); balloon #230 đỉnh 5.408.752 (83,94% CEIL) @22:09:25Z.
- P1-261: 14.483 B / `25b14dbf`, .done 22:04:24Z — H1 VẪN MỞ; FPS chỉ 1/5 run sạch
  (B rep3, stab/off 0,85×); A rep3 attempt 1 chết giữa probe MAIN theo #49, đã chạy lại
  xong exit 0.
- P2-261: 38.483 B / `4bbf8924`, .done 22:24:05Z — tone 0/56 ĐẠT (max 0,051790 dB; chuỗi
  15 → 16 đề xuất; biên chỉ còn 0,0032 dB); VID 0/28 ĐẠT; cửa sổ đầu vid 4/4 SẠCH nhưng
  0/4 pass yên → chuỗi GIỮ 1 đề xuất; volkey 8/8 v2 (max 0,163 dB, lần thứ 8 liên tiếp);
  W1' 4/4 ĐẠT nhưng chuỗi ≤0,0315 dB GÃY ở run4 (0,0317 — vượt đúng 0,0002 dB) → 4 → 0
  đề xuất; đồng hồ ĐẠT chuẩn (ii) (q6+q7 4/4; chuỗi 1 → 2 đề xuất; ngã rẽ q3 — parent
  phán); postfix SẠCH lần thứ 7; F-261-P2-1 tự báo (2 file trong S1 — đã đếm, xem §7.2);
  (A) ĐẠT chuỗi 2 → 3 đề xuất; 0 run đo của P2 chết dở theo #49.
- P3-261: 50.324 B / `778d2eee`, .done 21:43:55Z — xem §7.1/§7.2.
- **P4-261: CHƯA NỘP** lúc T4 đóng (kiểm lần cuối 22:39Z; T10-261/parent đối chiếu sau).

## §9. F mới

- **F-261-T4-1 (MỚI — W1-1, T9):** trong cửa W1-1 [22:25:29Z, 22:29:04Z], T9 1 file:
  `round261-t9/b2-spikes.log` (mtime 22:27:00.701Z trong cửa, 239.396 B — daemon b2watch
  của T9 append trong cửa). Parent phán mức độ (nhẹ/nặng). Tiền lệ: F-260-T4-2 (T8 1 file
  trong W1-3) — T8 tự báo VI PHẠM W1 ở 260; F-260-T4-1 (P1 3 + P3 1) — W1.
  Không tách riêng đóng góp vào B5 của attempt1 (tiền lệ 258/260).
- Không có F mới nào khác. Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).

## §10. Gate trước mỗi lần ghi (8 lần CLEAR — 0 lần BLOCKED)

- #1 21:50:08Z (trước khi sửa WINS trong scan-windows-261.py) — CLEAR.
- #2 21:54:34Z (trước khi copy /tmp/scan261-1.txt vào kit) — CLEAR.
- #3 21:55:22Z (trước khi copy /tmp/scan261-2.txt vào kit) — CLEAR.
- #4 22:36:35Z (kiểm đầu lượt đóng) — CLEAR.
- #5 22:37Z (trước khi chạy build-median-chain-261.py — ghi median-chain-261.json) — CLEAR.
- #6 22:37Z (trước khi chạy distinct-seq-261.py — ghi distinct-seq-ledger-261-proposed.json)
  — CLEAR.
- #7 22:38Z (trước khi copy /tmp/scan261-w1.txt vào kit) — CLEAR.
- #8 (trước khi ghi LIMITS cuối vào repo-1/docs/ — xem footer) — CLEAR.
- Mọi lần ghi vào repo-1/docs/ đều qua gate261.sh (6 marker: repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round261-t4/W1-ACTIVE, round261-t4/DECODE-MEASURING,
  hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING). Không lần nào
  ghi trong cửa DECODE. Không lần nào bị BLOCKED.
- Lưu ý: lần sửa WINS trong scan-windows-261-w1.py (22:37:35Z) chạy sau gate #6 ~1 phút,
  không có marker nào xuất hiện trong khoảng đó (poller đã thoát 22:33:27Z, W1-ACTIVE
  được dỡ 22:33:04Z, DECODE đã đóng 21:22:32Z); gate #7 ngay sau đó xác nhận CLEAR.

## §11. Neo cho T4-262 (parent quyết FINAL ở §14.2-261)

- Yên #126: 1 lượt hợp lệ; chuỗi lượt hợp lệ 2; chuỗi 0-valid 0; P3' 79.
- Sổ đề xuất 217/220 distinct, occ 341/360, valid_rounds_p3 76.
- Median chain: verified_core n 74, mean 48,1622, gap 5.
- DECODE 126 (nếu parent chấp nhận 121 → 126); (A) chuỗi 3; sampler BẬT chuỗi 1.
- ENOSPC chuỗi 130 nếu parent chấp nhận #226 + #227 UNDETERMINED FINAL;
  Replay chuỗi FULL 4 nếu parent phán #227 FULL FINAL.
- STALE GIỮ 24; Marker 151 → 152 đề xuất (chỉ +#229).
- W1: 2 cửa, 1 CÓ SỰ KIỆN (F-261-T4-1); chuỗi 0-vi-phạm GIỮ 0.
- Reboot #49: REBOOT THẬT; boot #230 sống tới lúc T4 đóng (22:39Z) — T01-262 survey.

## §12. Ghi chú vận hành / bài học trong đợt

- Kit 261 dựng từ kit 260 bằng copy + sed 260→261 (poll-wait deadline 22:30Z,
  phase-split end 20:45:51Z, T5FLAG round261-t56, fallback round260-t56; monitor END_S
  22:35Z; build-median-chain neo P3' 78). check-files-261.sh rc=0; POLL_TEST=1 rc=7
  (đúng thiết kế). Poller + monitor khởi động 20:40:58Z (instance i3).
- **Monitor biến mất không ghi dòng "het vong canh"** — cùng mẫu 260 §12 (monitor thoát
  khi poller thoát, không ghi dòng kết). Poller thoát 0 lúc 22:33:27Z sau verdict lượt hợp lệ.
- **Poller KHÔNG ghi dòng "REBOOT PHAT HIEN" khi resume sau #49** (giới hạn thiết kế:
  instance resume khởi tạo PREV_BOOTID từ boot mới nên phép so sánh không phát hiện đổi
  boot). Reboot được xác lập bằng 2 dòng start poller (boot_id 4ec0d965 lúc 20:40:58Z →
  6dba31e3 lúc 21:48:59Z) + dòng restart của monitor + xác minh độc lập trên đĩa (§14)
  + xác minh của parent 22:05:02Z + T9-261 phát hiện 21:48:47Z. Nợ kit 262: poller resume
  nên ghi rõ dòng BOOT-DOI.
- **Monitor trùng sau khởi động lại tay hậu #49 (NHẸ, hậu quả 0):** 2 monitor chạy song song
  lúc 21:48:59Z (pid 1985 con của exec-wrapper 1984 + pid 1998 PPID 1); chỉ pid 1998 khởi
  động lại poller (1 dòng restart, 1 poller duy nhất pid 1999). Đã kill bản thừa 1985 lúc
  ~21:49:30Z, giữ 1998. Nguyên nhân chưa rõ (có thể runtime chạy lệnh 2 lần). Không đánh
  F riêng (tiền lệ 260: sự cố vận hành của chính T4 ghi §12, không F).
- **Lần chạy builder median-chain đầu bị sai** vì `range(128, 261)` không bao gồm đợt 261
  (sed 260→261 không đổi được endpoint) — đã sửa thành `range(128, 262)` và `range(139, 262)`
  trong `build-median-chain-261.py` rồi chạy lại; kết quả §4 là của lần chạy lại. Bài học:
  sau sed đổi round, kiểm endpoint của mọi range trong builder trước khi chạy.
- **Lần chạy parser poll đầu đếm thiếu** (97/138) vì regex `lock=(\S+)` không khớp dòng có
  `lock=co:thread=... pid=... port=... ticket=...` (chứa khoảng trắng) — đã sửa thành
  `lock=(.+?) blockers=` và chạy lại: 138/138 poll khớp, không thiếu poll nào. Bài học:
  lock field chứa khoảng trắng khi có owner; parser phải ăn tới ` blockers=`.
- /tmp WIPE toàn bộ sau mỗi reboot (#48, #49) — giữ bản sao output quan trọng trong kit
  NGAY khi gate CLEAR. /tmp/scan261-1.txt, /tmp/scan261-2.txt, /tmp/scan261-w1.txt đã được
  copy vào kit; bản LIMITS cuối chỉ nằm ở repo-1/docs/ (không để ở /tmp).
- MEMORY.md bị sửa ngoài (chỉ xóa 1 trailing space ở dòng "ĐỔI HƯỚNG VÒNG LẶP", thông báo
  watcher lúc ~21:07Z) — không liên quan tới nhiệm vụ, không hành động gì.

## §13. ĐỀ XUẤT (để parent quyết — T4 không tự đổi luật)

- §3.3 (5): khe yên sau reboot giữa đợt (tải cao kéo dài ~38 phút sau #49 mới có cửa yên
  đầu tiên; các luồng khởi động lại dồn dập — tương tự khe yên sau GO).
- §3.3 (1)–(4): kế thừa §3.3-260, chưa quyết (tree-provisional; đếm blocker theo %CPU thực;
  GIỮ load5<2; khe yên sau GO).

## §14. Reboot #49 — T4 xác minh độc lập trên đĩa (KHỚP parent từng số)

- #229 chết ~21:47:43Z; #230 btime 1796766463, boot_id `6dba31e3-624d-478e-8c12-77e5b6860814`;
  `uptime -s` 21:47:43Z; /proc/1 start 21:48:00.887Z (+17 s sau btime); journal chỉ idx 0 =
  #230 (first entry 21:48:01Z); /tmp wipe (0 entry cũ hơn btime, kiểm 21:48:54Z và 22:05:55Z);
  #229 sống 4.439 s (1796766463 − 1796762024). Parent xác minh trực tiếp 22:05:02Z, KHỚP T4
  từng số. **REBOOT THẬT.**
- Kernel đổi 7.0.0-44-generic → 7.0.0-56-generic (ghi nhận, chưa rõ nguyên nhân):
  `uname -r` lúc 22:05:55Z = 7.0.0-56-generic; bằng chứng kernel cũ trong file survey
  ("uname kernel 7.0.0-44-generic"; "wtmp 20:34Z ghi 7.0.0-44-generic, wtmp 21:48Z ghi
  7.0.0-56-generic"); `last reboot` còn dòng 7.0.0-44-generic 15:52Z (boot #226) "still
  running" — wtmp chồng lấn. T9-261 xác nhận wtmp đổi kernel (kiểm lại 22:05:51Z).
- Chết dở theo #49: poller i3 (poll #1–88) + monitor T4 (khởi động lại 21:48:59Z); P1 A
  rep3 attempt 1 chết giữa probe MAIN (parent; đã chạy lại xong exit 0); T56 kit (8 file
  rebuild 21:50:01–21:50:23Z); T8 O8-driver trên #229 (giữ lock port 5390 tới poll #85);
  T9 daemon trên #229 (relaunch trên #230). Chạy lại trên #230: poller i3 resume
  (POLL_RESUME=88, poll #89+); T56 watcher/harness; P1 A rep3 attempt 2 (exit 0);
  T56 build-kit (21:50:01Z); apt replay #230 (xong 22:02:24Z, dpkg.log 1.569 dòng,
  entry cuối trigproc libc-bin).
- **KHÔNG attempt yên nào chết dở theo #49** (0 attempt chạy trước #49 — gate chưa mở lần
  nào trên #229).
- Re-baseline: poll #89+ ghi boot=6dba31e3; attempt mang tag attempt<N>-6dba31e3; tree-md5
  GIỮ `1d0e6d8b`; dpkg_lines 1.519 (#229) → 1.569 (#230 sau replay, +50 dòng).
