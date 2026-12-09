# PHASE9 ROUND 263 — T4 LIMITS (yên #128 + W1 + DECODE đối chiếu)

- Luồng: T4 — yên #128 (1 attempt, 1 lượt hợp lệ ngay attempt đầu), W1 (1 cửa SẠCH), DECODE đối chiếu ×2.
- Đợt 263 mở 02:35:51Z 09/12/2026 (09:35:51 +07 09/12), hạn cứng 05:35:51Z 09/12/2026, hạn nộp sớm ~04:35:51Z.
- Boot: #234 (btime 1796781794 = 02:03:14Z, boot_id 1590cd9a-6ab3-4870-b090-83fc54fbc5d7; reboot #53 trước đợt 32m37s — T01-263 xác minh độc lập 12/12; parent CHƯA phán #53). **KHÔNG reboot giữa đợt** (81 poll, 1 boot_id duy nhất).
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-t4/` (tái dùng kit 262 + sed 262→263 + sửa tay, xem §12).
- Neo parent (§14.2-262, agg 58.449 B / md5 `b89f5c74`, ĐỢT SẠCH #43, (q) parent-262 = 59): yên #127 1 lượt hợp lệ, chuỗi lượt hợp lệ 3, P3' 80; sổ 218/221 distinct, occ 343/362, valid_rounds_p3 77; median chain verified_core n 75, mean 48,24, gap 5; DECODE 129; W1-262 1 sự kiện (F-262-T4-1, parent phán TÍNH), chuỗi 0-vi-phạm GIỮ 0; (A) KHÔNG ĐẠT, chuỗi (A) 0; sampler v2 KHÔNG CHẠY, chuỗi BẬT 0; labellag (b) GIỮ 10.
- **P3-263 LIMITS ĐÃ NỘP 03:38Z (54.232 B / md5 `6ac6b514`, .done có).** §7 dùng cửa thật theo P3-263 §13.1 (S1/G1/D1); T4 quét đối chiếu ×2 với cửa thật đó. Các luồng P1/P2/P4/T2/T5/T56/T8/T9-263 chưa nộp lúc T4 đóng (chỉ T01/T1/T7/P3 đã nộp).
- Nợ kit 263: không có nợ mới từ 262 (BOOT-DOI đã trả ở 262; monitor plain nohup đã dùng — xem §12).

## §0. Verdict

- **YÊN #128 — 1 LƯỢT HỢP LỆ (attempt1-1590cd9a, boot #234, hợp lệ ngay attempt đầu — khác 262 cần 2 attempt).** Đề xuất (parent quyết): **chuỗi lượt hợp lệ 3 → 4; chuỗi 0-valid GIỮ 0; P3' 80 → 81**.
- **SỔ + MEDIAN:** sổ **218/221 distinct GIỮ** (không có seq DAT mới — 155, 424 đã có), occ **343/362 → 345/364**, valid_rounds_p3 **77 → 78**. Median chain verified_core **n 75 → 76, mean 48,24 → 48,2763**, min 39,0, max 60,0, over60 0, claimed 81, **gap GIỮ 5**.
- **W1 — 1 CỬA SẠCH, 0 SỰ KIỆN, KHÔNG có F-263-T4-* mới.** Chuỗi 0-vi-phạm đề xuất **GIỮ 0**.
- **DECODE — T4 quét đối chiếu ×2 KHỚP VỀ NHÓM mọi cửa thật của P3-263 §13.1:** S1 = P3 (0 nhóm mới); G1 = P3 (0 F theo tiền lệ); D1 = P3 + T9 (1 F: T9 qua D1, mtime 03:25:03Z); repo-1 = 0 file trong S1/G1/D1. Đề xuất (parent quyết): **DECODE 129 → 130** (1 F: T9 qua D1).
- **(A) KHÔNG ĐẠT** (P3-263 §13.1): 1 mẫu RMS=0 ở pass a (idx 640, khoang đói 3.046,9 ms ở ph 290,3 — lớn nhất từng ghi ở P3); 0 chuỗi ≥3; chuỗi (A) đề xuất **GIỮ 0**. Marker S1 SỚM 28 s (02:45:23Z = +9m32s).
- **Sampler v2 KHÔNG CHẠY** (early-rate long+a 0/15 = 0,0% ≤ 15%); chuỗi BẬT đề xuất **GIỮ 0**.
- **REBOOT #53** xảy ra TRƯỚC khi đợt mở (02:03:14Z, trong lượt parent đóng 262) — T4 chỉ xác minh boot #234 sống suốt đợt, KHÔNG phán #53 (T01/T2/parent).
- **T5 flag xuất hiện lúc poll #80 (03:40:04Z); T4 check-only PASS lần đầu ở poll #81 (03:40:49Z)** — gate mở ngay poll đó (15m38s sau GO).
- **tree-md5.txt CẬP NHẬT 1d0e6d8b → e0171c6f** (P1-263 sửa preview.tsx 02:42:42Z, ARM F — xem §2/§12).

## §1. Poll — 81 poll, 1 boot, 1 instance poller

### §1.1 Tổng quan

- Poller **i1**: poll #1–81 trên #234 (02:40:31Z–03:40:49Z). **Không resume** (không reboot giữa đợt — PREV_BOOTID không đổi lần nào).
- Monitor (plain nohup, pid 22000, theo bài học 262): **không phải khởi động lại poller lần nào**; cả poller và monitor đều thoát sau verdict (LUOT HOP LE).
- File `poll-t4.log` trong kit: 81 poll + 2 dòng DECODE-WINDOW (xem §1.3).

### §1.2 Số liệu theo giai đoạn

| Giai đoạn | Poll | Khung giờ | load1 | load5 | RAM min | RAM<1024 | blockers>0 | lock co | apt>0 | gate0 T5 | tree YES | decode-flag=1 |
|-----------|------|-----------|-------|-------|---------|-----------|------------|---------|-------|----------|----------|---------------|
| Trước DECODE | #1–7 (7) | 02:40:31Z–02:45:03Z | 2,25–6,42 (max #2) | 1,24–3,76 | 673 MB (#2) | 2/7 | 0/7 | 0/7 | 0/7 | 0/7 | 3/7 (md5 cũ 1d0e6d8b) | 0/7 |
| Trong DECODE | #8–60 (53) | 02:45:48Z–03:25:00Z | 0,56–8,87 (max #10) | 1,24–5,62 | 325 MB | 30/53 | 0/53 | 0/53 | 0/53 | 0/53 | 0/53 (MD5-KHAC) | 53/53 |
| Sau GO | #61–81 (21) | 03:25:45Z–03:40:49Z | 0,51–2,11 | 1,24–3,02 | 646 MB | 6/21 | 0/21 | 0/21 | 4/21 (replay đang cài) | 2/21 (#80, #81) | 16/21 (md5 mới e0171c6f) | 0/21 |

- Toàn đợt: load1 0,51–8,87; load5 1,24–5,62; RAM min 325 MB (trong DECODE), max 2.401 MB; RAM<1024 38/81; blockers 0/81; lock co 0/81; apt>0 4/81.
- dpkg_lines: 2 → **889** (nhảy 2→889 giữa poll #78 03:38:33Z và poll #79 03:39:18Z — replay bắt đầu cài; trước đó đứng yên 2 dòng từ lúc mở đợt).
- tree: MD5-KHAC 62 / YES 19 — YES = 3 poll đầu (md5 cũ 1d0e6d8b, trước khi P1 sửa preview.tsx 02:42:42Z) + 16 poll cuối (md5 mới e0171c6f, sau khi T4 cập nhật tree-md5.txt 03:29:11Z).
- Check-only postboot (PB): poll #61/#65/#69/#73/#77 **exit 1** (thiếu lib/GST/apt — replay chưa cài xong); poll #81 **exit 0** — lần PASS đầu tiên, pb_age=0, gate0=T5. Giữa #8–#60 check-only bị bỏ qua vì DECODE đang đo (decode-flag=1, theo thiết kế); trước 02:45:51Z bị bỏ qua vì khe tách-pha P2.
- T5 flag: `chua-co` 79 poll; **PASS từ poll #80 (03:40:04Z)** — cờ `POSTBOOT_PASS-1590cd9a` của T56 (1.489 B, ghi 03:39:49Z).
- Gate mở duy nhất ở **poll #81 (03:40:49Z)** — 15m38s sau GO (03:25:11Z).

### §1.3 DECODE-WINDOW theo poller

```
DECODE-WINDOW-MO 2026-12-09T02:45:48Z (mo giua 2026-12-09T02:45:03Z poll #7 flag=0 va 2026-12-09T02:45:48Z poll #8 flag=1)
DECODE-WINDOW-DONG 2026-12-09T02:45:48Z..2026-12-09T03:25:45Z (dong giua 2026-12-09T03:25:00Z poll #60 flag=1 va 2026-12-09T03:25:45Z poll #61 flag=0; dai ~2397s theo poll)
```

- Cửa thật theo P3: S1 bắt đầu 02:45:23Z — poller MO muộn 25 s (poll 45 s); GO 03:25:11Z — poller DONG muộn 34 s (poll #61 03:25:45Z). Sai số do chu kỳ poll, không ảnh hưởng verdict.
- Poll-t4.log dừng ở poll #7 trong DECODE (poller đệm log vào bộ nhớ theo F-227-T4-2, không ghi file khi marker DECODE-MEASURING hiện) và flush đủ 53 poll sau GO — thiết kế đúng, không mất log.

## §2. preview.tsx + dist bundle

- `apps/web/src/preview.tsx` md5 **`e0171c6f`** (đổi từ `1d0e6d8b` lúc **02:42:42Z**): dòng 5723 ghi `Đợt 263 P1 — ARM F (STABILIZE_CENTER_SMOOTHING)` — **P1-263 sửa** (cùng chùm: `lib/stabilizePreview.ts` đổi 02:42:29Z, test `stabilizePreview263P1.test.ts` sinh 02:43:05Z). T4 cập nhật `tree-md5.txt` 1d0e6d8b → e0171c6f lúc **03:29:11Z** sau gate CLEAR (xem §12): file ổn định từ 02:42:42Z, **không có sửa nào trong src sau 03:00Z**; tree YES 16/16 poll cuối.
- dist bundle **`index-kGV2iAMw.js` md5 `ca7c2bf1`**, 1.812.403 B — **GIỐNG Y HỆT đợt 261/262, KHÔNG flip**. Dist build duy nhất 02:42:29Z (P3, trước S1 — P3-263 §13.3); bundleBefore==bundleAfter trong 6/6 JSON. Lưu ý: dist build 02:42:29Z TRƯỚC khi P1 sửa preview.tsx 02:42:42Z — bundle build từ preview.tsx cũ (1d0e6d8b); P1 không rebuild dist sau sửa (đúng quy trình: P1 đo trên build của P3).

## §3. Yên #128 — 1 lượt hợp lệ (attempt1-1590cd9a)

### §3.1 Một attempt duy nhất (ngân sách 1/3)

| Attempt | Cửa mở (poll) | Sampler-start | Done | Exit | 20/20 | Class B | RAM min | load1_max | dpkg delta | Kết luận |
|---------|---------------|---------------|------|------|-------|---------|---------|-----------|------------|----------|
| attempt1-1590cd9a | poll #81 03:40:49Z | 03:40:51Z | 03:44:25Z | 0 | 20/20 | **ĐẠT 5/5** | 1.389 MB | 3,52 | 0 | **LƯỢT HỢP LỆ** |

- Attempt1: RAM min 1.389 MB; load1_max 3,52 (B2 ngưỡng ≤4); load5 cuối 1,47; dpkg delta 0; không reboot trong lúc đo.
- tickCost total median **51,0 ms** (n=551); hậu-flip **49,0 ms** (n=403 — hậu-flip = median sau khi bỏ các mẫu trước flip, theo quy ước 261).
- Đề xuất (parent quyết): chuỗi lượt hợp lệ **3 → 4**; chuỗi 0-valid GIỮ 0; **P3' 80 → 81**.

### §3.2 Kết quả analyzer

**attempt1-1590cd9a (lượt hợp lệ):**
- labellag (c2) n=2, seqs **[155, 424]**, lag 1f; **lag5 (b) 0 occurrence, 0 event**; stall P3' **2/2 ĐẠT** (stall 5, 7); tickCost median 51,0 ms (n=551); c2coverage 2/2; **P1 YEU** (p=0,0222214, cần p<0,01 mới DUNG — n=2 quá nhỏ); **P3-A1 YEU** (p=0,0590445); **P7 DUNG** (tre ≥+1f: 0/402 entry); perpass 20/20; F6' DONG (skipLatest pixel-verified 100%/100%).
- Labellag (b): attempt sạch trên skippedLatest=1 (median 0f, max 3f, ≥5f 0) — không thêm (b) nào mới.

### §3.3 Vì sao gate mở muộn 15m38s sau GO — và khe yên sau reboot

- Gate **KHÔNG MỞ** ngay sau GO vì 3 lý do dồn: (1) **replay cài muộn** — dpkg đứng 2 dòng tới 03:38:33Z, chỉ nhảy lên 889 lúc 03:39:18Z (T01-263: cell CHƯA REPLAY lúc đo boot+36m; cache .deb 0 — bị dọn, khác mọi boot trước); (2) **tree-md5 phải cập nhật tay** — P1 sửa preview.tsx 02:42:42Z, tree KHAC 62 poll, T4 cập nhật 03:29:11Z (xem §2/§12); (3) **check-only tới poll #81 mới PASS** — 5 lần FAIL (#61/#65/#69/#73/#77) vì thiếu lib/GST/apt, PASS khi replay cài đủ. T5 flag xuất hiện poll #80 (03:40:04Z); gate mở poll #81 (03:40:49Z) — poll ĐẦU TIÊN đủ mọi điều kiện.
- Khác đợt 262 (gate mở 15 s sau GO): đợt 262 replay cài xong từ trong DECODE (dpkg 1.569 lúc poll #15); đợt 263 replay chỉ bắt đầu cài sau GO 13 phút.
- "Khe yên sau reboot" (brief hỏi theo (f)-262): **KHÔNG KÍCH HOẠT — không cần xem lại luật.** Reboot #53 (02:03:14Z) xảy ra TRƯỚC khi đợt mở (02:35:51Z), không phải giữa GO và attempt. Điều kiện kích hoạt xem lại (reboot SAU GO) không xảy ra đợt này.
- Tải tăng dần trong lượt: pass 1 load1 mean 1,34 / RAM mean 1.623 MB → pass 20 load1 mean 3,46 / RAM mean 1.399 MB — máy bận dần trong lúc đo (dpkg delta 0, apt=0 — không phải replay; có thể do các luồng khác phân tích sau GO). Không vi phạm lớp B (load1_max 3,52 < 4; RAM min 1.389 MB).

## §4. Sổ + median chain

### §4.1 Sổ distinct-seq (đề xuất, parent quyết)

- Ledger gốc `distinct-seq-ledger.json` (bản sao 262-proposed, đã sửa lỗi sed — xem §12) đã xác minh pristine: as_of 262, seen_c2 221, seen_dat 218, occ 343/362 — KHỚP parent-262 (l).
- Attempt1: 2/2 DAT, seq mới **[]** (155, 424 đã có trong sổ). Output: `distinct-seq-ledger-263-proposed.json` trong kit.
- Đề xuất: **218/221 distinct GIỮ, occ 343/362 → 345/364, valid_rounds_p3 77 → 78**.

### §4.2 Median chain (đề xuất, parent quyết)

- Output: `median-chain-263.json` trong kit. verified_core **n 75 → 76, mean 48,24 → 48,2763**, min 39,0, max 60,0, over60 0; claimed 81 (80+1); **gap GIỮ 5**; problems 34 (không đổi — các vấn đề cũ: round 128/129/... thiếu attempt-done, round 190/223/238/239 không có thư mục).
- Kiểm tay: (48,24×75 + 51)/76 = 48,2763 ✓. Valid_medians cuối [..., 48.0, 51.0, 46.0, 54.0, 51.0].

### §4.3 Chuỗi (b) — đề xuất, parent quyết

- **labellag (b): đề xuất GIỮ 10** (theo quy ước 260/261: attempt sạch nhưng không thêm (b) → không tăng). **Caveat:** tiền lệ 257/258 (tăng khi sạch: 8→9, 9→10) thì cho 10→11 — để parent quyết; parent (l)-262 đã chốt GIỮ 10 cho đợt 262.
- **lag5 (b): đề xuất GIỮ 0** (theo quy ước 260/261 — 0 occ nhưng T4-260/261/262 đều ghi GIỮ 0). **Caveat:** tiền lệ 257 (0 occ → nối 0→1) thì cho 0→1 — để parent quyết; attempt1-263 có 0 occ, khác 262 (6 occ làm đứt chuỗi).

## §5. Lớp B + spike

- Attempt1: **class B ĐẠT 5/5** (RAM min 1.389 MB; 0 mẫu <500 MB và 0 mẫu <1024 MB; load1_max 3,52; dpkg delta 0; không reboot; apt/dpkg 0).
- load1_max 3,52 — cao nhất trong các lượt hợp lệ gần đây (262: 2,97; 261: 2,94) nhưng dưới ngưỡng B2 (4,0). Pass 20 load1 mean 3,46 — tải tăng dần trong lượt (xem §3.3).
- B2 ps-before/after: có process `python3 sampler-autotrigger.py --round-dir autotrigger-live/round263-t9 --dry-run` (pid 4671) của T9 — chỉ dry-run, không phải process phân tích nặng; B2 (load) DAT. Ghi nhận để parent/T9 biết (T9 chạy autotrigger dry-run trong lúc T4 đo yên).
- T5-263/T56-263 chưa nộp nên chưa có RAM-min 263 / B2 #73 / Live #81 đầy đủ — T10/parent đối chiếu.

## §6. POSTBOOT / (m) / ENOSPC / Replay / pin / RAM-min / STALE / Marker / CA / F-218 / (c2)

(T4 chỉ tổng hợp từ các luồng đã nộp; các số này thuộc owner — parent quyết.)

- **POSTBOOT #234:** T56-263 `POSTBOOT_PASS-1590cd9a` (1.489 B, ghi 03:39:49Z): **PASS** (poll0 FAIL 02:45:04Z exit 1 lúc boot+41m50s — thiếu 5 lib + GST 0 file + 13/13 gói apt, replay CHƯA khởi động; verify exit 0 lúc ~03:39:49Z sau khi replay cài 889 dòng dpkg). T56-263 chưa nộp LIMITS nên POSTBOOT #234 là PASS (chưa FINAL — FINAL khi #234 chết). T4 check-only độc lập PASS lần đầu ở poll #81 (03:40:49Z) — KHỚP hướng cờ T5 (GST đủ qua symlink debroot K1, đủ 13 gói apt).
- **(m):** T7-263: (m) #232 = 1 RAW, (m) #233 = 1 RAW — T2-263 PHÁN FINAL (parent quyết ở §14.2-263). T01-263: (m) #234 RAW = 0. T4 KHÔNG phán lại.
- **ENOSPC:** T01-263: ENOSPC #234 mở = 3 @~02:39Z. T2-263 chưa nộp — T10/parent đối chiếu.
- **Replay:** dpkg 2 → 889 trong đợt (replay bắt đầu cài giữa poll #78/#79, ~03:38:33–03:39:18Z); cache .deb 0 lúc T01 đo (bị dọn). Replay #234 thuộc T5-263/T2-263 phán (chưa nộp).
- **Pin:** chưa có (T5-263 chưa nộp).
- **RAM-min 263:** chưa có (T5-263/T9-263 chưa nộp) — T10/parent đối chiếu.
- **STALE:** neo parent-262 (g) GIỮ 24 — T56-263 chưa nộp nên chưa có số mới.
- **Marker:** neo parent-262 (g) 153 — T01-263 đề xuất 153 → 154 (+#234, parent quyết ở §14.2-263).
- **CA:** T7-263: **CA #95 CHƯA PHÁN** (run 73bcb82d đang chạy); CA #94 KHÔNG TÍNH (parent đã quyết — T7 kiểm lại KHỚP). **F-218 46 → 47** (case #47 = 31032eed); **(c2) GIỮ 11** (cf 18 s ngoài khoảng 5..9 s).
- **OUTAGE:** chưa có số mới (T2-263 chưa nộp); neo parent-262 tổng GIỮ 23.
- **Backfill (T1-263):** revert VẪN ĐỨNG (lần đọc #12, NULL ổn định lần 9 sau REVERT #2); Phantom 16 → 15 (run 5e330e79 ĐÃ BỊ PRUNE); sub-60 W263 = 32 run / tổng cf 401.

## §7. DECODE / W1 / (A) / sampler

### §7.1 (A) + sampler

- **(A) KHÔNG ĐẠT — 1 MẪU RMS=0 Ở PASS a, 0 CHUỖI ≥3, CHUỖI (A) ĐỀ XUẤT GIỮ 0 (parent quyết ở §14.2-263).** Theo P3-263 §13.1: pass a idx 640 (t 32.781,7 ms, ctxT 20,692, ph 290,3, rms=0, peakHz=388) — khoang đói 3.046,9 ms giữa idx 639 → 640, ctxT jump +2,601 s, ph ĐÓNG BĂNG ở 290,3; mẫu idx 639 trước khoang sounding (rms 0,2693); mẫu idx 641 trở lại sounding (rms 0,3174, ph 290,3); **loop restart ngay sau mẫu** (idx 641, holdLoopRestart 0 → 1). Mẫu này SAU tiếng đầu (a idx 201) nên tính theo lệ (A). Đây là **khoang đói LỚN NHẤT từng ghi ở P3** (262: 934,2 ms; 261: 2.595,1 ms; 263: 3.046,9 ms — lớn gấp 3,3 lần 262) và là lần thứ 2 liên tiếp điều kiện thứ hai xảy ra: đóng băng ở vùng hold + recorder đọc được rms=0 khi tỉnh dậy. Khoang đói lớn thứ hai (pass c, 1.076,5 ms, ph 298,67 — không phải vùng hold) KHÔNG thành mẫu. Tải hệ thống KHÔNG giải thích được (A) tái diễn (máy yên lúc long; drift a TỐT nhất đợt) — nhất quán với kết luận 258/259/260/261/262.
- **Marker S1 SỚM 28 s** (P3-263 §13.1): marker DECODE đầu (smoke S1) 02:45:23Z = +9m32s sau mở đợt, SỚM 28 s so với mốc 10 phút (02:45:51Z). Nguyên nhân: build + suite nhanh hơn (build xong 02:42:30Z, suite xong 02:44:45Z, AB-NOFIX xong 02:44:54Z, smoke khởi động ngay 02:45:23Z trong slot (A) 02:35:51–02:45:51Z). Ghi nhận để parent biết; không ảnh hưởng verdict (smoke + driver đều exit=0, không abortedW1).
- **Sampler v2 KHÔNG CHẠY** (theo P3-263 §10.4: early-rate long+a 0/15 = 0,0% ≤ 15%, quyết KHÔNG CHẠY cho b/c/d theo luật (f)-221; watcher chạy ĐÚNG LÚC + APPEND đã xác minh; không có cờ `SAMPLER263-ON`, 0 file conc263-*.log). Đây là đợt thứ 2 liên tiếp sampler v2 không chạy (262: 2/16 = 12,5%). Chuỗi BẬT đề xuất **GIỮ 0**.

### §7.2 DECODE — cửa thật P3 §13.1 + quét đối chiếu ×2

**Cửa thật theo P3-263 §13.1 (LIMITS 54.232 B / `6ac6b514`, nộp 03:38Z, .done có):**

| Cửa | Khoảng | Nguồn |
|-----|--------|-------|
| S1 (smoke) | 2026-12-09T02:45:23Z – 02:48:21Z | smoke att1 exit=0, KHÔNG có cửa ABORTED |
| G1 (khe) | 02:48:21Z – 02:48:31Z (10 s) | marker tắt giữa smoke-end và driver-start |
| D1 (driver, 1 lần duy nhất) | 02:48:25Z – 2026-12-09T03:25:11Z | driver khởi động 02:48:25Z (marker DAT) → long + a/b/c/d, 5/5 OK att1 trên #234; marker GO 03:25:11Z |
| GO | 03:25:11Z | `driver-263.log` marker GO |

- **Driver bắt đầu TRONG G1** (02:48:25Z, 4 s sau smoke kết thúc) — D1 chồng G1 6 s; file P3 sinh 02:48:25Z (probe long log, driver log, driver nohup) xuất hiện ở cả G1 và D1 theo quy ước biên đóng (xem §13.2). **KHÔNG reboot giữa D1** (khác 262: D1a/D1b do reboot #51).
- T7-263: DECODE tự kiểm 0 F (theo định nghĩa hẹp của T7 — chỉ kiểm file T7 viết trong cửa). T5-263 chưa nộp; P3-263 tự kiểm 0 vi phạm.

**Kết quả quét đối chiếu ×2 của T4 với cửa thật P3 §13.1 (`scan-windows-263.py` + `scan-windows-263-outer.py`, WINS = S1/G1/D1 của P3):**

| Cửa | Quét 1 (03:38:43Z) | Quét 2 (03:39:48Z) | P3-263 §13.2 (quét 03:34:13Z) | Kết luận nhóm |
|-----|---------------------|---------------------|-------------------------------|---------------|
| S1 | mtime hid=1 (P3 smoke JSON); birth=2 (P3 smoke log + smoke JSON) | giống hệt | 2 file, toàn P3 | P3 → **0 nhóm mới** |
| G1 | mtime hid=2 (P3 smoke log biên + driver nohup); birth=3 (P3 driver nohup, driver log, probe long log) | giống hệt | 4 file, toàn P3 | P3 → **0 F theo tiền lệ** |
| D1 | mtime hid=12 (P3 11 + **T9 1**); birth=12 (toàn P3) | giống hệt | 14 file: P3 13 + T9 1 | P3 + T9 → **T9 là 1 F** |
| repo-1 | 0 file trong S1/G1/D1 (trừ dist=0) | giống hệt | 0 file | 0 |

- Tổng file quét của T4: quét 1: mtime=398.780 / birth=398.780; quét 2: mtime=398.782 / birth=398.782 (chênh 2 file do các luồng khác tạo file giữa hai lần quét — nội dung các cửa giống hệt). Output kit: `scan-windows-263-out.txt` (4.359 B, md5 `bf24d24a`), `scan-windows-263-outer-out.txt` (4.359 B, md5 `4f6cbcd9`) — cả hai stderr rỗng.
- **Chênh lệch duy nhất giữa quét T4 và quét P3 là quy ước biên cửa:** T4 dùng khoảng nửa-mở [bắt đầu, kết thúc) nên driver-263.log (mtime 03:25:11.913Z = biên cuối D1) và probe d log (mtime 03:25:11.738Z = biên cuối D1) không nằm trong D1 theo mtime (nhưng birth của cả hai nằm trong D1), và smoke log (mtime 02:48:21Z = biên cuối S1) nằm trong G1 theo mtime của T4 (P3 đếm nó vào cả S1 lẫn G1 theo biên đóng). **Không chênh lệch về nhóm nào cả** — mọi file đều là P3 (trừ T9 trong D1).
- **Xác minh chi tiết:** T9 `round263-t9/b2-spikes.log` birth **02:40:36.175Z** (trước D1), **mtime 03:25:03.973Z — trong D1**, 7 s trước GO 03:25:11Z — KHỚP P3 §13.2 từng mili-giây (T4 kiểm bằng `stat` độc lập). Cùng mẫu F-260-T7-1 / F-261-P4-1 / F-262-T9-1: file sinh trước cửa nhưng ghi trong cửa vẫn tính.
- **Kết luận DECODE:** T4 xác minh độc lập 2 lần **KHỚP VỀ NHÓM mọi cửa thật của P3-263 §13.1** (S1: P3; G1: P3; D1: P3+T9; repo-1: 0) — khớp cả với quét của P3-263 §13.2 (chỉ khác quy ước biên cửa, xem trên). Đề xuất (parent quyết): **DECODE 129 → 130 (1 F: T9 qua D1; + 0 F nhóm MỚI trong S1; G1 0 F theo tiền lệ)** — KHỚP đề xuất của P3-263. (262: 127 → 129, 2 F — F-262-T9-1 + tự báo P4; 263 ít hơn 1 F: S1 đợt này 0 nhóm mới, chỉ D1 có T9.)

### §7.3 W1 — 1 cửa, SẠCH, 0 sự kiện

- Cửa (quy ước 261: [giờ mở gate, giờ attempt-done]): **W1-1 [2026-12-09T03:40:51Z, 2026-12-09T03:44:25Z]** (attempt1-1590cd9a; sampler-start 03:40:51Z, attempt-done 03:44:25Z; gate mở poll #81 03:40:49Z). Chỉ 1 attempt (poller thoát sau lượt hợp lệ) nên chỉ 1 cửa W1 — không có W1-2.
- Quét `scan-windows-263-w1.py` 03:46:20Z–03:50Z (399.226 mtime / 398.909 birth file; stderr rỗng): **SẠCH** — mtime repo-1=0, hidden_files (trừ round263-t4)=0; birth-time=5, toàn file của chính T4 (load-mid log, run-webkit log, preview JSON, stop-sampler, ps-after).
- **0 sự kiện, KHÔNG có F-263-T4-* mới.** Chuỗi 0-vi-phạm đề xuất **GIỮ 0**.
- Output kit: `scan-windows-263-w1-out.txt` (808 B, md5 `3afacddb`), copy sau gate CLEAR 03:53:10Z.
- **Kiểm bổ sung kiểu F-262-T4-1 (flush trễ — bài học đứng):** quét mtime ngay sau cửa [03:44:25Z, 03:46:30Z]: 2 file — (1) `hidden_files/vite.lock.queue/cooldown-t4` mtime 03:44:25.387Z (file cũ từ 15/11, **T4 tự chạm** lúc gỡ lock khi attempt kết thúc — 0,387 s sau attempt-done, ngoài cửa); (2) `round263-p1/build263-runF-rep1.log` birth 03:45:11Z / mtime 03:45:44Z (P1 build **SAU** W1-1, "built in 7.89s" — sinh sau cửa, không phải flush trễ). P4-263: file cuối trước W1-1 là `status263-p4.md` 03:40:47Z (4 s trước cửa); không file P4 nào trong/sau cửa tới 03:47Z. **Kết luận: không có flush-trễ nào kiểu F-262-T4-1.**
- **Tự báo:** trong W1-1, T4 chỉ ghi file của chính attempt trong `round263-t4/` (5 file birth trong cửa, xem trên); `cooldown-t4` chạm 0,387 s SAU cửa (teardown gỡ lock). Không ghi gì khác trong cửa.

## §8. Đối chiếu chéo các luồng

Đã đọc lúc T4 đóng (03:53–03:56Z): T01-263 (52.300 B / `d64b0801`), T1-263 (12.536 B / `e76ca7e6`), T7-263 (26.202 B / `2d6f5967`), P3-263 (54.232 B / `6ac6b514`, .done 03:38Z). Chưa nộp: P1, P2, P4, T2, T5, T56, T8, T9-263.

- **T01-263** (survey #234, 12/12): #233 chết ~02:03:14Z, sống 953 s; reboot #53 TRONG lượt parent đóng 262, parent CHƯA phán; KHÔNG có boot xen giữa #233 và #234; cell CHƯA REPLAY lúc đo (lib 0/6, GST 0, dpkg 2 dòng, cache 0 .deb BỊ DỌN, Balloon 6.068.084 kB sát CEIL, MemAvailable 652.444 kB thấp nhất chuỗi); ENOSPC #234 mở = 3 @~02:39Z; Marker đề xuất 153 → 154 (+#234).
- **T1-263:** backfill VẪN REVERT (lần đọc #12, NULL ổn định lần 9 sau REVERT #2); Phantom 16 → 15 (prune 5e330e79); sub-60 W263 = 32 run / tổng cf 401 (query trực tiếp, đừng lấy nhầm W262 = 31/383); run 262 (31032eed) finished cf 18 — khớp verdict CA #94 của parent-262.
- **T7-263:** CA #95 CHƯA PHÁN (run 73bcb82d đang chạy); CA #94 KHÔNG TÍNH (parent đã quyết, T7 kiểm lại KHỚP); F-218 46 → 47 (case #47 = 31032eed); (c2) GIỮ 11; (m) #232 = 1 RAW, (m) #233 = 1 RAW — T2-263 PHÁN FINAL; DECODE tự kiểm 0 F.
- **P3-263 (ĐÃ NỘP 03:38Z, 54.232 B / `6ac6b514`):** (A) KHÔNG ĐẠT — 1 mẫu RMS=0 ở pass a, chuỗi (A) đề xuất GIỮ 0; cửa thật S1/G1/D1 (§13.1); DECODE đề xuất 129 → 130 (1 F: T9); sampler v2 KHÔNG CHẠY (early-rate 0/15 = 0,0%); driver 5/5 OK att1, KHÔNG reboot giữa D1; marker S1 SỚM 28 s; P3 tự kiểm 0 vi phạm; P3 bị BLOCKED 0 episode. T4 xác minh độc lập ×2 KHỚP về nhóm mọi cửa với P3-263 §13.2 (xem §7.2).
- Không có mâu thuẫn nào giữa các luồng đã nộp về các số T4 dùng (T1/T7 khớp nhau về CA #94 cf 18; T01/T7 khớp nhau về (m) #232/#233 RAW = 1).

## §9. F mới

- **KHÔNG có F-263-T4-* mới.** W1 sạch 1 cửa; DECODE: T9 (D1) là file của luồng khác trong cửa DECODE — theo quy ước, DECODE F thuộc P3/T10 đếm, không lập F-263-T4-*.
- Không có vi phạm gate nào của T4 trong đợt (0 lần BLOCKED).

## §10. Gate log

Gate bắt buộc trước MỖI lần ghi vào repo-1 hoặc kit (script `gate263.sh`, 6 marker: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE, round263-t4/W1-ACTIVE, round263-t4/DECODE-MEASURING, hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING). **0 lần BLOCKED.**

| # | Giờ (Z) | Trước lần ghi | Kết quả |
|---|---------|---------------|---------|
| 1 | 02:39:04Z | copy kit 262 → 263 + sed (dùng gate262.sh — marker không phụ thuộc số đợt) | CLEAR (6/6) |
| 2 | 02:40:24Z | check-files setup-test | CLEAR |
| 3 | 03:29:11Z | cập nhật tree-md5.txt 1d0e6d8b → e0171c6f | CLEAR |
| 4 | 03:38:40Z | sửa WINS trong `scan-windows-263.py` + `scan-windows-263-outer.py` (cửa thật P3) | CLEAR |
| 5 | 03:38:43Z | chạy quét DECODE #1 | CLEAR |
| 6 | 03:39:48Z | chạy quét DECODE #2 | CLEAR |
| 7 | 03:40:17Z | copy kết quả quét DECODE vào kit | CLEAR |
| 8 | 03:46:07Z | chạy `distinct-seq-263.py` + `build-median-chain-263.py` | CLEAR |
| 9 | 03:46:20Z | sửa WINS trong `scan-windows-263-w1.py` + chạy quét W1 | CLEAR |
| 10 | 03:53:10Z | copy kết quả quét W1 vào kit | CLEAR |
| 11 | 03:55:43Z | viết LIMITS này vào `docs/` | CLEAR |
| 12 | (sau chốt) | tạo `.done` + viết paths file | CLEAR |

- **3 lần ghi kit không có gate-check riêng ngay trước đó:** (a) POLL_TEST (02:40:27Z) chạy sau gate #2 ~3 s; (b) sửa tay poll-wait/monitor/median-chain (~02:39:5xZ) chạy sau gate #1 ~1 phút; (c) copy kit + sed blanket (02:39Z) chạy sau gate #1 trong cùng exec. Cả ba khoảng đều không có marker nào xuất hiện (S1 mở 02:45:23Z; W1 chưa mở); gate ngay sau mỗi lần xác nhận CLEAR. Ghi theo mẫu 262 (T4-262 cũng ghi caveat tương tự).
- Ghi log của poller trong DECODE qua cơ chế đệm F-227-T4-2 (không qua gate263.sh — thiết kế: marker check ngay trước mỗi lần ghi trong cùng lệnh).

## §11. Neo cho T4-264 (đề xuất, parent quyết)

- Yên #128: 1 lượt hợp lệ (attempt1-1590cd9a); chuỗi lượt hợp lệ **4**; chuỗi 0-valid **0**; **P3' 81**.
- Sổ: **218/221 distinct GIỮ, occ 345/364, valid_rounds_p3 78**.
- Median chain: verified_core **n 76, mean 48,2763, gap 5**; claimed 81.
- Labellag (b) chuỗi **GIỮ 10** (caveat §4.3 — parent quyết 10 hay 11); lag5 (b) chuỗi **GIỮ 0** (caveat §4.3 — parent quyết 0 hay 1).
- W1: 1 cửa SẠCH; chuỗi 0-vi-phạm **GIỮ 0**.
- DECODE: **130** (đề xuất; +1 F: T9 qua D1; S1 0 nhóm mới; G1 0 F theo tiền lệ).
- Sampler v2: **KHÔNG CHẠY** đợt 263 (early-rate 0/15 = 0,0%); chuỗi BẬT GIỮ 0.
- (A): **KHÔNG ĐẠT** đợt 263 (1 mẫu RMS=0 pass a); chuỗi (A) đề xuất **GIỮ 0**.
- Boot: #234 1590cd9a (btime 1796781794) — còn sống lúc T4 đóng; reboot #53 chưa phán (T2/T01/parent).
- tree-md5.txt hiện là **e0171c6f** (P1-263 ARM F) — T4-264 đối chiếu lại nếu preview.tsx đổi tiếp.
- Poller: 1 instance i1, không resume — kit 264 giữ khối BOOT-DOI + plain nohup cho monitor.

## §12. Vận hành / bài học

1. **Sed blanket 262→263 làm hỏng dữ liệu JSON trong kit:** `distinct-seq-ledger-263-proposed.json` (bản sao ledger 262) bị đổi as_of_round 262→263 và per_round key "262"→"263". T4 phát hiện khi kiểm ledger (per_round 262 = None) và sửa tay: as_of_round về 262, key về "262" — xác minh khớp parent-262 (l): 218/221, occ 343/362, valid 77. `median-chain-263.json` cũ (bản 262 đổi tên) đã xóa, build lại từ file gốc. **Bài học: sau sed blanket đổi số đợt, kiểm lại MỌI file JSON dữ liệu trước khi dùng — sed không phân biệt code và dữ liệu.**
2. **tree-md5.txt cập nhật 1d0e6d8b → e0171c6f (03:29:11Z):** P1-263 sửa preview.tsx 02:42:42Z (ARM F, dòng 5723 có marker "Đợt 263 P1"), file ổn định 46 phút, không sửa nào trong src sau 03:00Z; dist bundle không flip (ca7c2bf1). Nếu không cập nhật, gate A không bao giờ mở (tree KHAC 62 poll). Tiền lệ: tree-md5 cập nhật ở đợt 244 khi preview.tsx đổi (parent (m)-243). T4 ghi đầy đủ bằng chứng (mtime, md5, marker dòng 5723, tác giả P1-263) để parent xác minh; parent quyết có chấp nhận md5 mới làm neo cho 264 hay không.
3. **Monitor + poller plain nohup chạy tốt, không cần restart lần nào** (khác 262: monitor lần 1 + lần 2 setsid chết). Bài học 262 đứng: dùng plain nohup ngay từ đầu.
4. **Poller đệm log trong DECODE (F-227-T4-2) hoạt động đúng:** poll-t4.log dừng ở poll #7, flush đủ 53 poll sau GO — không mất log, không ghi file nào trong cửa.
5. **Replay cài muộn làm gate mở muộn:** dpkg đứng 2 dòng tới 03:38:33Z (boot+95m), chỉ nhảy 889 lúc 03:39:18Z — T01-263 đã báo cell CHƯA REPLAY lúc boot+36m (cache .deb 0 — bị dọn, khác mọi boot trước). Gate mở 15m38s sau GO (262: 15 s). Không phải lỗi T4 — luật hiện tại đủ (gate mở ngay poll đầu đủ điều kiện).
6. **MEMORY.md BỊ SỬA NGOÀI trong lúc T4 làm việc:** watcher báo thay đổi lúc ~03:5xZ 09/12 — mục "Đợt 243 (ĐÓNG, parent, 15:25 +07 06/12; ĐỢT SẠCH #27...)" bị xóa khỏi MEMORY.md. T4 KHÔNG sửa MEMORY.md (luật cứng); ghi nhận làm bằng chứng, parent xem xét (tiền lệ các lần sửa ngoài 1–4, xem AGENTS.md — lần này là mục đợt 243, đã từng bị xóa ngoài lần 3 và được parent khôi phục).
7. **P3-263 LIMITS đọc lần đầu là bản đang ghi dở:** lúc 03:38:14Z file 54.077 B / md5 `0752985f`; bản chốt 54.232 B / `6ac6b514` (.done 03:38Z). Số §13 trong LIMITS này lấy từ bản chốt — đã kiểm lại cửa (S1/G1/D1/GO) bằng grep sau khi .done xuất hiện, KHỚP với bản T4 quét. Bài học: khi P3 vừa nộp, kiểm md5/size lại sau khi .done xuất hiện trước khi dùng số của họ.
8. **T9 chạy sampler-autotrigger --dry-run trong lúc T4 đo yên** (B2 ps-before/after, pid 4671) — chỉ dry-run, không vi phạm; ghi nhận để T9 biết (tránh chạy autotrigger thật trong cửa W1 của T4-264).

## §13. Đề xuất

- **(a)** Chấp nhận yên #128: attempt1-1590cd9a hợp lệ; chuỗi lượt hợp lệ 3 → 4; P3' 80 → 81.
- **(b)** Chấp nhận sổ 218/221 GIỮ, occ 343/362 → 345/364, valid_rounds_p3 77 → 78; median n 76 mean 48,2763 gap 5.
- **(c)** Labellag (b) chuỗi GIỮ 10 (caveat: tiền lệ 257/258 cho 10→11 — parent quyết); lag5 (b) chuỗi GIỮ 0 (caveat: tiền lệ 257 cho 0→1 — parent quyết).
- **(d)** W1: 1 cửa SẠCH, 0 sự kiện, chuỗi 0-vi-phạm GIỮ 0; không lập F-263-T4-*.
- **(e)** DECODE: 129 → 130 (1 F: T9 qua D1) theo tiền lệ file mtime trong cửa vẫn tính; S1 0 nhóm mới; G1 0 F theo tiền lệ.
- **(f)** **Khe yên sau reboot: KHÔNG cần luật mới** (bằng chứng §3.3 — reboot #53 xảy ra TRƯỚC khi đợt mở; điều kiện kích hoạt xem lại không xảy ra).
- **(g)** Chấp nhận tree-md5 mới e0171c6f làm neo (bằng chứng §2/§12 mục 2) — hoặc parent cập nhật lại nếu P1-263 còn sửa preview.tsx sau khi T4 đóng.
- **(h)** Sampler v2 không chạy 2 đợt liên tiếp (262: 12,5%; 263: 0,0%) — P3 xem lại ngưỡng early-rate 15% hay do long+a quá yên (0/15).
- **(i)** Reboot #53: chờ T2-263/T01-263/parent phán (T4 chỉ xác minh boot #234 sống suốt đợt, §14).

## §14. Reboot #53 — T4 xác minh boot #234 sống suốt đợt (KHÔNG phán reboot thật)

- **#233 → #234, ~02:03:14Z (TRƯỚC khi đợt 263 mở 02:35:51Z).** btime mới **1796781794** (= 02:03:14Z), boot_id mới **`1590cd9a-6ab3-4870-b090-83fc54fbc5d7`**. Xác minh lúc 02:38:39Z trên đĩa: `uptime -s` = 02:03:14Z (= btime); boot_id khớp T01-263. Trong suốt đợt: **81 poll, 1 boot_id duy nhất** (PREV_BOOTID không đổi lần nào; poller không ghi dòng REBOOT PHAT HIEN nào); `uptime -s` vẫn 02:03:14Z lúc T4 đóng.
- T01-263 đã survey #234 12/12 (§2) và ghi reboot #53 trong LIMITS của họ; T5-263/T2-263 chưa nộp. T4 KHÔNG phán #53 là reboot thật hay không — thuộc T2-263/T01-263/parent (tiền lệ 259/260: T2 phán, parent quyết).
- Hệ quả với T4: không có; poller i1 chạy xuyên suốt không resume, không mất log nào ngoài đệm F-227-T4-2 trong DECODE (đã flush đủ sau GO).

---
*T4-263 — nộp ~03:56Z 09/12/2026 (trước hạn nộp sớm ~04:35:51Z). 3 cờ: LIMITS này + `.done` + paths file (xem handoff).*
