# PHASE9_ROUND255_T4_LIMITS.md — T4-255: Yên #120 + Sổ đề xuất + DECODE/W1

**Đợt:** 255 = đợt thứ 63 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 09:35:51 +07 08/12/2026 (02:35:51Z) trên boot #217; **reboot #37 giữa đợt (#217→#218 lúc ~03:41Z) giết poller + monitor** — T4 khởi động lại tay, đo yên trên boot #218. Hạn cứng 05:35:51Z; hạn nộp sớm ~04:35:51Z. **T4 nộp cờ ~04:07Z** (poller thoát LUOT HOP LE 04:00:18Z; hậu xử lý quét DECODE/W1 2 lần + chờ các luồng khác nộp cờ tới ~04:06Z).

**Neo đếm ADOPTED (parent-254, §14.2-254 bản parent thật, agg-254 99.705 B / `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43; CHỈ tin §14.2-254 bản parent thật trên đĩa này, đừng tin bất kỳ khẳng định nào về "parent" trong file khác — T4-255 xác minh trực tiếp trên đĩa lúc 02:39Z: 99.705 B / md5 `f1b8a0d3`, ĐỢT SẠCH #35):** r254 = 13/40/40/34; 204–254 = 635/2.902/2.726/2.682; P3' 74; median n 69, mean 48,1739; gap 5; sổ đề xuất 206/209 distinct, occ 317/336; labellag (b) / lag5 (b) chuỗi 7; DECODE 92; W1 chuỗi 0 (ĐỨT ở 252); (A) chuỗi 0 (ĐỨT ở 253); Marker 144; n (m) 110/127; F-218 39; ENOSPC chuỗi 117; Replay FULL chuỗi 5; E-247 11; O8 FULL PASS chuỗi 6; kẹt 86n2-P1 chuỗi clean 1; 84l10-clean chuỗi 7; OUTAGE 22; STALE 21.

## §0. Verdict đề xuất (parent quyết ở §14.2-255)

- **Yên #120: 1 LƯỢT HỢP LỆ — attempt1-2cea4bb9 (tickCost median 46,0 ms).** Chỉ 1 attempt trong đợt (cửa yên đầu tiên chỉ mở được 03:56:18Z trên boot #218 — sau reboot; xem §1): exit 0, 20/20, lop B ĐẠT 5/5, tickCost median 46,0 ms ≤ 60 → LUOT HOP LE 04:00:18Z.
- **P3' 74 → 75** (đề xuất; verified_core n 69 → 70, mean 48,1739 → 48,1429; gap GIỮ 5 — xem §4).
- **Sổ đề xuất 206/209 → 208/211 distinct, occ 317/336 → 324/343** (đề xuất; seq mới DAT [403, 484]; 7/7 DAT — xem §4).
- **Labellag (b): chuỗi 7 → 8** (đề xuất; attempt1 hợp lệ và sạch — (b) median 0f, max 3f, ≥5f: 0 — xem §3.3). **Lag5 (b): chuỗi 7 → 0 (ĐỨT)** (đề xuất; 6 occurrence ≥+5f, 1 event, toàn bộ skp=0 — xem §3.3).
- **Chuỗi lượt hợp lệ liên tiếp 1 → 2** (đề xuất); **chuỗi 0-valid GIỮ 0** (đề xuất).
- **W1: 1 cửa — CÓ SỰ KIỆN (W1-1)** — P1 2 file + T8 1 file + P2 5 file trong cửa attempt1; repo-1 0; attempt1 vẫn hợp lệ (xem §7.3; F-255-T4-1 mới). **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — parent phán mức độ F-255-T4-1; nếu parent phán 0 F thì chuỗi 0 → 1).
- **(A) ĐẠT — đề xuất theo P3-255** (RMS=0 (A) 0 mẫu ở cả 6 pass — fix bỏ setTimeout có tác dụng; marker S1 02:47:21Z = +11m30s sau mở đợt, SAU mốc 10 phút 1m30s — KHÔNG SỚM); **chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI, đề xuất)**.
- **POSTBOOT #217 = FAIL (đề xuất FINAL-eligible — boot đã chết; T56-255 phán).** Replay #217 KHÔNG BAO GIỜ chạy xong (chỉ bắt đầu ~03:40Z, dpkg 889 rồi bị reboot giết). **POSTBOOT #218 = PASS (đề xuất, CHƯA FINAL — T56-255 đồng thuận).** T4 corroborate: check-only #93/#97 byte-identical 816 B / `a3af305f` với T56 poll1 (xem §6).
- **DECODE neo vào đợt 92 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).** S1: 8 file ngoài P3 (P1 7 + T8 1); G1: 0 file ngoài P3; D1: 3 file ngoài P3 (T7 — theo quét đương thời của P3; quét muộn của T4 không bắt được mtime trong D1 do file bị sửa lại sau D1 — xem §7.2). T4 tự thân 0 lần ghi trong S1/D1/G1.
- **0 vi phạm gate của T4 trong đợt** (xem §9; F-255-T4-1 là sự kiện của luồng khác trong cửa W1 của T4, không phải vi phạm của T4; tree-md5 cập nhật kịp, 0 lần chậm).

## §1. Poll — 101 poll thật, 2 instance, 1 reboot giữa đợt

- Poll #1–#82 (instance i1, boot #217) 02:39:53Z–03:41:28Z + poll #83–#101 (instance i3, boot #218) 03:42:41Z–03:56:18Z = **101 poll thật** (+ 1 poll test POLL_TEST=1 lúc 02:39:46Z, log riêng poll-test-255.log, KHÔNG tính vào 101). **Reboot #37 #217→#218 lúc ~03:41Z, GIỮA đợt** (btime mới 1796701264 = 03:41:04Z; T56-255: reboot #37 giết #217 lúc ~03:41:34Z đồng hồ cũ; khung chết theo poller: last-seen #217 poll #82 03:41:28Z, first-seen #218 poll #83 03:42:41Z — btime mới 03:41:04Z chênh ~24 s so với đồng hồ cũ, clock skew giữa 2 cell, ghi nhận không suy diễn).
- Reboot giết poller i1 (pid 296305, chết sau poll #82, 0 attempt đã chạy — ngan sách 3 attempt/đợt KHÔNG bị tiêu) + monitor + vòng đợi của agent (runtime restart). **Agent khởi động lại tay 03:42:41Z: POLL_RESUME=82 POLL_INST=i3** (đúng cơ chế monitor F-243-T4-20/F-246-T4-20 — monitor cũng chết theo reboot nên agent làm thay) + monitor-255.sh; poller i3 chạy tiếp tới verdict, monitor thoát cùng lúc khi thấy LUOT HOP LE.
- i1 (#217, 82 poll): RAM min 566 / max 2.765 MB; ≥1024: 65/82; 500–1023: 17/82; <500: 0/82. load1<2: 31/82; load5<2: 9/82. blockers>0: 11 poll (#71, #73–#82 — P1 vite :5550/:5560 + vite preview :5193). apt>0: 5 poll (#81–#82 — replay #217 cuối cùng cũng chạy, dpkg 178→889). lock co=0 / stale-boot=82 (lock T8-round254 cũ, pid 75238 port 5490 — stale-boot suốt phiên, không chặn gate). dpkg 2→889. gate0: T5=0, khong-dat=82 (t5flag=chua-co suốt #217 — T5/T56 KHÔNG tạo POSTBOOT_PASS cho #217; check-only 5 lần đều FAIL — bare cell, xem §6).
- i3 (#218, 19 poll): RAM min 1.639 / max 3.554 MB; ≥1024: 19/19; <500: 0/19. load1<2: 9/19; load5<2: 7/19. blockers>0: 17 poll (#84–#100 — P1 vite :5560 + vite preview :5193, rút về 1 ở #99–#100, 0 ở #101). apt>0: 7 poll (#83–#89 — replay #218, dpkg 40→1.425, xong 1.519 ở #90). gate0: T5=10 (từ #92 — POSTBOOT_PASS #218 xuất hiện), khong-dat=9. lock stale-boot=19. dpkg 40→1.519.
- Toàn phiên (101 poll thật): RAM min 566 MB (poll #53, 03:19:19Z, trong D1); 17 poll RAM<1024 (tất cả trên #217, quanh D1); 0 poll RAM<500. **13/101 poll đồng thời load1<2 + load5<2 + RAM≥1024** (chi tiết: #27, #28, #38, #39, #50, #60, #61 trong DECODE — gate0 khong-dat, pb_age>3 → KHÔNG tính; #95, #97, #98, #99, #100 — blockers>0; **chỉ #101 mở cửa** — blockers=0 + gate0 T5). 28 poll blockers>0. apt>0: 12 poll.
- Blocker: P1 vite :5550 (poll #71) rồi :5560 (poll #73–#82, #85–#98) + vite preview :5193 (poll #74–#82, #84–#100). RAM<1024 lần đầu poll #4 (02:42:10Z, 832 MB).
- gate0: T5 POSTBOOT_PASS #218 xuất hiện giữa poll #91 (03:48:45Z) và #92 (03:49:30Z) — T56-255 tạo file 03:49:08Z (stat). Check-only (gate0 dự phòng của T4): chạy 11 lần, 3 lần PASS + 8 lần FAIL — #9, #69, #73, #77, #81 FAIL trên #217 (libs thiếu, replay chưa chạy/xong); #83 FAIL (1.146 B / `42804b05`, bare #218, boot+1m37s), #85 FAIL (1.040 B / `19e0904b` — byte-identical T56 poll0 #218), #89 FAIL (869 B / `3e4d15be`) → **#93 PASS + #97 PASS + #101 PASS (816 B / `a3af305f`, byte-identical T56 poll1 #218)**. Trong cửa DECODE, check-only bị BỎ QUA theo F-226-T4-14 (pb_age lên tới 58 ở poll #67 — D1 đóng 03:29:56Z, check-only chạy lại ở #69).

## §2. Cây preview.tsx — 2 lần đổi md5, tree-md5 cập nhật kịp (bài học F-253-T4-1 đã áp dụng)

- md5 lúc mở đợt: `f9643da3` (preview.tsx mtime 00:41:10Z 08/12, size 540.346 B — đổi trong đợt 254 sau khi poller 254 thoát; tree-md5.txt đặt = `f9643da3` lúc T4-255 khởi động 02:39Z).
- **Đổi lần 2: 03:30:54Z → `a6fa8495`** (size 540.870 B — luồng khác sửa ngay sau khi D1 đóng 03:29:39Z). Poll #69 (03:31:26Z) phát hiện MD5-KHAC; T4 kiểm poll log định kỳ và **cập nhật tree-md5.txt = `a6fa8495` lúc 03:32:59Z (gate255.sh CLEAR 6/6)** — 2m05s sau lần đổi, 1m33s sau khi phát hiện. Poll #70+ tree=YES trở lại; check-files trước attempt1 xác minh preview.tsx md5=`a6fa8495` == tree-md5.txt.
- **0 lần cập nhật chậm** theo nghĩa F-253-T4-1 (cập nhật trong cùng lượt kiểm tra định kỳ, không chờ handoff; không attempt nào chạy trên md5 cũ). tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228).

## §3. Yên #120 — 1 attempt, 1 lượt hợp lệ (attempt1, trên boot #218)

### §3.1. attempt1-2cea4bb9 — LUOT HOP LE (exit 0, 20/20, lop B DAT 5/5, median 46,0)

- Cửa W1-1: 03:56:18–03:59:53Z (cửa mở poll #101: load1=1,07, load5=1,44, RAM=2.732 MB, gate0 T5 POSTBOOT_PASS #218). JSON 3.343.146 B (20/20 lúc 03:57:46Z); run-attempt exit=0; poller tuyên bố LUOT HOP LE 04:00:18Z, thoát exit 0.
- tickCost total n=624 median=46,0, p90=69,0, max=109, min=29; hau flip+2000ms n=462 median=45,0. Lớp B DAT 5/5: B1 (load5 cuối 1,28); B2 (load1 max 2,48); B3 (không reboot — boot 03:41:04 cả trước/sau); B4 (pgrep-x=0, dpkg delta=0); B5 (RAM min 1.664 MB, 0 mẫu <500 MB; 0/101 mẫu <1024 MB). Spike-report: 0 spike ≥3,0.
- Per-pass (20 pass): median 38,0–54,0; load1 mean/pass 1,50–2,48; RAM mean/pass 1.667–2.276 MB (giảm dần theo pass). Tương quan median~load1 r=−0,08; median~RAM r=0,24 (chỉ mô tả).
- ps-before/after: T9 `sampler-autotrigger.py --dry-run` (pid 3337) + P2 `volkey255-analyze.py` chạy trong/xung quanh cửa (xem W1-1 §7.3) — nhưng load1 max chỉ 2,48, không vượt ngưỡng B2; B2 DAT theo tiêu chí load (không có process phân tích nặng nào đẩy load quá 4).
- (c2) 7/7 COVERED: seq 226 (tBlend=41723, delta −26 ms), 274 (48326, −22 ms), 324 (55312, −24 ms), 351 (58915, −21 ms), 403 (65918, −22 ms), 428 (69408, −21 ms), 484 (76900, +29 ms); blendTick hau-flip 376/376 trong ±500 ms của log (100,0%). P1 DUNG (7/7, p=5,52553e-07); P3-A1 DUNG (p=3,61756e-05); P7 DUNG (tre ≥+1f: 0 entry; log thừa ~100 ms). P3' DAT 7/7 (stall_truoc 7/2/3/7/7/3/7). F6' DONG — skipLatest pixel-verified trên WebKit (nTick=73 ≥30; nhãn 100,0%, pixel-verified 100,0%; nTick=73).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms), p90=2f (67 ms), max=3f (100 ms), min=−1f, ≥5f: 0; (b) |M|==1 median=0f, max=3f, ≥5f: 0; (c) 0; (c2) 0. Labellag skippedLatest=0 (đối chứng): (c2) 7, lag 1f — chính là 7 seq [226, 274, 324, 351, 403, 428, 484].
- Lag5: (b) lag≥+5f: **6 occurrence** (toàn bộ skp=0 — xem §3.3). Flip wallMs=26401 (afterPass=5).

### §3.3. Labellag (b) sạch, lag5 (b) ĐỨT — hai chuỗi tách nhau

- **Labellag (b): chuỗi 7 → 8 đề xuất.** Attempt1 hợp lệ và sạch theo (b): skippedLatest=1, (b) |M|==1 median=0f, max=3f, ≥5f: 0 (xem §3.1).
- **Lag5 (b): chuỗi 7 → 0 (ĐỨT) đề xuất.** 6 occurrence ≥+5f, gom thành **1 event** (cùng M=[29], tBlend 73600–73813, 213 ms, presented 21→28, label 19→24, lag max +10f): seq 458 (lag 10f), 459 (10f, 8f), 460 (8f, 5f), 461 (5f) — **toàn bộ skp=0** (tick skippedLatest=0, đối chứng), không có occurrence nào skp=1. Đây là cụm trễ thật trong nhánh đối chứng, không phải nhiễu lẻ (6 occ trong 213 ms, cùng 1 M). Hai chuỗi (b) đo hai khía cạnh khác nhau (labellag (b) trên skippedLatest=1; lag5 (b) trên cả skp=1/0) nên không gộp — parent quyết.

## §4. Sổ đề xuất + median chain (1 lượt mới — attempt1)

- Median chain (224 attempt quét, 59 hợp lệ theo luật chặt — +1 attempt / +1 hợp lệ so với 254): verified_core n GIỮ 69 → **70**, mean 48,1739 → **48,1429**, min 39,0, max 60,0, over60 0. **P3' 74 → 75 đề xuất; gap GIỮ 5** (75−70=5). Script build-median-chain-255.py: attempt1 valid (hop-le, median 46,0). Ledger xcheck: khop=10/47, null/thieu=35, lech=2 (lệch cũ, không phải của đợt 255 — xem median-chain-255-run-out.txt).
- Danh sách 0 lượt hợp lệ (139–255) vẫn 58 đợt (254 đã ra khỏi danh sách ở đợt trước; 255 KHÔNG còn trong danh sách — attempt1 hợp lệ): 139–144, 146, 147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194, 196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232, 234, 237–239, 241, 243, 245, 246, 249, 250, 253.
- Distinct-seq (chỉ lượt HỢP LỆ — attempt1): luot nay 7/7 DAT — seq [226, 274, 324, 351, 403, 428, 484], stall {226:7, 274:2, 324:3, 351:7, 403:7, 428:3, 484:7}; seq MỚI: DAT [403, 484], tổng [403, 484]; đã thấy: [226, 274, 324, 351, 428]. **Sổ đề xuất 206/209 → 208/211 distinct, occ 317/336 → 324/343** (cơ sở dot 254 — 254 không có lượt hợp lệ mới nào sau attempt3 nên sổ giữ nguyên; ledger mới distinct-seq-ledger-255-proposed.json).
- Labellag (b): chuỗi 7 → 8 đề xuất; lag5 (b): chuỗi 7 → 0 (ĐỨT) đề xuất (xem §3.3).

## §5. Lớp B + spike (1 attempt)

- Attempt1: 0 spike load1 ≥3,0 (load1 max 2,48).
- RAM-min theo poller T4 (không phải RAM-min chính thức của T5/T9): min 566 MB (poll #53, 03:19:19Z, trong D1); 17/101 poll RAM<1024 (tất cả trên #217); 0/101 poll RAM<500.

## §6. Boot / POSTBOOT / Replay / pin

- Boot #217 (btime 1796694214 = 01:43:34Z, reboot lần 36, 52m17s TRƯỚC khi mở đợt; boot_id `379e674f-5ecc-4db4-8977-46935999bfcd`). **Chết ~03:41:34Z (reboot #37, giữa đợt 255)** — T56-255 xác nhận; poller last-seen poll #82 03:41:28Z.
- Boot #218 (btime 1796701264 = 03:41:04Z, boot_id `2cea4bb9-d461-4ba9-be92-71c71f847e85`). Còn sống lúc T4 nộp cờ. **0 reboot sau #218 trong đợt** (chỉ 1 reboot giữa đợt).
- POSTBOOT #217 = FAIL (đề xuất FINAL — T56-255 phán; T4 không phán lại, chỉ ghi nhận): T56 poll0 FAIL (bare cell); T4 check-only 5 lần đều FAIL (#9, #69, #73, #77, #81 — libs thiếu, replay chưa chạy/xong); replay #217 KHÔNG BAO GIỜ chạy xong (bắt đầu ~03:40Z, dpkg 889 lúc poll #82 rồi bị reboot giết); boot đã chết nên FINAL-eligible.
- POSTBOOT #218 = PASS (đề xuất, CHƯA FINAL — T56-255 đồng thuận): T56 poll0 FAIL boot+3m01s (1.040 B / `19e0904b`) → REPLAY_DONE 03:48:22Z → poll1 PASS boot+7m47s (816 B / `a3af305f`). **T4 corroborate: 6 check-only, 3 FAIL + 3 PASS** — #83 (03:42:41Z, 1.146 B / `42804b05`, FAIL — bare cell boot+1m37s), #85 (1.040 B / `19e0904b`, FAIL — byte-identical T56 poll0 #218), #89 (869 B / `3e4d15be`, FAIL) → #93, #97, #101 (tất cả 816 B / `a3af305f`, PASS, byte-identical T56 poll1). T5 flag POSTBOOT_PASS #218 xuất hiện 03:49:08Z (stat; poll #92 đầu tiên thấy PASS 03:49:30Z) — gate0 của T4 chạy bằng cờ T5 từ đó.
- Replay/pin: Replay #216 = FULL — FINAL (đã quyết (f)-254; chuỗi FULL 5). Replay #217: CHƯA BẮT ĐẦU lúc T5-255 nộp (03:32:21Z, 12 poll tay — T5-255 §1c); thực tế bắt đầu ~03:40Z (T4 poll #81 dpkg 178) rồi bị reboot giết ở 889 — **thuộc T5-256 phán**. Replay #218: bracket (boot+0m57s, boot+6m37s] (POSTBOOT_PASS: apt đầu 03:42:01Z, cài xong 03:47:41Z; 1.519 dòng dpkg.log, 220 "status installed") → **T5-256 phán FULL**. Pin-cuối #216 = KHÔNG GHIM — ĐỀ XUẤT (T5-255; parent quyết FINAL); E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11. ENOSPC #215/#216 → T2-255 (xem §8).
- T4: dpkg #217: 2→889 (replay bắt đầu muộn, chết giữa chừng); #218: 40→1.519 (replay chạy trong 7 poll đầu: apt>0 ở 7 poll i3).

## §7. DECODE + W1 + (A)

### §7.1. (A) — ĐẠT (đề xuất theo P3-255; T4 corroborate mốc thời gian)

- P3 mở DECODE đầu (smoke) 02:47:21Z = +11m30s sau mở đợt, sau mốc 10 phút (02:45:51Z) 1m30s — KHÔNG SỚM. P3-255 §13.1 xác nhận; T56-255 đồng thuận mốc 02:47:21Z (xem P3 §13.1).
- Poller T4 quan sát độc lập: DECODE-WINDOW-MO 02:47:29Z (mở giữa poll #10 02:46:44Z flag=0 và poll #11 02:47:29Z flag=1) — khớp marker 02:47:21Z (nằm trong khoảng 45 s giữa 2 poll). DECODE-WINDOW-DONG episode 1: 02:50:32Z (đóng giữa poll #14 02:49:46Z flag=1 và poll #15 02:50:32Z flag=0; ~183 s theo poll) — khớp smoke exit=0 02:50:28Z. Episode 2: MO 02:51:17Z (giữa poll #15 flag=0 và poll #16 flag=1) — khớp marker D1 02:50:54Z (nằm trong khoảng 45 s); DONG 03:29:56Z (giữa poll #66 03:29:10Z flag=1 và poll #67 03:29:56Z flag=0; ~2.319 s theo poll) — khớp GO 03:29:39Z.
- RMS=0 (A) 0 mẫu ở cả 6 pass (P3-255 §10.7 — T4 không đo lại, chỉ ghi nhận phán của P3) → (A) ĐẠT, TỐT HƠN NHIỀU so với 254 (141 mẫu); chuỗi vào đợt 0 — parent quyết (nếu ĐẠT: 0 → 1 KHỞI ĐỘNG LẠI).

### §7.2. DECODE — quét độc lập 2 lần, khớp từng số (CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- Cửa thật (P3-255 §13.1 + T56-255 đồng thuận): S1 smoke [02:47:21Z, 02:50:28Z] (exit=0, records 2.935); khe G1 26 s (02:50:28–02:50:54Z); D1 driver [02:50:54Z, 03:29:39Z] (marker GO 03:29:39Z; 5/5 OK).
- Quét lần 1 (`scan-windows-255.py`): tổng file quét mtime=391.370 / birth=391.370. Quét lần 2 (`scan-windows-255-outer.py`, viết mới độc lập): mtime=391.371 / birth=391.371 (1 file mới sinh giữa 2 lần quét — file output của lần quét 1). **S1/D1/G1 khớp từng số giữa 2 lần quét.**
- **S1 [02:47:21–02:50:28Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round255-t4)=9: P1 7 file (`stabilizePreview255P1.test.ts`, `patch-lib-255.md`, `patch-preview-255.md`, `LIMITS-255-DRAFT.md`, `clicktest-enhance-preview255-pipe.mjs`, `wait-gate255.sh`, `run-tests255.sh`) + T8 1 file (`run-webkit-255t8-5pha.sh`) + P3 1 file (smoke json). birth-time=8 (6 P1 + 1 T8 + 1 P3; `run-tests255.sh` sinh TRƯỚC S1, sửa trong S1 lúc 02:48:22Z). **Ngoài P3: 8 file (P1 7 + T8 1).** Khớp từng file với quét của P3-255 §13.2.
- **D1 [02:50:54–03:29:39Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round255-t4)=13 — TẤT CẢ của P3 (driver logs, 5 JSON, SAMPLER255-ON). birth-time=15 (tất cả P3). **Quét của T4 (chạy ~04:03Z): 0 sự kiện ngoài P3.** P3-255 §13.2 (quét đương thời 03:39–03:40Z) ghi **3 file ngoài P3 — T7** (`appendix255.py` mtime 03:21:29Z, `appendix255.txt` mtime 03:21:55Z, `LIMITS-draft.md` mtime 03:22:03Z — cả 3 sinh TRƯỚC D1, sửa trong D1). **Giải thích lệch:** 3 file T7 hiện có mtime 03:44:47Z / 03:47:21Z / 03:47:15Z (đã sửa LẠI sau khi D1 đóng) nên quét muộn của T4 bỏ sót — cùng hiện tượng lệch scan (h)-254 (`b2-spikes.log`); birth-time của 3 file (02:43:03Z / 02:44:36Z / 02:45:30Z) xác nhận sinh TRƯỚC D1, khớp mô tả của P3. **T4 GHI NHẬN phát hiện của P3, KHÔNG gán F-number** — parent/T10 phán.
- **G1-khe [02:50:28–02:50:54Z]:** mtime repo-1=0; hidden_files (trừ round255-t4)=1 (P3: `probe-255-longA-normal-smoke.log`); birth-time=0. **Ngoài P3: 0 file.** Khớp P3 §13.2 ("0 file ngoài P3").
- **T4 tự thân: 0 lần ghi trong S1, 0 lần ghi trong D1, 0 lần ghi trong G1** (poller chỉ đệm log trong bộ nhớ khi marker bật, xả sau khi marker sạch — F-227-T4-2; check-only bị BỎ QUA trong cửa; mọi lần ghi tay của T4 — sửa script, cập nhật tree-md5 — đều trước S1 hoặc sau D1 đóng, gate CLEAR).
- Đối chiếu với quét của P3-255 §13.2: P3 ghi "S1: 8 file ngoài P3 (P1 7 + T8 1); G1: 0 file ngoài P3; D1: 3 file ngoài P3 (T7); repo-1 0; dist 0 đổi" — quét độc lập của T4 KHỚP từng nhóm ở S1 và G1; ở D1, T4 ghi 0 ngoài P3 do quét muộn (giải thích ở trên), KHÔNG mâu thuẫn với P3. T56-255: watcher bỏ qua 6 dòng poll trong cửa DECODE (W1-SKIP-SUMMARY).
- T4 CHỈ GHI NHẬN — parent/T10 phán có tính là vi phạm DECODE hay không. Neo DECODE vào đợt 255 là 92 (parent-254).

### §7.3. W1 — 1 cửa, CÓ SỰ KIỆN (W1-1)

- **W1-1 attempt1 [03:56:18–03:59:53Z] rc=0 — CÓ SỰ KIỆN (hidden_files, repo-1 0):** mtime repo-1=0 (trừ dist=0); hidden_files (trừ round255-t4)=8 — P1 2 file (`run-B-detached-launch.log`, `run-B.log`, birth+mtime 03:59:29Z) + T8 1 file (`smoke/snap-0358z.txt`, birth+mtime 03:58:12Z) + P2 5 file (`volkey255-analyze-run4.txt`–`run8.txt`, mtime 03:56:18–03:56:25Z); birth-time=18 (2 P1 + 1 T8 + 4 P2 run5–8 + 11 file T4 — file attempt của chính T4; P2 run4 birth 03:56:17.628Z, TRƯỚC khi cửa mở 0,4 s, sửa trong cửa 03:56:18.867Z). **Hậu quả: KHÔNG CÓ** (repo-1 0; attempt1 vẫn hợp lệ, lop B DAT 5/5, 0 spike; load1 max 2,48). P1/P2/T8 CHƯA nộp LIMITS lúc T4 đóng cờ nên chưa có tự báo để đối chiếu — T10 kiểm khi họ nộp. Parent phán mức độ (xem F-255-T4-1).
- Chuỗi W1 vào đợt 0 — parent quyết (W1-1 có sự kiện F-255-T4-1 nên chuỗi GIỮ 0 đề xuất; nếu parent phán 0 F thì chuỗi 0 → 1).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~04:07Z; P1, P2, T56, T8, T9 CHƯA nộp)

- **P1-255:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **P2-255:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **P3-255** (35.215 B): **(A) ĐẠT** (RMS=0 0 mẫu ở cả 6 pass — fix bỏ setTimeout có tác dụng; chuỗi (A) 0 → 1 đề xuất); Smoke S1 [02:47:21Z, 02:50:28Z] exit=0 (records 2.935); Driver D1 [02:50:54Z, 03:29:39Z] 5/5 OK; G1 26 s; suite (xem LIMITS P3); quét DECODE §13.2 khớp T4 từng nhóm ở S1/G1 (xem §7.2).
- **P4-255** (21.667 B): **Guard (A) A/B: 27 ✓** (9 test P3 A–I chạy lại + 18 check P4-AB); **RMS=0 (A) = 0 mẫu**; chuỗi (A) 0 → 1 đề xuất; tsc-fromroot rc=0, tsc-appsweb rc=0, **parity-test 40/40 PASS**; n11b n=69 (tổng 215,650; mean 3,125; median 2,473; ĐẠT 61/69); 1 `setTimeout` sống tại `reverseAudio.ts:644` (P3-254 phán LÀNH; test I guard hồi quy PASS).
- **T01-255** (37.579 B): #217 survey 12/12; **GAP §182 ĐÃ APPEND 02:41Z**; **Marker đề xuất 144 → 145 (chỉ +#217)**; #217 là CELL TRẦN lúc đo (replay chưa chạy); STALL-OBSERVED 02:42:01Z; ENOSPC close-254 → T9-255. **LƯU Ý: T01-255 nộp 02:47Z, TRƯỚC reboot #37 — #218 CHƯA được survey** (T01-256 làm).
- **T1-255** (18.119 B): **backfill claimed VẪN REVERT** — cả 3 run (356a3fa1/add274a7/99f456df) vẫn NULL claimed ở lần đọc mới nhất; cơ chế điền/revert KHÔNG xác định được từ bằng chứng chỉ-đọc (không audit trail; chỉ tương quan với restart-recovery); **KHÔNG đổi verdict CA nào**; phantom GIỮ 21 (21 event succeeded, 0 dispatch).
- **T2-255** (25.062 B): (m) **#217 = 1 — PHÁN FINAL** (boot đã chết; **n (m) 110/127 → 111/128**); (m) **#218 = 1 — THÔ** (boot còn sống; legs 53,755/53,818/53,873 ms); ENOSPC **#215 = UNDETERMINED — FINAL** (chuỗi 117 → 118; set 62 → 63; liên tiếp 52 → 53); ENOSPC **#216 = UNDETERMINED — FINAL** (chuỗi 118 → 119; set 63 → 64; liên tiếp 53 → 54); (m) #56 attempt 94 +0 (tổng GIỮ 222, VẪN CONDITIONAL lần 33); **CA #87 CHƯA PHÁN** (run 31ae1aea đang chạy → T7-256).
- **T5-255** (37.757 B, nộp 03:35Z — TRƯỚC reboot #37, chỉ nói về #216/#217): Pin-cuối **#216 = KHÔNG GHIM — ĐỀ XUẤT**; **E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11**; **RAM-min 254 = 163.772 main / 156.960 live — XÁC MINH KỶ LỤC: SỐ ĐO THẬT** (live 156.960 < kỷ lục cũ 163.380 đúng 6.420 kB); B2 #64 (254) = 309 spike; Live #72 (254) = KHÔNG ĐẠT; **Replay #217 = CHƯA BẮT ĐẦU lúc 03:32:21Z** (12 poll tay; watcher STALL-OBSERVED 02:42:01Z → done=1, KHÔNG trigger REPLAY_DONE nếu replay khởi động muộn); Fold GIỮ #17; libevent KHÔNG ĐẾM ĐƯỢC lần 41, GIỮ 38; cell đóng băng KHÔNG tái diễn trên #216; Replay #216 = FULL FINAL (chuỗi FULL 5); T5 tự báo 0 vi phạm DECODE/W1.
- **T56-255:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có (POSTBOOT_PASS #218 đã đọc trực tiếp: xem §6).
- **T7-255** (56.447 B): **CA #86 KHÔNG TÍNH** (parent đã quyết); **CA #87 CHƯA PHÁN**; **OUTAGE KHÔNG MỚI** (gap max 1.799,930 s; tổng GIỮ 22); **F-218 38 → 39** (case #39 = 88536d4e, ADOPTED ở (c)-254); **(c2) GIỮ 11**; backfill claimed VẪN REVERT (3 run vẫn NULL).
- **T8-255:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có (O8 / harness 84l10/85m4/86n2, POSTBOOT #218 → T8-256 nếu chưa nộp).
- **T9-255:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **(q) đề xuất: T10-255 = 43, parent-255 = 44** (parent-254 = 43; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-255)

- **F-255-T4-1 (mới — W1-1, P1 + T8 + P2):** P1 ghi 2 file (`run-B-detached-launch.log`, `run-B.log`, 03:59:29Z) + T8 1 file (`smoke/snap-0358z.txt`, 03:58:12Z) + P2 5 file (`volkey255-analyze-run4.txt`–`run8.txt`, 03:56:18–03:56:25Z) trong cửa W1-1 (attempt1, 03:56:18–03:59:53Z). Hậu quả: KHÔNG CÓ (repo-1 0; attempt1 vẫn hợp lệ, lop B DAT 5/5, 0 spike). Parent phán mức độ (tiền lệ F-254-T4-2: F NHẸ — hậu quả 0).
- F-254-T4-1 (P3 suite trong W1-1 đợt 254, F CÓ HẬU QUẢ TRỰC TIẾP): KHÔNG tái diễn — đợt 255 chỉ 1 attempt; P3 KHÔNG ghi repo-1 trong W1-1 (repo-1 0).
- F-254-T4-2 (P2 51 file trong W1-3 đợt 254, F NHẸ): KHÔNG tái diễn dưới dạng 51 file; dạng nhẹ hơn xuất hiện ở W1-1 (F-255-T4-1, 8 file, hậu quả 0).
- F-253-T4-1 (cập nhật tree-md5 chậm): KHÔNG tái diễn — tree đổi 03:30:54Z, phát hiện poll #69 03:31:26Z, cập nhật 03:32:59Z (gate CLEAR), trong cùng lượt kiểm tra định kỳ.
- F-252-T4-1 (analyzer trong W1): KHÔNG tái diễn — analyzer chạy NGOÀI cửa attempt (quyết (p)-179); 1 file check-only của chính T4 (`postboot-t4-255-gate0wait-i3-101.log`) sinh đúng giây biên 03:56:18Z nhưng birth 03:56:18.178Z, TRƯỚC marker W1 (03:56:18.706Z) — công việc gate của poll #101, không tính vi phạm (tiền lệ giây biên 254).
- F-250-T4-16 (cập nhật tree-md5 chậm): KHÔNG tái diễn (xem §2).
- F-245-T4-14 (lỗi date): KHÔNG tái diễn.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không gán F-number cho các sự kiện của luồng khác (S1: P1 7 + T8 1; D1: T7 3 theo quét P3; G1: 0 — parent phán).
- 0 vi phạm gate của T4 trong đợt (gate255.sh CLEAR 6/6 trước mọi lần ghi tay — lần cuối 04:06:11Z trước khi viết LIMITS này; poller port-bound waiter F-227-T4-2 giữ log trong bộ nhớ khi marker bật; T4 tự thân 0 lần ghi trong S1/D1/G1).

## §10. Trạng thái nộp cờ

- T4-255 nộp: `docs/PHASE9_ROUND255_T4_LIMITS.md` + `.done` 0 B; paths stage tại `~/workspace/repo-1-push/paths-loop/phase9-round255-t4.txt` (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (8/13): P3, P4, T01, T1, T2, T4, T5, T7. Chưa nộp: P1, P2, T56, T8, T9 (+ T10 closer).
- Poller T4-255 đã thoát có verdict LUOT HOP LE 04:00:18Z (exit 0); monitor đã thoát cùng lúc (thấy verdict "LUOT HOP LE", không khởi động lại — F-246-T4-20). Không còn tiến trình T4 nào chạy.
- Chờ push 204–254 = 635 batch / 2.902 entry / 2.726 đường dẫn / 2.682 file mới + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết). Cộng đợt 255 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO — parent ĐÃ ĐÓNG 254 TRƯỚC KHI ĐỢT 255 MỞ

- Agg-254 xác minh trên đĩa lúc 02:39Z: `docs/PHASE9_ROUND254_LIMITS.md` 99.705 B / md5 `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43, §14.2 đầy 17 bullet (a)–(q). **Mọi neo trong LIMITS này đã khớp từ lúc viết** (P3' 74; median n 69, mean 48,1739; gap 5; sổ đề xuất 206/209 distinct, occ 317/336; labellag (b)/lag5 chuỗi 7; DECODE 92; W1 chuỗi 0; (A) chuỗi 0; tree-md5 neo f9643da3 lúc mở đợt — xem §2).
- **Reboot #37 #217→#218 lúc ~03:41Z, GIỮA đợt 255** (khác đợt 254 — reboot #36 giữa đợt 254): poller i1 chết sau poll #82 (0 attempt đã chạy — ngan sách 3 attempt KHÔNG bị tiêu); agent khởi động lại tay POLL_RESUME=82 POLL_INST=i3 lúc 03:42:41Z (monitor cũng chết theo reboot nên không tự khởi động lại được — bài học mới, xem (1) dưới).
- **(1) Yên #120 HỢP LỆ ở attempt1 duy nhất trên boot #218** — cửa yên đầu tiên chỉ mở được 03:56:18Z (sau reboot + sau khi replay #218 xong + blockers rút hết); attempt1 sạch ngay lần đầu (lop B 5/5, 0 spike, median 46,0); chuỗi lượt hợp lệ 1 → 2 (đề xuất).
- **(2) Replay #217 KHÔNG chạy suốt 1h48m sau boot** (T5 12 poll tay tới 03:32:21Z; T4 poll #1–#80 dpkg GIỮ 2) — gate0 của T4 bị chặn toàn bộ nửa đầu đợt (khác #216 ở 254: replay chạy ngay boot+0m56s). Replay chỉ bắt đầu ~03:40Z (dpkg 178 lúc poll #81) rồi bị reboot giết ở 889. Hệ quả: check-only fallback cũng FAIL trên bare cell (libs thiếu) — KHÔNG có đường vòng nào mở cửa yên; chỉ chờ replay/T56. Bài học đứng: khi replay không chạy, T4 KHÔNG tự chạy repair (ngoài phạm vi; apt trong đợt đo cũng vi phạm B4) — ghi nhận và chờ.
- **(3) Quét DECODE muộn bỏ sót mtime trong cửa** (T7 3 file trong D1 — tiền lệ (h)-254): file bị sửa lại sau khi cửa đóng thì mtime trôi khỏi cửa; quét càng gần lúc đóng cửa càng chính xác; birth-time (`stat -c %W`) không bị ghi đè nên vẫn xác minh được "sinh trước D1". T4 ghi nhận phát hiện đương thời của P3 thay vì bác bỏ bằng quét muộn của mình.
- **(4) Lag5 (b) đứt chuỗi ở lượt hợp lệ đầu tiên trên boot mới** (6 occ ≥+5f, 1 event, toàn skp=0) trong khi labellag (b) vẫn sạch — hai chuỗi đo hai khía cạnh khác nhau, không gộp; parent quyết chuỗi lag5 (b) 7 → 0.
- **(5) (A) ĐẠT trở lại (0 mẫu, sau 141 mẫu ở 254)** — fix bỏ setTimeout của P3 có tác dụng ở cấp đo thật (P3 §13.1 chứng minh unit trước/sau + P4 A/B 27 ✓ độc lập); chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI đề xuất).
