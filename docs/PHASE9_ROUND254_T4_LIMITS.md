# PHASE9_ROUND254_T4_LIMITS.md — T4-254: Yên #119 + Sổ đề xuất + DECODE/W1

**Đợt:** 254 = đợt thứ 62 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 06:35:51 +07 08/12/2026 (23:35:51Z 07/12/2026) trên boot #216; hạn cứng 02:35:51Z; hạn nộp sớm ~01:35:51Z. **T4 nộp cờ ~01:27Z** (poller thoát 00:40:12Z với LUOT HOP LE; hậu xử lý quét DECODE/W1 3 lần + chờ các luồng khác nộp cờ tới ~01:26Z).

**Neo đếm ADOPTED (parent-253, §14.2-253 bản parent thật, agg-253 68.196 B / `2668cb51`, ĐỢT SẠCH #34, (q) parent-253 = 41; tổng điền sẵn GIỮ 41 — T4-254 xác minh trực tiếp trên đĩa lúc 23:39Z):** r253 = 13/36/36/34; 111–253 = 1.559/4.790/4.272/4.055; 204–253 = 622/2.862/2.692/2.648; 1–253 = 2.207/10.660/7.038/7.038. P3' 73; median n 68, mean 48,2059; gap 5; sổ đề xuất 205/208 distinct, occ 313/332; labellag (b) / lag5 (b) chuỗi 6; DECODE 92; W1 chuỗi 0 (ĐỨT ở 252); (A) chuỗi 0 (ĐỨT ở 253); Marker 143; n (m) 109/126; F-218 38; ENOSPC chuỗi 116; Replay FULL chuỗi 3; E-247 11; O8 FULL PASS chuỗi 5; kẹt 86n2-P1 cộng dồn 46; OUTAGE 22; STALE 20.

**LƯU Ý VỀ NEO:** parent đóng 253 ở main chat lúc 06:17 +07 08/12 (trước khi đợt 254 mở 06:35:51 +07) — agg-253 trên đĩa lúc T4 xác minh (23:39Z) đã là bản parent thật (68.196 B / `2668cb51`, §14.2 đầy 17 bullet (a)–(q)). Mọi neo trong LIMITS này đều lấy từ §14.2-253 bản đó. Bản điền sẵn/kit mạo danh là vấn đề lặp lại trong lịch sử vòng lặp — KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác; chỉ tin agg parent thật đã xác minh trên đĩa.

## §0. Verdict đề xuất (parent quyết ở §14.2-254)

- **Yên #119: 1 LƯỢT HỢP LỆ — attempt3-0253524d (tickCost median 46,0 ms).** 3 attempt trong đợt: attempt1 exit 0 (20/20) nhưng lop B VI PHAM (B2 load1 max 5,43; B5 RAM min 233 MB) → KHÔNG hợp lệ; attempt2 exit 2, partial 4/20 pass (page wedged) → retry; attempt3 exit 0, 20/20, lop B DAT 5/5, tickCost median 46,0 ms ≤ 60 → LUOT HOP LE.
- **P3' 73 → 74** (đề xuất; verified_core n 68 → 69, mean 48,2059 → 48,1739; gap GIỮ 5 — xem §4).
- **Sổ đề xuất 205/208 → 206/209 distinct, occ 313/332 → 317/336** (đề xuất; seq mới [252]; 374/399/471 đã thấy — xem §4).
- **Labellag (b) / lag5 (b): chuỗi 6 → 7** (đề xuất; attempt3 hợp lệ: labellag (b) median 0f, max 3f, ≥5f: 0; lag5 (b) 0 occurrence ≥+5f — xem §3.3).
- **Chuỗi lượt hợp lệ liên tiếp 0 → 1 (KHỞI ĐỘNG LẠI, đề xuất)** (#118 0-valid, #119 hợp lệ — lượt hợp lệ đầu kể từ #117 ở đợt 252); **chuỗi 0-valid 1 → 0** (đề xuất).
- **W1: 3 cửa — 1 VI PHẠM (W1-1), 1 SẠCH (W1-2), 1 CÓ SỰ KIỆN (W1-3)** — xem §7.3. W1-1: P3 ghi 2 file repo-1 + 13 log suite trong cửa attempt1 (attempt1 nhiễm tải theo đó); T8 1 file birth. W1-3: P2 tạo 51 file trong hidden_files trong cửa attempt3 (P2 TỰ BÁO 1 vi phạm gate W1, §6 P2-254 — T4 corroborate độc lập); P3 1 file birth; repo-1 0; attempt3 vẫn hợp lệ. **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — có vi phạm mới nên không tăng; parent phán F-number/mức độ).
- **(A) KHÔNG ĐẠT — đề xuất theo P3-254** (marker S1 23:58:01Z = +22m10s sau mở đợt, SAU mốc 10 phút (23:45:51Z) 12m10s — KHÔNG SỚM; RMS=0 (A) 141 mẫu ở cả 6 pass — TỆ HƠN NHIỀU so với 253 (2 mẫu)); **chuỗi (A) GIỮ 0** (đề xuất — 253 đã về 0; 254 KHÔNG ĐẠT lại).
- **POSTBOOT #216 = PASS (đề xuất, CHƯA FINAL — T56-254 đồng thuận).** T4 corroborate 4 check-only PASS byte-identical 816 B / `78284d3f` (T56 poll1 + watcher check-only cùng md5).
- **POSTBOOT #215 = PASS (đề xuất FINAL — T56-254 đồng thuận; T4 không đo lại #215, chỉ ghi nhận).**
- **DECODE neo vào đợt 92 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).** S1: 0 file ngoài P3; D1: 0 file ngoài P3; G1: 1 file T2 sinh trong khe (birth 00:01:07Z, marker TẮT — T2 tự báo, parent phán). T4 tự thân 0 lần ghi trong S1/D1/G1.
- **0 vi phạm gate của T4 trong đợt** (xem §9; F-254-T4-1/2 là sự kiện của luồng khác trong cửa W1 của T4, không phải vi phạm của T4; tree-md5 KHÔNG đổi lần nào — bài học F-253-T4-1 đã áp dụng, 0 lần cập nhật chậm).

## §1. Poll — 68 poll thật, 1 instance, 0 reboot giữa đợt

- Poll #1–#68, 23:40:55Z–00:36:02Z (+ 1 poll test POLL_TEST=1 lúc 23:40:44Z, log riêng poll-test-254.log, KHÔNG tính vào 68). Instance i1 duy nhất trên boot `0253524d` (#216). **0 reboot giữa đợt** (reboot #35 #215→#216 lúc 23:34:44Z, ~67 s TRƯỚC khi mở đợt).
- i1 (#216, 68 poll): RAM min 172 / max 2.106 MB; ≥1024: 44/68; 500–1023: 22/68; <500: 2/68. load1<2: 37/68; load5<2: 25/68. blockers>0: 4 poll (#11–#14); apt>0: 8 poll đầu (replay sau reboot). lock co=5 / khong=63 (lock co = T8 giữ vite.lock port 5560, pid 21904, ticket 1-179668723878, poll #10–#14, 23:47:42–23:50:44Z). dpkg 2→1.519. gate0: T4-check-only=16, khong-dat=52 (poll chi tiết). **t5flag=chua-co suốt phiên** (T5/T56 KHÔNG tạo POSTBOOT_PASS cho #216 — gate0 của T4 chạy hoàn toàn bằng check-only dự phòng, như đợt 253).
- Toàn phiên (68 poll thật): RAM min 172 MB (poll #59, 00:27:51Z, trong D1 — poll duy nhất có RAM<200 trong phiên; poll <500 còn lại: 512 MB, 539 MB); 15/68 poll đồng thời load1<2 + load5<2 + RAM≥1024. **3 poll mở cửa** (#17, #67, #68 — cả 3 đều chạy attempt ngay). Các poll "gan-mo?" còn lại (#22–#25, #35–#36, #43–#44, #51, #56–#58) đều có gate0 khong-dat (trong DECODE hoặc pb_age>3) → KHÔNG tính (như đợt 251/252/253).
- Blocker: T8 O8 vite :5560 + MiniBrowser/WebKit (clicktest-87o8-mask-track-webkit.mjs) ở poll #11–#14 (blockers 5,5,5,1); poll #14 còn 1 vite :5554. RAM<1024 lần đầu poll #2 (23:41:40Z, 672 MB).
- gate0: T5 POSTBOOT_PASS KHÔNG bao giờ xuất hiện trong `round254-t56/` (t5flag=chua-co suốt phiên, cả 2 boot — fallback round253-t56/ cũng không có). Check-only (gate0 dự phòng của T4): chạy 5 lần, 1 lần FAIL + 4 lần PASS (xem §6), pb_age lên tới 47 trong D1 (check-only bị BỎ QUA trong cửa theo F-226-T4-14; pb_age>3 làm gate0 khong-dat suốt phần lớn D1).

## §2. Cây preview.tsx — 0 lần đổi, KHÔNG cập nhật tree-md5 (bài học F-253-T4-1 đã áp dụng)

- md5=184775a8 suốt phiên (kiểm lúc 23:40:44Z, poll test). 68/68 poll ghi tree=YES:184775a8; **0 poll MD5-KHAC**.
- **tree-md5.txt GIỮ 184775a8 — không đổi, không chậm.** T4 kiểm poll log định kỳ trong lúc chờ (00:06Z, 00:37Z) theo đúng bài học F-253-T4-1 (không chỉ đợi handoff khi poller thoát); không có lần đổi nào để cập nhật. preview.tsx mtime 21:22:07Z 07/12 (từ đợt 253), size 539.135 B — không đổi trong đợt 254.
- tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228).

## §3. Yên #119 — 3 attempt, 1 lượt hợp lệ (attempt3)

### §3.1. attempt1-0253524d — exit 0 (20/20) NHƯNG lop B VI PHAM → KHÔNG hợp lệ

- Cửa W1-1: 23:53:00–23:56:38Z (cửa mở poll #17: load1=0,69, load5=1,94, RAM=1.331 MB, gate0 T4-check-only pb_age=0). JSON 2.915.479 B (20/20 lúc 23:54:36Z); tickCost total n=516 median=55,5, p90=99,0, max=204, min=27; hau flip+2000ms n=357 median=62,0.
- Lớp B: B1 DAT (load5 cuối 2,22 ≤2,5); **B2 VI PHAM (load1 max 5,43)**; B3 DAT; B4 DAT (pgrep-x=0, dpkg delta=0); **B5 VI PHAM (RAM min 233 MB, 9 mẫu <500 MB; 56/104 mẫu <1024 MB)**. LOP-B-TONG: VI PHAM → lượt NHIỄM TẢI, retry (poller eval 23:56:58Z).
- Nguyên nhân nhiễm (ps-before/after + spike-report): P3 chạy `npx tsc --noEmit` + `run-suite254.sh` xuyên cửa attempt (đã chạy từ TRƯỚC khi cửa mở 23:53:00Z — ps-before đã thấy; gate không chặn được vì tsc không phải vite process) + T9 sampler-autotrigger.py --dry-run. Spike-report: 47 spike load1 ≥3,0, trong đó 23 spike RƠI VÀO CỬA ĐO, 20 spike vượt 4 (max 5,43 lúc 23:54:35Z). Đây cũng là cửa W1-1 bị P3 ghi file (xem §7.3/F-254-T4-1).
- (c2) attempt1 (chỉ ghi nhận — lượt KHÔNG hợp lệ, không đưa vào sổ): seq 146/151/175/198, 4/6 DAT (151 stall_truoc=1 KHÔNG DAT); c2coverage 6/6.

### §3.2. attempt2-0253524d — exit 2, partial 4/20 pass (page wedged) → retry

- Cửa W1-2: 00:33:54–00:36:00Z (cửa mở poll #67: load1=1,35, load5=1,89, RAM=1.607 MB, gate0 T4-check-only pb_age=2). JSON partial 641.736 B (4/20 pass, tickCost n=92 median=44,0).
- Nguyên nhân: PAGE-WEDGED — cả 3 fetch đều TIMEOUT 30 s sau pass 4 (writePartial blendTick n=74, c2DrawLog n=178): "CA 3 FETCH DEU TIMEOUT (sau pass) — trang wedged, vong pass se tu thoat sau khi ghi partial JSON". Classb DAT 5/5 (load1 max 1,38; RAM min 922 MB, 0 mẫu <500 MB) nhưng exit=2 → KHÔNG tính verdict (partial), retry (poller eval 00:36:02Z).
- Spike-report attempt2: 0 spike ≥3,0 (load1 max 1,38).

### §3.3. attempt3-0253524d — LUOT HOP LE (exit 0, 20/20, lop B DAT 5/5, median 46,0)

- Cửa W1-3: 00:36:02–00:39:44Z (cửa mở poll #68: load1=1,50, load5=1,61, RAM=1.719 MB, gate0 T4-check-only pb_age=3 — poll cuối cùng của phiên). JSON 3.265.705 B (20/20 lúc 00:37:41Z); run-attempt exit=0; poller tuyên bố LUOT HOP LE 00:40:12Z, thoát exit 0.
- tickCost total n=604 median=46,0, p90=71,0, max=126, min=28; hau flip+2000ms n=438 median=46,0. Lớp B DAT 5/5: B1 (load5 cuối 1,69); B2 (load1 max 2,88); B3 (không reboot); B4 (pgrep-x=0, dpkg delta=0); B5 (RAM min 621 MB, 0 mẫu <500 MB; 67/100 mẫu <1024 MB — cảnh báo, không vi phạm). Spike-report: 0 spike ≥3,0.
- Per-pass (20 pass): median 38,0–56,5; load1 mean/pass 1,78–2,80; RAM mean/pass 642–1.094 MB (giảm dần theo pass). Tương quan median~load1 r=0,06; median~RAM r=0,03 (chỉ mô tả).
- (c2) 4/4 COVERED: seq 252 (tBlend=45931, delta +27 ms), 374 (63959, −28 ms), 399 (67547, −20 ms), 471 (78733, +41 ms); blendTick hau-flip 357/357 trong ±500 ms của log (100,0%). P1 DUNG (4/4, p=0,000252451); P3-A1 DUNG (p=0,00230451); P7 DUNG (làm yếu desync; log thừa ~100 ms); P3' DAT 4/4 (stall_truoc 2/5/7/7). F6' DONG — skipLatest pixel-verified trên WebKit (nhãn 100,0%, pixel-verified 100,0%; nTick=64).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms), p90=1f (43 ms), max=3f (100 ms), min=−1f, ≥5f: 0; (b) |M|==1 median=0f, max=3f, ≥5f: 0; (c) 0; (c2) 0. Labellag skippedLatest=0 (đối chứng): (c2) 4, lag 1f — chính là 4 seq [252, 374, 399, 471].
- Lag5: (b) lag≥+5f: 0 occurrence; event (cùng M, tBlend cách <1000 ms): 0. Flip wallMs=27457 (afterPass=5).

## §4. Sổ đề xuất + median chain (1 lượt mới — attempt3)

- Median chain (223 attempt quét, 58 hợp lệ theo luật chặt — +3 attempt / +1 hợp lệ so với 252): verified_core n GIỮ 68 → **69**, mean 48,2059 → **48,1739**, min 39,0, max 60,0, over60 0. **P3' 73 → 74 đề xuất; gap GIỮ 5** (74−69=5). Script build-median-chain-254.py: attempt1 invalid (lopB), attempt2 invalid (exit=2), attempt3 valid (hop-le, median 46,0). Ledger xcheck: khop=10/47, null/thieu=35, lech=2 (lệch cũ, không phải của đợt 254 — xem median-chain-254-run-out.txt).
- Danh sách 0 lượt hợp lệ (139–254) vẫn 58 đợt (thêm 253 ở đợt trước; 254 KHÔNG còn trong danh sách — attempt3 hợp lệ): 139–144, 146, 147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194, 196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232, 234, 237–239, 241, 243, 245, 246, 249, 250, 253.
- Distinct-seq (chỉ lượt HỢP LỆ — attempt3; attempt1 KHÔNG đưa vào sổ): luot nay 4/4 DAT — seq [252, 374, 399, 471], stall {252:2, 374:5, 399:7, 471:7}; seq MỚI: DAT [252], tổng [252]; đã thấy: [374, 399, 471]. **Sổ đề xuất 205/208 → 206/209 distinct, occ 313/332 → 317/336** (cơ sở dot 252 — 253 không có lượt hợp lệ nên sổ giữ nguyên; ledger mới distinct-seq-ledger-254-proposed.json).
- Labellag (b) / lag5 (b): chuỗi 6 → 7 đề xuất (cả hai; attempt3 hợp lệ và sạch — xem §3.3).

## §5. Lớp B + spike (3 attempt)

- Attempt1: 47 spike load1 ≥3,0 (23 trong cửa đo, 20 vượt 4 — B2 vi phạm); load1 max 5,43.
- Attempt2: 0 spike (load1 max 1,38).
- Attempt3: 0 spike (load1 max 2,88).
- RAM-min theo poller T4 (không phải RAM-min chính thức của T5/T9): min 172 MB (poll #59, 00:27:51Z, trong D1 — poll duy nhất có RAM<200 trong phiên); 2/68 poll RAM<500.

## §6. Boot / POSTBOOT / Replay / pin

- Boot #216 (btime 1796686484 = 23:34:44Z, reboot lần 35, ~67 s TRƯỚC khi mở đợt; boot_id `0253524d-e2a3-45bd-ae99-398d9197a91c`). Còn sống lúc T4 nộp cờ. **0 reboot giữa đợt 254** (khác đợt 253 — reboot #34 giữa đợt).
- POSTBOOT #216 = PASS (đề xuất, CHƯA FINAL): T56 poll0 FAIL boot+4m41s (1.146 B / `8209fbd4`, bare cell) → poll1 PASS boot+57m16s (816 B / `78284d3f`) + watcher check-only byte-identical. **T4 corroborate: 5 check-only, 1 FAIL + 4 PASS** — #8 (23:46:10Z, 869 B / `4503e732`, FAIL — trong lúc replay) rồi #9, #13, #17, #65 (tất cả 816 B / `78284d3f`, PASS, byte-identical T56 poll1 + watcher check-only). Poll #65 là check-only cuối (00:32:23Z, sau D1 đóng). T5/T56 KHÔNG tạo file POSTBOOT_PASS (t5flag=chua-co suốt phiên) — gate0 của T4 chạy hoàn toàn bằng check-only dự phòng.
- POSTBOOT #215: FAIL → PASS (đề xuất FINAL — T56-254 đồng thuận; T4 không đo lại #215).
- Replay/pin: T5-254 PHÁN FINAL — Replay #215 = FULL (dpkg 1.519 dòng md5 `310eb5f5`, REPLAY_DONE 21:47:25Z; chuỗi FULL 3 → 4); pin-cuối #215: T5 KĐDK (GHIM-leaning) vs T9 GHIM — HAI ĐỀ XUẤT KHÁC NHAU, parent quyết FINAL; E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11 (T5+T9 đồng thuận); Replay #216 xong boot+12m08s (bracket T56 (boot+0m56s, boot+12m08s]) → T5-255, T5-254 không phán. ENOSPC #215 → T2-255 (T9: 2 điểm relaunch-253=0 + mid-253=23; close-253 KHÔNG ĐO ĐƯỢC — driver đóng băng).
- T4: dpkg 2→1.519 (#216, replay chạy trong 8 poll đầu: apt>0 ở 8 poll i1).

## §7. DECODE + W1 + (A)

### §7.1. (A) — KHÔNG ĐẠT (đề xuất theo P3-254; T4 corroborate mốc thời gian)

- P3 mở DECODE đầu (smoke) 23:58:01Z = +22m10s sau mở đợt, sau mốc 10 phút (23:45:51Z) 12m10s — KHÔNG SỚM. P3-254 §1/§10.7 xác nhận; T56-254 đồng thuận mốc 23:58:01Z.
- Poller T4 quan sát độc lập: DECODE-WINDOW-MO 23:58:29Z (mở giữa poll #19 23:57:44Z flag=0 và poll #20 23:58:29Z flag=1) — khớp marker 23:58:01Z (nằm trong khoảng 45 s giữa 2 poll). DECODE-WINDOW-DONG episode 1: 00:01:29Z (đóng giữa poll #23 00:00:44Z flag=1 và poll #24 00:01:29Z flag=0; ~180 s theo poll) — khớp smoke exit=0 00:00:57Z. Episode 2: MO 00:02:15Z (giữa poll #24 flag=0 và poll #25 flag=1) — khớp marker D1 00:02:13Z; DONG 00:31:38Z (giữa poll #63 00:30:53Z flag=1 và poll #64 00:31:38Z flag=0; ~1763 s theo poll) — khớp GO 00:31:18Z (T5-254 cũng ghi D1 đóng 00:31:18Z).
- RMS=0 (A) 141 mẫu ở cả 6 pass (P3-254 §10.7 — T4 không đo lại, chỉ ghi nhận phán của P3) → (A) KHÔNG ĐẠT, TỆ HƠN NHIỀU so với 253 (2 mẫu); chuỗi vào đợt 0 — parent quyết (nếu KHÔNG ĐẠT lại: GIỮ 0).

### §7.2. DECODE — quét độc lập 2 lần, khớp từng số (CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- Cửa thật (P3-254 §13.1 + T56-254 đồng thuận): S1 smoke [23:58:01Z, 00:00:57Z] (exit=0, records 4.892); khe G1 76 s (00:00:57–00:02:13Z); D1 driver [00:02:13Z, 00:31:18Z] (marker GO 00:31:18Z; 5/5 OK).
- Quét lần 1 (`scan-windows-254.py`): tổng file quét mtime=388.591 / birth=388.591. Quét lần 2 (`scan-windows-254-outer.py`, viết mới độc lập): mtime=388.599 / birth=388.599 (8 file mới sinh giữa 2 lần quét — file output của lần quét 1 + file các luồng đang viết). **S1/D1/G1 khớp từng số giữa 2 lần quét.**
- **S1 [23:58:01–00:00:57Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round254-t4)=1: P3 `round254-p3/audio-probe-254-longA-300s-gop300-720p-smoke.json`. birth-time=2 (cả hai P3: `probe-254-longA-normal-smoke.log`, smoke json). **Ngoài P3: 0 file.**
- **D1 [00:02:13–00:31:18Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round254-t4)=10 — TẤT CẢ của P3 (early-rate254.log, probe-254-longA-normal-long.log, audio-probe-254-longA-normal-long.json, probe-254-longA-normal-a/b/c.log + json, audio-probe-254-normal-d.json). birth-time=11 (tất cả P3). **0 sự kiện ngoài P3.**
- **G1-khe [00:00:57–00:02:13Z]:** mtime repo-1=0; hidden_files (trừ round254-t4)=3 (cả ba P3: probe-254-longA-normal-smoke.log, early-rate-watcher254-nohup.out, driver-254-nohup.out); birth-time=4 (3 P3 + **1 T2: `round254-t2/blind254-hidden_files.txt`, birth 00:01:07Z, mtime 00:32:29Z — marker TẮT trong khe**; T2 tự báo §8/§11 T2-254, parent phán).
- **T4 tự thân: 0 lần ghi trong S1, 0 lần ghi trong D1, 0 lần ghi trong G1** (find -newermt trên `round254-t4/` — cả ba đều 0; poller chỉ đệm log trong bộ nhớ khi marker bật, xả sau khi marker sạch — F-227-T4-2).
- Đối chiếu với quét của P3-254 §13: P3 ghi "S1: 0 file; G1: 1 file T2 (birth 00:01:07Z, mtime 00:32:29Z); D1: 0 file; repo-1 0; dist 0 đổi" — quét độc lập của T4 KHỚP từng nhóm (S1 0 ngoài P3; D1 0 ngoài P3; G1 1 file T2 birth trong khe; repo-1 0 cả 3 cửa; dist 0 đổi). T2-254 §8 đồng thuận (T2 tự thân 1 lần ghi trong G1, 0 lần ghi trong S1/D1). T56-254: watcher bỏ qua 83 dòng poll trong 4 cửa (8 + 6 + 58 + 11).
- T4 CHỈ GHI NHẬN — parent/T10 phán có tính là vi phạm DECODE hay không. Neo DECODE vào đợt 254 là 92 (parent-253).

### §7.3. W1 — 3 cửa, 1 VI PHẠM (W1-1) + 1 CÓ SỰ KIỆN (W1-3)

- **W1-1 attempt1 [23:53:00–23:56:38Z] rc=0 — VI PHẠM:** mtime repo-1=2 (P3: `apps/web/src/lib/reverseAudio.ts` mtime 23:53:55Z + `apps/web/src/lib/reverseAudio254P3.test.ts` mtime 23:54:47Z — cả hai đều trong cửa); hidden_files (trừ round254-t4)=13 (P3 suite254: reverseAudio*.test.log, mtime 23:55:13–23:55:14Z); birth-time=12 (1 T8 `round254-t8/smoke/selfcheck-postboot-254t8-boot0253524d.txt` birth 23:53:50Z + 11 file T4). P3 chạy tsc + run-suite254.sh xuyên cửa (ps-before đã thấy từ trước khi cửa mở). **Hậu quả trực tiếp: attempt1 nhiễm tải (B2/B5 vi phạm) → lượt KHÔNG hợp lệ.** Parent phán F-number/mức độ (xem F-254-T4-1).
- **W1-2 attempt2 [00:33:54–00:36:00Z] rc=2 — SẠCH:** mtime repo-1=0 (trừ dist=0); hidden_files (trừ round254-t4)=0; birth-time=10 (tất cả T4). 0 sự kiện ngoài T4.
- **W1-3 attempt3 [00:36:02–00:39:44Z] rc=0 — CÓ SỰ KIỆN (hidden_files, repo-1 0):** mtime repo-1=0 (trừ dist=0); hidden_files (trừ round254-t4)=51 — TẤT CẢ P2/P2-postfix (media + script, tạo mới lúc 00:37:18Z, mtime+birth trong cửa); birth-time=72 (56 P2/P2-postfix + 1 P3 `round254-p3/analysis254.log` birth 00:38:53Z + 15 file T4 — trong đó 5 file analyzer của attempt2 sinh đúng giây biên 00:36:02Z, xem §9). **P2 TỰ BÁO 1 vi phạm gate W1 (§6 P2-254) — T4 corroborate độc lập bằng quét W1 này.** Hậu quả: KHÔNG CÓ (repo-1 0; attempt3 vẫn hợp lệ, lop B DAT 5/5, 0 spike). Parent phán mức độ (xem F-254-T4-2).
- Chuỗi W1 vào đợt 0 — parent quyết (có vi phạm W1-1 nên chuỗi GIỮ 0; W1-2 sạch nhưng chuỗi tính theo đợt, không tăng giữa đợt).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~01:27Z; P1, P4, T8 CHƯA nộp)

- **P1-254:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **P2-254** (44.816 B): **fix trễ gain τ 30 → 5 ms — trễ fit 62 → ~37,5 ms, fit 8/8 run**; volkey A 7/8 (run 5 VƯỢT 0,318 dB — nhiễu pha lấy mẫu rAF, KHÔNG phải hồi quy sản phẩm; F-250-P2-1: parent phán ĐÓNG hay GIỮ MỞ); **tone 0/56 ĐẠT** (max 0,047098 dB; chuỗi 8 → 9); VID 0/28 ĐẠT (max 0,044791 dB); **cửa sổ đầu vid 4/4 SẠCH lần 2 liên tiếp** (max 0,019696 dB); volkey B: W1 cũ 2/4, **W1' 4/4 ĐẠT** (max 0,0317 dB; chuỗi 22 run ≤0,0315 ĐỨT ở run 3 — hơn 0,0002 dB); **đồng hồ CHƯA ĐỦ ĐIỀU KIỆN PHÁN** (warmup ≥300, q4–q7 4/4, nhưng load1 không ghi được); postfix mix dị thường start_time tái diễn 1/2 (lần này phía FLAT); **P2 tự báo 1 vi phạm gate W1 (§6)** — T4 corroborate ở §7.3.
- **P3-254** (33.444 B): **(A) KHÔNG ĐẠT** (RMS=0 141 mẫu ở cả 6 pass — hồi quy nặng so với 253: 2 mẫu); Smoke S1 [23:58:01Z, 00:00:57Z] exit=0 (records 4.892); Driver D1 [00:02:13Z, 00:31:18Z] 5/5 OK; G1 76 s; suite 145/145 PASS; bundle `D4T4KpUj`; quét DECODE §13 khớp T4 từng nhóm (xem §7.2).
- **P4-254:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **T01-254** (38.221 B): #216 survey 12/12; **GAP §181 ĐÃ APPEND 23:43Z** (2.050.701 B / `9937b115`); **Marker đề xuất 143 → 144 (chỉ +#216)**; #215 KHÔNG cộng (chỉ 2/12 điểm); STALE GIỮ 20; POSTBOOT #215 FAIL → PASS (FINAL-eligible → T56-254); Replay #215 chạy và xong.
- **T2-254** (37.469 B): (m) **#215 = 1 — PHÁN FINAL** (triple eids 14055/14056/14057 @21:39:31,879180/.035139/.148985Z, run 5d8d1aaa, legs 55,879/56,035/56,149 ms); **n (m) 109/126 → 110/127 (đề xuất)**; ENOSPC **#214 = UNDETERMINED — FINAL** (chuỗi 116 → 117; tập 61 → 62; liên tiếp 51 → 52); (m) #56 attempt 93 +0 (tổng GIỮ 222, VẪN CONDITIONAL lần 32); Blind #93 không lỗ mới; EPERM #169 TẮT lần 33; Evidence #116 0/6; Hole #49 0 lỗ mới; CA #85 KHÔNG TÍNH; F-218 GIỮ 38; (c2) GIỮ 11; OUTAGE KHÔNG MỚI (tổng GIỮ 22); DECODE: T2 tự thân 1 lần ghi trong G1 (parent phán).
- **T5-254** (32.668 B, nộp ~00:41Z): Replay **#215 = FULL — PHÁN FINAL** (chuỗi FULL 3 → 4); Pin-cuối **#215 = KĐDK (GHIM-leaning) — ĐỀ XUẤT**; **E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11**; Fold GIỮ #17; libevent KHÔNG ĐẾM ĐƯỢC lần 40, GIỮ 38; B2 #63 (253) = 563 spike; Live-check #71 (253) = KHÔNG ĐẠT; RAM-min 253 = 290.404/320.768 kB — KHÔNG kỷ lục; cell đóng băng lần 2 ~23:25:36Z trên #215; T5 tự báo 0 vi phạm DECODE/W1.
- **T56-254** (29.729 B, nộp ~00:51Z): POSTBOOT #215 = PASS (đề xuất FINAL); POSTBOOT #216 = PASS (đề xuất, CHƯA FINAL; poll0 FAIL boot+4m41s 1.146 B / `8209fbd4` → poll1 PASS boot+57m16s 816 B / `78284d3f`); Prune 123: 0 ứng viên, 0 xóa, queue 61 → 61, tồn đọng GIỮ 35; STALE 20 → 20 GIỮ; 1 cửa DECODE + 3 cửa W1 quan sát được; 0 vi phạm gate của T56; ENOSPC #216: 5 → 31 lần (tới 00:36:49Z); lists 71 = chuẩn mới sau replay.
- **T7-254** (44.740 B, nộp ~00:32Z): CA #85 KHÔNG TÍNH (parent quyết); **CA #86 (run 88536d4e) CHƯA PHÁN → T7-255**; F-218 37 → 38 (case #38 = 5d8d1aaa, ADOPTED ở (c)-253); (c2) GIỮ 11; OUTAGE KHÔNG MỚI (gap max 1.799,844 s; tổng GIỮ 22); **PHÁT HIỆN MỚI — backfill claimed 3 run (356a3fa1/add274a7/99f456df) BỊ REVERT về NULL** → phantom 21 trở lại (was 18); sub-60 28 → 26 run.
- **T8-254:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có (O8 FULL PASS / harness 84l10/85m4/86n2, POSTBOOT #216 → T8-255 nếu chưa nộp).
- **T9-254** (38.929 B): Pin-cuối **#215 = GHIM — ĐỀ XUẤT** (khác T5 KĐDK — parent quyết FINAL); E-247 KHÔNG ghìm mới, tổng GIỮ 11 (sát ngưỡng nhất từ trước: 16 mẫu CEIL/sampler; parent xem xét cửa sổ 22:50–23:10Z có tính ghìm #12 không); RAM-min 253 = 290.404/320.768 kB; B2 #63 (253) = 563; Live #71 (253) = KHÔNG ĐẠT; ENOSPC close-253 KHÔNG ĐO ĐƯỢC (driver đóng băng); ENOSPC #215 từ 2 điểm (relaunch 0 + mid 23) → T2-255; RAM-min 254 (frozen) = 163.772/156.960 kB; B2 #64 (254, frozen) = 296; Live #72 (254, frozen) = KHÔNG ĐẠT; ENOSPC mid-254 01:10:12Z (#216) = 53 (headroom 2).
- **(q) đề xuất: T10-254 = 42, parent-254 = 43** (parent-253 = 41; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-254)

- **F-254-T4-1 (mới — W1-1, P3 + T8):** P3 ghi 2 file repo-1 (`reverseAudio.ts` 23:53:55Z, `reverseAudio254P3.test.ts` 23:54:47Z) + 13 log suite (23:55:13–23:55:14Z) trong cửa W1-1 (attempt1, 23:53:00–23:56:38Z); T8 1 file birth (`selfcheck-postboot-254t8-boot0253524d.txt` 23:53:50Z). Hậu quả: attempt1 NHIỄM TẢI (B2 load1 max 5,43 + B5 RAM min 233 MB; 47 spike, 20 vượt 4) → lượt KHÔNG hợp lệ, phải retry. P3 suite chạy xuyên cửa (tsc + run-suite254.sh đã chạy từ trước khi cửa mở — gate không chặn được vì tsc không phải vite process). Parent phán mức độ/F-number cho P3 (và T8 nếu tính).
- **F-254-T4-2 (mới — W1-3, P2 + P3):** P2 tạo 51 file trong hidden_files trong cửa W1-3 (attempt3, 00:36:02–00:39:44Z; tạo mới lúc 00:37:18Z) + P3 1 file birth (`analysis254.log` 00:38:53Z). Hậu quả: KHÔNG CÓ (repo-1 0; attempt3 vẫn hợp lệ, lop B DAT 5/5, 0 spike). P2 TỰ BÁO 1 vi phạm gate W1 (§6 P2-254) — T4 corroborate độc lập. Parent phán mức độ.
- F-253-T4-1 (cập nhật tree-md5 chậm): KHÔNG tái diễn — tree 0 lần đổi trong đợt; T4 kiểm poll log định kỳ (00:06Z, 00:37Z) theo bài học, không chờ handoff.
- F-252-T4-1 (analyzer trong W1): KHÔNG tái diễn — analyzer chạy NGOÀI cửa attempt (quyết (p)-179); 5 file analyzer của attempt2 sinh đúng giây biên 00:36:02Z (giây W1-3 mở) — file của chính T4 trong thư mục T4, xử lý hậu-attempt, không tính vi phạm.
- F-250-T4-16 (cập nhật tree-md5 chậm): KHÔNG tái diễn (xem §2).
- F-245-T4-14 (lỗi date): KHÔNG tái diễn.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không gán F-number cho các sự kiện của luồng khác (G1 1 file T2 — parent phán; T2 đã tự báo).
- 0 vi phạm gate của T4 trong đợt (gate254.sh CLEAR 6/6 trước mọi lần ghi tay — lần cuối 01:26:04Z trước khi viết LIMITS này; poller port-bound waiter F-227-T4-2 giữ log trong bộ nhớ khi marker bật; T4 tự thân 0 lần ghi trong S1/D1/G1).

## §10. Trạng thái nộp cờ

- T4-254 nộp: `docs/PHASE9_ROUND254_T4_LIMITS.md` + `.done` 0 B; paths stage tại `~/workspace/repo-1-push/paths-loop/phase9-round254-t4.txt` (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (10/13): P2, P3, T01, T2, T4, T5, T56, T7, T9. Chưa nộp: P1, P4, T8 (+ T10 closer).
- Poller T4-254 đã thoát có verdict LUOT HOP LE 00:40:12Z (exit 0); monitor đã thoát cùng lúc (thấy verdict "LUOT HOP LE", không khởi động lại — F-246-T4-20). Không còn tiến trình T4 nào chạy.
- Chờ push 204–253 = 622 batch / 2.862 entry / 2.692 đường dẫn / 2.648 file mới + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết). Cộng đợt 254 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO — parent ĐÃ ĐÓNG 253 TRƯỚC KHI ĐỢT 254 MỞ

- Agg-253 xác minh trên đĩa lúc 23:39Z: `docs/PHASE9_ROUND253_LIMITS.md` 68.196 B / md5 `2668cb51`, ĐỢT SẠCH #34, (q) parent-253 = 41, §14.2 đầy 17 bullet (a)–(q). **Mọi neo trong LIMITS này đã khớp từ lúc viết** (P3' 73; median n 68, mean 48,2059; gap 5; sổ đề xuất 205/208 distinct, occ 313/332; labellag (b)/lag5 chuỗi 6; DECODE 92; W1 chuỗi 0; (A) chuỗi 0; tree-md5 neo 184775a8 — xem §2).
- **Reboot #35 #215→#216 lúc 23:34:44Z, ~67 s TRƯỚC khi mở đợt** (không giữa đợt 254 — khác đợt 253, reboot #34 giữa đợt): poller 1 instance duy nhất (i1), 68 poll, 0 lần hồi sinh, 0 khung chết.
- **(1) Yên #119 HỢP LỆ ở attempt3 sau 2 attempt hỏng** (attempt1 nhiễm tải do P3 suite trong W1-1; attempt2 page wedged) — lượt hợp lệ đầu kể từ #117 (đợt 252); chuỗi 0-valid 1 → 0 (đề xuất).
- **(2) W1-1 vi phạm của P3 là nguyên nhân trực tiếp khiến attempt1 không hợp lệ** — P3 suite (tsc + run-suite254.sh) chạy xuyên cửa yên, đã chạy từ trước khi cửa mở 23:53:00Z; gate không chặn được vì tsc không phải vite process (blockers chỉ đếm vite/WebKit). Tiền lệ: đợt 252 T4 cũng từng bị nhiễm do luồng khác chạy trong cửa — bài học đứng là gate chỉ chặn được process vite, không chặn được tsc/suite của luồng khác.
- **(3) Dị thường dpkg.log trên #216** (cùng mẫu #215 ở đợt 253): dpkg_lines leo 2 → 1.519 qua ~8 poll đầu sau reboot (apt replay) rồi GIỮ 1.519 tới hết phiên; T4 không suy diễn nguyên nhân ngoài replay (T56 bracket (boot+0m56s, boot+12m08s]).
- **(4) Lệ W1/DECODE tách biệt** (quyết (i)-251): vi phạm W1 (nếu có) KHÔNG làm đứt chuỗi DECODE — khác cửa, khác lệ. Áp dụng cho 254: quét DECODE §7.2 và quét W1 §7.3 là hai phán xét độc lập; DECODE 0 sự kiện ngoài P3 trong S1/D1, W1 có vi phạm W1-1 — hai kết luận không kéo theo nhau.
