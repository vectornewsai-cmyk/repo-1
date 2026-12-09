# PHASE9 ROUND 262 — T4 LIMITS (yên #127 + W1 + DECODE đối chiếu)

- Luồng: T4 — yên #127 (2 attempt, 1 lượt hợp lệ), W1 (2 cửa SẠCH), DECODE đối chiếu ×2.
- Đợt 262 mở 23:35:51Z 08/12/2026 (06:35:51 +07 09/12), hạn cứng 02:35:51Z 09/12/2026, hạn nộp sớm ~01:35:51Z.
- Boot: #231 (btime 1796772843 = 23:34:03Z, boot_id d958ab63-1583-47fc-94fe-8807e119545d, reboot #50 trước đợt 1m48s — T01-262 xác minh độc lập) → **reboot #51 (#231→#232, ~23:54:06Z, btime 1796774046, boot_id f0926429-392a-43d9-b74e-780ad611928a)** giữa đợt (xem §14 — T4 xác minh độc lập trên đĩa, KHÔNG phán #51 là reboot thật).
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round262-t4/` (tái dùng kit 261 + sed 261→262 + sửa tay, xem §12).
- Neo parent (§14.2-261, agg 103.059 B / md5 `a51f51d0`, ĐỢT SẠCH #42, (q) parent-261 = 57): yên #126 1 lượt hợp lệ, chuỗi lượt hợp lệ 2, P3' 79; sổ 217/220 distinct, occ 341/360, valid_rounds_p3 76; median chain verified_core n 74, mean 48,1622, gap 5; DECODE 127; W1-261 2 cửa, 1 sự kiện (F-261-T4-1), chuỗi 0-vi-phạm GIỮ 0.
- **P3-262 LIMITS ĐÃ NỘP 00:54:53Z (52.879 B / md5 `13ff3b29`).** §7 dùng cửa thật theo P3-262 §13.1 (S1/G1/D1a/D1b); T4 quét đối chiếu ×2 với cửa thật đó (quét lần đầu 00:47–00:51Z dùng cửa tái dựng từ log P3 — kết quả đã lưu `scan-windows-262-recon-out*.txt` trong kit để làm bằng; quét lần hai 00:56–01:01Z dùng cửa thật P3 §13.1). Các luồng P1/P2/P4/T56/T8/T9-262 vẫn chưa nộp lúc T4 đóng.
- Nợ kit 262 (từ log T4-261): poller resume ghi dòng **BOOT-DOI — ĐÃ TRẢ** (xem §1.3).

## §0. Verdict

- **YÊN #127 — 1 LƯỢT HỢP LỆ (attempt2-f0926429, boot #232).** Attempt1-f0926429 KHÔNG HỢP LỆ (class B vi phạm B5: RAM min 457 MB < 500 MB; trùng y hệt attempt1-261 — 457 MB, xem §3.1). Đề xuất (parent quyết): **chuỗi lượt hợp lệ 2 → 3; chuỗi 0-valid GIỮ 0; P3' 79 → 80** (attempt2 cho thêm 1 lượt hợp lệ).
- **SỔ + MEDIAN:** sổ 217/220 → **218/221 distinct**, occ 341/360 → **343/362**, valid_rounds_p3 76 → **77** (seq mới **[127]**; 365 đã có). Median chain verified_core **n 74 → 75, mean 48,1622 → 48,24**, min 39,0, max 60,0, over60 0, claimed 80, **gap GIỮ 5**, Xcheck LECH giữ nguyên 2 (141, 142).
- **W1 — SẠCH CẢ 2 CỬA, 0 SỰ KIỆN, KHÔNG có F-262-T4-* mới.** Chuỗi 0-vi-phạm đề xuất **GIỮ 0** (theo quy ước 260/261).
- **DECODE — T4 quét đối chiếu ×2 KHỚP VỀ NHÓM mọi cửa thật của P3-262 §13.1:** S1 = P3 + T9 (2 nhóm, nhưng P3 là người đo nên chỉ T9 tính F); G1 = 0 F theo tiền lệ (P4 có 2 file sinh trong G1 — xem §7.2, P3-262 đã ghi nhận để parent phán); D1a/D1b = P3 (0 nhóm mới); repo-1 = 0 file trong S1/D1a/D1b. Đề xuất (parent quyết): **DECODE 127 → 128** (1 F: T9 qua S1).
- **(A) KHÔNG ĐẠT** (P3-262 §13.1): 2 mẫu RMS=0 ở pass d (idx 704/705 — khoang đói 931,9 ms ở ph 290,5, recorder đọc rms=0 khi tỉnh dậy); 0 chuỗi ≥3 ở mọi pass; chuỗi (A) đề xuất **3 → 0 (GÃY — lần đầu tái diễn kể từ 258)**. Marker S1 trễ 17 s sau mốc 10 phút (23:46:08Z = +10m17s) — ghi nhận, không ảnh hưởng verdict.
- **REBOOT #51** xảy ra 23:54:06Z giữa đợt — xác minh độc lập trên đĩa (§14), không phán reboot thật (thuộc T2-262/T01-262/parent). Poller i1 chết theo #51; resume i3 với dòng BOOT-DOI.
- **T5 flag KHÔNG bao giờ xuất hiện trong lúc polling** (t5flag=chua-co cả 51 poll) — gate0 hoàn toàn nhờ T4 check-only (quyết (j) đợt 143). POSTBOOT_PASS-f0926429 của T56 chỉ được ghi lúc 00:39:57Z, sau khi 2 attempt xong (verify exit 0 lúc 00:02:33Z).

## §1. Poll — 51 poll, 2 boot, 2 instance poller

### §1.1 Tổng quan

- Poller **i1**: poll #1–7 trên #231 (23:41:32Z–23:46:06Z). Instance i1 **CHẾT theo reboot #51** (23:54:06Z); các poll #8+ của nó (nếu có) nằm trong LOG_BUF của process đã mất — giới hạn thiết kế F-227-T4-2 (buffer chỉ flush khi thoát).
- Poller **i3 resume** (`POLL_RESUME=7 POLL_INST=i3`, khởi động 23:55:44Z): poll #8–51 trên #232 (23:55:44Z–00:31:31Z).
- Poller **đã thoát exit 0 lúc 00:35:34Z** sau lượt hợp lệ (attempt2). Monitor: lần 1 chết theo #51; lần 2 (setsid) chết ngay không rõ nguyên nhân; lần 3 (plain nohup, pid 3889, khởi động ~23:56:24Z) chạy được — xem §12.
- File `poll-t4.log` trong kit: 51 poll, 2 dòng BOOT-DOI/DECODE-WINDOW (xem §1.3).

### §1.2 Số liệu theo boot

| Boot | Poll | Khung giờ | load1 | load5 | RAM min | RAM<1024 | blockers>0 | lock co | apt>0 | gate0 khong-dat | tree YES | decode-flag=1 |
|------|------|-----------|-------|-------|---------|-----------|------------|---------|-------|-----------------|----------|---------------|
| #231 d958ab63 | #1–7 (7) | 23:41:32Z–23:46:06Z | 1,03–6,81 (max #5) | 1,28–3,46 | 860 MB (#3) | 1/7 | 1/7 (#2, 1 blocker) | 0/7 | 7/7 (replay #231) | 7/7 | 7/7 (md5 `1d0e6d8b`) | 0/7 |
| #232 f0926429 | #8–51 (44) | 23:55:44Z–00:31:31Z | 0,13–7,92 (max #10) | 1,00–4,21 | 338 MB (#31) | 13/44 | 0/44 | 0/44 | 7/44 (replay #232 xong poll #15) | 42/44 (chỉ #50/#51 ĐẠT) | 44/44 | 42/44 (#8–49) |

- dpkg_lines: #231: 2 → 170 (poll #1 → #7, replay đang chạy); #232: 2 → 1.569 (replay xong ở poll #15, 00:01:02Z; apt=0 từ poll #15).
- RAM trên #232: min 338 MB (poll #31, 00:13:05Z — giữa D1, P3 driver + Chromium); max 2.404 MB. 13/44 poll RAM < 1024 MB — máy bận trong D1, chỉ yên sau GO (xem §3.3).
- Check-only postboot (PB): poll #7 (23:46:06Z, #231, trong replay) **exit 1**; poll #50 (00:27:25Z, #232) **exit 0** — lần PASS đầu tiên, pb_age=0, gate0=T4-check-only. Poll #51: pb_age=1, gate0 vẫn T4-check-only. Giữa #8–#49 check-only bị bỏ qua vì DECODE đang đo (decode-flag=1, theo thiết kế: không chạy postboot trong cửa DECODE).
- Gate mở duy nhất ở **poll #50 (00:27:25Z)** và **poll #51 (00:31:31Z)** — cả hai đều sau GO 00:27:10Z (xem §3.3).

### §1.3 BOOT-DOI (nợ kit 262 — ĐÃ TRẢ)

Dòng ghi trong `poll-t4.log` lúc resume 23:55:44Z:

```
BOOT-DOI RESUME poll #7 2026-12-08T23:55:44Z boot-hien-tai=f0926429 btime=2026-12-08T23:54:06Z boot-trong-log-cuoi=d958ab63 (doi boot: d958ab63 -> f0926429)
```

- Poller resume so sánh boot hiện tại (f0926429) với boot cuối trong log cũ (d958ab63) và ghi rõ dòng đổi boot — lần đầu tiên kit T4 ghi được dòng này (nợ từ log T4-261).
- Hạn chế còn lại: phép so sánh PREV_BOOTID trong vòng poll không phát hiện reboot (vì boot_id chỉ đọc lại khi resume) — dòng BOOT-DOI được ghi ở tầng resume, không phải tầng poll. Đây là giới hạn thiết kế cũ, đã khắc bằng dòng BOOT-DOI (xem §12).
- Cửa DECODE theo poller (quan sát qua flag): MO 23:55:44Z (ghi `mo giua ? poll #7 flag=0 va 23:55:44Z poll #8 flag=1` — PREV_POLL_ISO trống sau resume nên không xác định được biên trái chính xác); DONG 23:55:44Z..00:27:25Z (~1.901 s theo poll, đóng giữa poll #49 flag=1 và poll #50 flag=0). Cửa thật theo marker/log P3: [23:46:08Z .. 00:27:10Z]; marker tắt 23 s (23:49:23–23:49:46Z) — P3 định nghĩa G1 chỉ 10 s đầu ([23:49:23Z, 23:49:33Z], đến khi driver process khởi động), 13 s còn lại [23:49:33Z, 23:49:46Z] là driver startup trước khi probe long bắt đầu, không thuộc cửa P3 nào. Poller không quan sát được phần trước 23:55:44Z vì i1 chết theo #51.

## §2. preview.tsx + dist bundle

- `apps/web/src/preview.tsx` md5 **`1d0e6d8b`** ổn định cả đợt (51/51 poll tree YES, `tree-md5.txt` giữ nguyên). Không có file repo-1 nào thay đổi trong S1/D1 (xem §7).
- dist bundle **`index-kGV2iAMw.js` md5 `ca7c2bf1`**, 1.812.403 B — **GIỐNG Y HỆT đợt 261, KHÔNG flip**. Dist build duy nhất 23:41:37Z (P3, trước S1 — P3-262 §13.3); file mtime 23:42:35Z; md5 không đổi lúc P3 kiểm 00:47:32Z. T5-262 §0 ghi bundleBefore==bundleAfter (kGV2iAMw) trong smoke JSON — KHỚP.

## §3. Yên #127 — 1 lượt hợp lệ (attempt2-f0926429)

### §3.1 Hai attempt (đều trên boot #232 f0926429; ngân sách 2/3)

| Attempt | Cửa mở (poll) | Done | Exit | 20/20 | Class B | RAM min | load1_max | dpkg delta | Kết luận |
|---------|---------------|------|------|-------|---------|---------|-----------|------------|----------|
| attempt1-f0926429 | poll #50 00:27:26Z | 00:31:04Z | 0 | 20/20 | **VI PHẠM B5** (7 mẫu <500 MB; 81/103 mẫu <1024 MB) | **457 MB** | 0,79 | 0 | KHÔNG HỢP LỆ |
| attempt2-f0926429 | poll #51 00:31:32Z | 00:35:05Z | 0 | 20/20 | **ĐẠT 5/5** (0 mẫu <500 / <1024 MB) | 1.062 MB | 2,97 | 0 | **LƯỢT HỢP LỆ** |

- Attempt1: B1/B2/B3/B4 ĐẠT, chỉ B5 vi phạm (RAM min 457 MB < 500 MB). **457 MB trùng y hệt RAM min attempt1-261** (cũng 457 MB, cũng B5, cũng attempt1) — hai boot khác nhau, cùng một con số. Ghi nhận để parent/T5 xem xét: có thể là mức sàn đo của sampler (RAM min bị kéo xuống đúng 457 MB khi Chromium/dpkg chiếm RAM), không phải ngẫu nhiên. T4 không phán nguyên nhân.
- Attempt2: RAM min 1.062 MB; load1_max 2,97 (load5 cuối 1,12); dpkg delta 0. tickCost total median **54,0 ms** (n=582); hậu-flip **54,0 ms** (n=427 — hậu-flip = median sau khi bỏ các mẫu trước flip, theo quy ước 261).
- Đề xuất (parent quyết): chuỗi lượt hợp lệ **2 → 3**; chuỗi 0-valid GIỮ 0; **P3' 79 → 80**.

### §3.2 Kết quả analyzer

**attempt1-f0926429 (không hợp lệ):**
- labellag (c2) n=1, seq **[388]**, lag 1f; lag5 (b) 0 occ; stall P3' **1/1 ĐẠT** (stall 4); tickCost median 52,0 ms (n=578); c2coverage 1/1.

**attempt2-f0926429 (lượt hợp lệ):**
- labellag (c2) n=2, seqs **[127, 365]**, lag 1f; **lag5 (b) 6 occurrence, 2 event** — event 1: 2 occ, M=[19], lag max +5f; event 2: 4 occ, M=[24], lag max +8f; toàn skp=0; stall P3' **2/2 ĐẠT** (stall 4, 3); c2coverage 2/2; **P1 YEU** (p=0,0213545, cần p<0,01 mới DUNG — n=2 quá nhỏ); **P3-A1 YEU** (p=0,063945); **P7 DUNG** (tre ≥+1f: 0/426 entry); perpass 20/20.
- Labellag (b): attempt2 sạch trên skippedLatest=1 (median 0f, max 3f, ≥5f 0) — không thêm (b) nào mới.

### §3.3 Vì sao gate chỉ mở ở poll #50 — và câu hỏi "khe yên sau reboot"

- Gate **KHÔNG MỞ** trong toàn bộ D1 (poll #8–49) vì decode-flag=1 — đúng thiết kế (không đo yên trong cửa DECODE), dù máy đã có lúc yên giữa D1 (poll #17–21 load1 0,13–0,85, RAM 1.602–2.404 MB). Gate mở ở **poll #50 — poll ĐẦU TIÊN sau GO (00:27:10Z)**, chỉ 15 s sau GO.
- "Khe yên sau reboot" (brief hỏi có cần luật mới không): **KHÔNG BIND trong đợt 262 — không cần luật mới từ bằng chứng đợt này.** Reboot #51 (23:54:06Z) xảy ra 33 phút trước GO; giai đoạn tải lại sau reboot (replay #232, dpkg 2→1.569, load1 tới 7,92) hoàn toàn nằm TRONG cửa DECODE, và gate đã bị chặn bởi DECODE chứ không phải bởi load. Khi GO xong, máy đã yên sẵn (load1 0,62, RAM 1.340 MB, blockers 0, apt 0) nên gate mở ngay poll đầu tiên. Luật hiện tại (DECODE block + gate check-only + 5 điều kiện lớp B) đã đủ: khe yên sau reboot được "che" bởi cửa DECODE trong đợt này. Nếu một đợt tương lai có reboot xảy ra SAU GO (reboot nằm giữa GO và attempt), T4-263 cần xem lại — ghi vào §13.
- Khác đợt 261: ở 261 gate mở sau GO 63 phút (vì load còn cao); ở 262 gate mở 15 s sau GO. Không phải do luật thay đổi — do máy đã yên sẵn khi GO (replay xong từ poll #15, 00:01:02Z).

## §4. Sổ + median chain

### §4.1 Sổ distinct-seq (đề xuất, parent quyết)

- Ledger gốc `distinct-seq-ledger.json` (bản sao 261-proposed) đã xác minh pristine: as_of 261, seen_c2 220, seen_dat 217, occ 341/360 — KHỚP parent-261 (l).
- Attempt2: 2/2 DAT, seq mới **[127]** (365 đã có trong sổ). Output: `distinct-seq-ledger-262-proposed.json` trong kit.
- Đề xuất: **217/220 → 218/221 distinct, occ 341/360 → 343/362, valid_rounds_p3 76 → 77**.

### §4.2 Median chain (đề xuất, parent quyết)

- Output: `median-chain-262.json` trong kit. verified_core **n 74 → 75, mean 48,1622 → 48,24**, min 39,0, max 60,0, over60 0; claimed 80 (79+1); **gap GIỮ 5**; problems 34 = 34; Xcheck LECH giữ nguyên 2 (141, 142).
- Kiểm tay: (48,1622×74 + 54)/75 = 48,24 ✓. Valid_medians cuối [..., 51.0, 46.0, 54.0].

### §4.3 Chuỗi (b) — đề xuất, parent quyết

- **labellag (b): đề xuất GIỮ 10** (theo quy ước 260/261: attempt sạch nhưng không thêm (b) → không tăng). **Caveat:** tiền lệ 257/258 (tăng khi sạch: 8→9, 9→10) thì cho 10→11 — để parent quyết; T4-260/261 ghi GIỮ 0 cho lag5 (b) dù 0 occ, mâu thuẫn với luật 257 — chưa rõ T4-260/261 sai hay đổi luật; parent (l)-260/(l)-261 không nhắc chuỗi (b).
- **lag5 (b): đề xuất GIỮ 0** (mức sàn; đợt bẩn không nối lại chuỗi sạch). Attempt2 có 6 occ (2 event, toàn skp=0, M=[19]/[24] khác M=[29] của 255/258) — cùng mẫu 255/258: 6 occ làm ĐỨT chuỗi. Bối cảnh đã tra: 255 đứt 7→0 (6 occ); 257 nối 0→1 (0 occ); 258 đứt 1→0 (6 occ); 259 0 lượt hợp lệ nên GIỮ 0; 260/261 0 occ nhưng T4 ghi GIỮ 0.

## §5. Lớp B + spike

- Attempt1: B5 vi phạm (RAM min 457 MB; 7 mẫu <500 MB; 81/103 mẫu <1024 MB); B1/B2/B3/B4 ĐẠT.
- Attempt2: **class B ĐẠT 5/5** (RAM min 1.062 MB; 0 mẫu <500 MB và 0 mẫu <1024 MB).
- Không có spike nào trong yên #127 vượt ngưỡng lớp B (attempt2 load1_max 2,97 < 3,0 — sát ngưỡng 0,03; lần thứ hai liên tiếp lượt hợp lệ có load1_max sát ngưỡng 3,0: 261 là 2,94, 262 là 2,97 — T4-261 §5).
- T5-262 §0: RAM-min 261 đầy đủ = 192.348 main / **346.636 live** (live frozen 430.532 của T9-261 BỊ THAY THẾ bởi 346.636 @23:11:24Z trên #230); B2 #72 đầy đủ = 526 spike FROZEN ĐỨNG; Live #80 đầy đủ = KHÔNG ĐẠT (166 mẫu, max 3.361.192 = 53,42% GUARD; tổng live 8.637). T4 không phán lại các số này (thuộc T5).

## §6. POSTBOOT / (m) / ENOSPC / Replay / pin / RAM-min / STALE / Marker / CA / F-218 / (c2)

(T4 chỉ tổng hợp từ các luồng đã nộp; các số này thuộc owner — parent quyết.)

- **POSTBOOT #232:** T56-262 `POSTBOOT_PASS-f0926429` (1.080 B, ghi 00:39:57Z — sau khi 2 attempt xong): **PASS** (verify exit 0 lúc 00:02:33Z; poll0 FAIL 23:56:02Z exit 1 lúc boot+1m56s — thiếu 3 lib + GST 32 file + 10/13 gói apt, replay mới bắt đầu). T56-262 chưa nộp LIMITS nên POSTBOOT #232 là PASS (chưa FINAL — FINAL khi #232 chết). T5 flag không tồn tại trong lúc polling nên gate0 dùng T4 check-only (xem §0).
- **(m):** T2-262 đề xuất (m) #230 = 1 FINAL (n 119/140 → 120/141); (m) #231 = 0 FINAL; (m) #232 RAW = 1 (chưa FINAL). T7-262 kiểm lại (m) #230 KHỚP PARENT (d)-261 từng số. T4 KHÔNG phán lại.
- **ENOSPC:** T2-262 đề xuất ENOSPC #230/#228/#229 = UNDETERMINED FINAL; chuỗi 130 / set 75 / consecutive 65. T01-262: ENOSPC #231 relaunch = 3 @23:40:30Z. T4 không phán lại.
- **Replay:** T5-262 đề xuất Replay #229 = FULL FINAL (chuỗi FULL 4 → 5); Replay #228 = UNDETERMINED (không phán được). Chuỗi FULL 4 (T2-262).
- **Pin:** T5-262 đề xuất Pin #229 = KHÔNG GHIM FINAL; Pin #230 = KĐDK. E-247 GIỮ 11.
- **RAM-min 262:** chưa có (T5-262 chưa đo xong / T9-262 chưa nộp) — T10/parent đối chiếu.
- **STALE:** neo parent-261 (g) GIỮ 24 — T56-262 chưa nộp nên chưa có số mới.
- **Marker:** neo parent-261 (g) 152 — T01-262 §5: T01 KHÔNG tự cộng #230 vào marker đợt 262, parent quyết ở §14.2-262.
- **CA:** T7-262: **CA #94 CHƯA PHÁN** (run 31032eed đang chạy); CA #93 = KHÔNG TÍNH (parent đã quyết — T7 kiểm lại KHỚP). **F-218 GIỮ 46; (c2) GIỮ 11** (chưa có case mới vì CA #94 chưa phán).
- **OUTAGE:** T2-262: tổng **GIỮ 23**, gap max 1.799,930 s (< 1.900 s) — KHÔNG MỚI.
- **Backfill (T1-262):** revert VẪN ĐỨNG (lần đọc #11, NULL ổn định lần 8 liên tiếp sau REVERT #2); Phantom 17 → 16 (run ab6aece3 ĐÃ BỊ PRUNE); sub-60 W262 = 31 run / tổng cf 383.

## §7. DECODE / W1 / (A) / sampler

### §7.1 (A) + sampler

- **(A) KHÔNG ĐẠT — 2 MẪU RMS=0 Ở PASS d, 0 CHUỖI ≥3, CHUỖI (A) ĐỀ XUẤT 3 → 0 (GÃY — lần đầu tái diễn kể từ 258; parent quyết ở §14.2-262).** Theo P3-262 §13.1: pass d idx 704/705 (t 26.996,6 / 27.082,5 ms, ctxT 16,443 / 16,521, ph 290,5, rms=0, peakHz=388) — khoang đói 931,9 ms giữa idx 703 → 704, ctxT jump +0,801 s, ph ĐÓNG BĂNG ở 290,5; cả 2 mẫu đều SAU tiếng đầu (d idx 153) nên tính theo lệ (A). Đây là lần đầu tiên kể từ 258 mà điều kiện thứ hai xảy ra: đóng băng ở vùng hold + recorder đọc được rms=0 khi tỉnh dậy. Các pass khác: 0 mẫu rms=0 trong vùng hold ph 290,5–290,6. Khoang đói lớn nhất (long, 934,2 ms — lớn hơn khoang của d đúng 2,3 ms) KHÔNG thành mẫu vì ở ph 295,67, không phải vùng hold — vị trí đóng băng mới là yếu tố phân biệt, không phải độ dài khoang. Tải hệ thống KHÔNG giải thích được (A) tái diễn (máy đợt này yên hơn hẳn; drift cải thiện nhiều) — nhất quán với kết luận 258/259/260/261.
- **Marker S1 TRỄ 17 s** (P3-262 §13.1): marker DECODE đầu (smoke S1) 23:46:08Z = +10m17s sau mở đợt, SAU mốc 10 phút (23:45:51Z) 17 s. Nguyên nhân: build + suite chậm hơn (build xong 23:43:21Z, suite xong 23:45:51Z, AB-NOFIX xong 23:46:03Z, smoke khởi động ngay 23:46:08Z không chờ qua mốc — slot (A) 23:35:51–23:45:51Z là slot "tránh tải nặng", không phải luật cấm đo sau 10 phút). Ghi nhận để parent biết; không ảnh hưởng verdict (smoke + driver đều exit=0, không abortedW1).
- **Sampler v2 KHÔNG CHẠY** (theo `early-rate262.log` của P3: early-rate long+a 2/16 = 12,5% ≤ 15%, quyết 00:09:34Z). Đây là đợt đầu tiên sampler v2 không chạy kể từ khi nó chạy lại ở đợt 261 (lần đầu kể từ 256).

### §7.2 DECODE — cửa thật P3 §13.1 + quét đối chiếu ×2

**Cửa thật theo P3-262 §13.1 (LIMITS 52.879 B / `13ff3b29`, nộp 00:54:53Z):**

| Cửa | Khoảng | Nguồn |
|-----|--------|-------|
| S1 (smoke) | 2026-12-08T23:46:08Z – 23:49:23Z | `smoke262-start.log` (marker DAT 23:46:08Z) → probe log `exit=0 23:49:23` (marker gỡ ~23:49:23Z); smoke att1 exit=0, KHÔNG có cửa ABORTED |
| G1 (khe) | 23:49:23Z – 23:49:33Z (10 s) | marker tắt giữa smoke-end và driver-start |
| D1a (driver, bị reboot ngắt) | 23:49:46Z – 23:54:08Z | `driver-262-start.log` 23:49:46Z (marker DAT) → long #231 HOÀN THÀNH 23:54:08Z (KET LUAN), driver bị reboot #51 giết giữa long→a |
| D1b (driver chạy lại) | 23:56:05Z – 2026-12-09T00:27:10Z | driver khởi động lại #232 23:56:05Z (marker DAT lại) → long chạy lại + a/b/c/d, 5/5 OK att1 trên #232; marker GO 00:27:10Z |
| GO | 00:27:10Z | `driver-262.log` marker GO |

- Khe 13 s [23:49:33Z, 23:49:46Z] KHÔNG thuộc cửa P3 nào (giữa G1-end và D1a-start) — T4 không quét khe này (theo đúng định nghĩa cửa của P3).
- **D1 bị reboot #51 ngắt giữa chừng** (khác 261: không reboot giữa D1; giống 260: reboot #227 giữa D1). Long #231 HOÀN THÀNH (KET LUAN 23:54:08Z: records 6.134, sounding 5.629, RMS 0,1112–0,5442; drift THO n=5.625 med=0,148 p90=0,430 max=0,919; holdMaxSec 2,850 s; playOk Δ=353; playFalse Δ=0; bundle kGV2iAMw → kGV2iAMw; frozen 4.261/6.134) — nhưng JSON này bị ghi đè khi driver chạy lại long trên #232 (run-all262.sh chạy long TRƯỚC khi kiểm json_ok — thiết kế script, không phải lỗi vận hành); P3 đọc trực tiếp từ JSON gốc + probe log TRƯỚC khi ghi đè và ghi lại ở §13.1 làm bằng chứng duy nhất. Long #231 KHÔNG tính vào pool driver 262 (pool chỉ tính long #232 — cùng mẫu 260). **Dị thường 2 giây:** dòng KET LUAN long #231 ghi 23:54:08Z — 2 s SAU btime boot mới 23:54:06Z; nguyên nhân chưa rõ (có thể đồng hồ/RTC lúc reboot); JSON + KET LUAN đầy đủ nên vẫn coi long #231 là hoàn thành.
- Marker DECODE stale do reboot #51 đã được P3 gỡ tay 23:56:03Z trước khi chạy lại driver (P3-262 §13.2) — không còn marker stale nào sót lại sau đợt.
- `decode-scan262.py` của P3 lúc quét vẫn mang cửa 261 hardcode (S1 epoch 1796762729 = 20:45:29Z 08/12) — P3 quét bằng `decode-scan262.py` đã sửa tay theo cửa thật (quét 00:47:54Z, 380.208 file); file `decode-scan262.py` trong kit P3 chưa được cập nhật — không dùng làm nguồn.
- T7-262: DECODE tự kiểm 0 F (theo định nghĩa hẹp của T7 — chỉ kiểm file T7 viết trong cửa). T5-262 tự báo 0 vi phạm DECODE/W1.

**Kết quả quét đối chiếu ×2 của T4 với cửa thật P3 §13.1 (`scan-windows-262.py` + `scan-windows-262-outer.py`, WINS = S1/G1/D1a/D1b của P3):**

| Cửa | Quét 1 (00:56:01–00:59:14Z) | Quét 2 (00:59–01:01:21Z) | P3-262 §13.2 (quét 00:47:54Z) | Kết luận nhóm |
|-----|------------------------------|--------------------------|-------------------------------|---------------|
| S1 | mtime hid=3 (P3 smoke262-start.log, P3 smoke json, **T9 START.txt**); birth=3 (toàn P3) | giống hệt | 4 file: P3 3 + T9 1 | P3 + T9 → **T9 là 1 F** (P3 là người đo, không tính) |
| G1 | mtime hid=1 (P3 smoke log biên); birth=2 (**P4** scratch parity262-runrun2/3-attempt4-stdout.log) | giống hệt | 3 file: P4 2 + P3 1 biên | P3 + P4 → 0 F theo tiền lệ (xem caveat) |
| D1a | mtime hid=2 (driver-262-start.log, driver-262-nohup.out); birth=4 (+ driver-262.log, probe long log) | giống hệt | 5 file, toàn P3 | P3 → 0 nhóm mới |
| D1b | mtime hid=10 (early-rate, probe long log, long json, probe a/b/c logs + jsons a/b/c/d); birth=8 (probe a/b/c/d logs + jsons a/b/c/d) | giống hệt | 12 file, toàn P3 | P3 → 0 nhóm mới |
| repo-1 | 0 file trong S1/G1/D1a/D1b (trừ dist=0) | giống hệt | 0 file | 0 |

- Tổng file quét của T4: quét 1: mtime=397.501 / birth=397.509; quét 2: mtime=397.733 / birth=397.771 (chênh do các luồng khác tạo/xóa file giữa hai lần quét — nội dung các cửa giống hệt). Output kit: `scan-windows-262-out.txt` (md5 `36adabd8ca536541b94953491cfb3cb0`), `scan-windows-262-outer-out.txt` (md5 `253e6a9186f0f4b96d99fe9f49af9d78`) — cả hai 4.595 B, stderr rỗng.
- **Chênh lệch duy nhất giữa quét T4 và quét P3 là quy ước biên cửa:** T4 dùng khoảng nửa-mở [bắt đầu, kết thúc) nên long JSON birth 23:54:08Z (= biên cuối D1a) không nằm trong D1a theo birth (nhưng mtime 00:00:23Z của nó nằm trong D1b), và driver-262.log mtime 00:27:10Z (= biên cuối D1b) không nằm trong D1b theo mtime (nhưng birth 23:49:46Z của nó nằm trong D1a). P3 đếm cả hai file vào D1a/D1b (biên đóng). **Không chênh lệch về nhóm nào cả** — mọi file đều là P3.
- Quét lần đầu của T4 (00:47–00:51Z, cửa tái dựng: G1 kết thúc 23:49:46Z, D1 gộp [23:49:46Z, 00:27:10Z]) cho cùng nhóm mọi cửa (S1: P3+T9; G1: P3+P4; D1: P3; repo-1: 0) — kết quả lưu `scan-windows-262-recon-out.txt` (md5 `314d7c6a9154ccef8dacf15dd0cb528e`) và `scan-windows-262-recon-outer-out.txt` (md5 `445bda0beca3b760fed4484c13c160e4`) trong kit để làm bằng.
- **Xác minh chi tiết:** T9 START.txt birth 23:40:30Z (trước S1), **mtime 23:46:13.323Z — trong S1** (T9 ghi lại file START trong lúc S1; cùng mẫu F-261-T7-1 / F-261-P4-1: file sinh trước S1 nhưng ghi trong S1 vẫn tính). P4 2 file: birth 23:49:30.155Z / 23:49:30.206Z — **trong G1 [23:49:23Z, 23:49:33Z]**; mtime 00:37:33Z (sau GO, ghi cuối run parity) — P4 bắt đầu run trong khe 10 s giữa S1 và D1a.
- **Caveat G1 (P4):** theo tiền lệ 261, file trong G1 = 0 F (G1 không phải cửa đo). P3-262 §13.2 ghi rõ điểm phân biệt: P4-261 được tính vì file có **mtime trong S1**; ở đây file P4 chỉ có **birth trong G1, mtime 00:37:33Z ngoài mọi cửa** → 0 F theo tiền lệ. P3-262 đã ghi nhận 2 file P4 birth trong G1 để parent phán; T4 xác minh độc lập ×2 KHỚP (cùng 2 file, cùng birth 23:49:30Z, cùng mtime 00:37:33Z). T4 đề xuất theo tiền lệ: **P4 không tính**.
- **Kết luận DECODE:** T4 xác minh độc lập 2 lần **KHỚP VỀ NHÓM mọi cửa thật của P3-262 §13.1** (S1: P3+T9; G1: P3+P4; D1a/D1b: P3; repo-1: 0) — khớp cả với quét của P3-262 §13.2 (chỉ khác quy ước biên cửa, xem trên). Đề xuất (parent quyết): **DECODE 127 → 128 (1 F: T9 qua S1; + 0 F nhóm MỚI trong D1a/D1b; G1 0 F theo tiền lệ)** — KHỚP đề xuất của P3-262. (261: 121 → 127, 6 F — parent cộng thêm P4-261 vì file P4 có mtime trong S1; đợt này P4 chỉ có birth trong G1 nên không cộng.)

### §7.3 W1 — 2 cửa, SẠCH, 0 sự kiện

- Cửa (quy ước 261: [giờ mở gate, giờ attempt-done]): **W1-1 [2026-12-09T00:27:26Z, 2026-12-09T00:31:04Z]** (attempt1); **W1-2 [00:31:32Z, 00:35:05Z]** (attempt2).
- Quét `scan-windows-262-w1.py` 00:38:53Z–00:44:23Z (397.127 mtime / 397.139 birth file; stderr rỗng): **cả hai SẠCH** — mtime repo-1=0, hidden_files (trừ round262-t4)=0; birth-time=10 mỗi cửa, toàn file của chính T4.
- **0 sự kiện, KHÔNG có F-262-T4-* mới.** Chuỗi 0-vi-phạm đề xuất **GIỮ 0**.
- Output kit: `scan-windows-262-w1-out.txt` (2.814 B, md5 `b5af617f`), copy sau gate #5 CLEAR 00:44:27Z.
- Khác 261: W1-261 có 1 sự kiện (F-261-T4-1: T9 1 file trong W1-1); W1-262 sạch hoàn toàn.

## §8. Đối chiếu chéo các luồng

Đã đọc lúc T4 đóng (00:51–01:02Z): T01-262 (52.790 B / `ce0ce7b8`), T1-262 (14.013 B / `d591588f`), T2-262 (25.682 B / `d38998d2`, .done ~00:36Z), T5-262 (54.799 B / `26d49bd2`, .done ~00:39Z), T7-262 (26.303 B / `5e6868c5`), P3-262 (52.879 B / `13ff3b29`, .done 00:54:53Z). Chưa nộp: P1, P2, P4, T56, T8, T9-262.

- **T01-262** (survey #231, 12/12): #230 chết ~23:34:03Z, sống 6.380 s; KHÔNG run nào chạy lúc #50 → không triple requeue → (m) #231 RAW = 0; ENOSPC #231 relaunch = 3 @23:40:30Z; Balloon đã cao (5.588.428 kB, headroom ~855 MB dưới CEIL). T01 xác minh #50 độc lập.
- **T1-262:** backfill VẪN REVERT (lần đọc #11, NULL ổn định lần 8); Phantom 17 → 16 (prune ab6aece3); sub-60 W262 = 31 run / tổng cf 383 (query không lọc status — lần query đầu lọc `status='succeeded'` cho 29/348 là SAI định nghĩa, đã sửa).
- **T2-262:** (m) #230 = 1 FINAL đề xuất (n 119/140 → 120/141); (m) #231 = 0 FINAL đề xuất; (m) #232 RAW = 1; ENOSPC #230/#228/#229 = UNDETERMINED FINAL đề xuất; ENOSPC chuỗi 130 / set 75 / consecutive 65; Replay chuỗi FULL 4; OUTAGE tổng GIỮ 23, gap max 1.799,930 s; ghi nhận reboot #51 trong LIMITS.
- **T5-262:** Replay #229 = FULL đề xuất FINAL (chuỗi FULL 4 → 5); Replay #228 = UNDETERMINED; Pin #229 = KHÔNG GHIM đề xuất FINAL; Pin #230 = KĐDK; E-247 GIỮ 11; RAM-min 261 đầy đủ 192.348 main / 346.636 live (live frozen 430.532 của T9-261 BỊ THAY THẾ); B2 #72 = 526 spike FROZEN ĐỨNG; Live #80 = KHÔNG ĐẠT (166 mẫu, max 3.361.192 = 53,42% GUARD; tổng live 8.637); dấu hiệu đóng băng #230: 4 daemon dừng viết đồng loạt ~23:26:27Z, 456 s trước khi #230 chết; T5 tự báo 0 vi phạm DECODE/W1; #51 ghi nhận, T5 không phán.
- **T7-262:** CA #94 CHƯA PHÁN (run 31032eed đang chạy); CA #93 KHÔNG TÍNH (parent đã quyết, T7 kiểm lại KHỚP); (m) #230 = 1 RAW, T2-262 phán FINAL, T7 kiểm lại KHỚP từng số; DECODE tự kiểm 0 F; **poll gate mới 1 s** (từ 5 s) + kill -9 ngay + hard cutoff sched+9m00s — nợ 262 từ (n)-261, ĐÃ LÀM.
- **P3-262 (ĐÃ NỘP 00:54:53Z, 52.879 B / `13ff3b29`):** (A) KHÔNG ĐẠT — 2 mẫu RMS=0 ở pass d, chuỗi (A) đề xuất 3 → 0 (GÃY); cửa thật S1/G1/D1a/D1b (§13.1); DECODE đề xuất 127 → 128 (1 F: T9); sampler v2 KHÔNG CHẠY (early-rate 2/16 = 12,5%); long #231 hoàn thành nhưng JSON bị ghi đè; marker S1 trễ 17 s; P3 tự kiểm 0 vi phạm; P3 bị BLOCKED 1 episode 00:28:55Z–00:37:03Z (chờ W1 xóa rồi mới chạy phân tích 00:37:07Z). T4 xác minh độc lập ×2 KHỚP về nhóm mọi cửa với P3-262 §13.2 (xem §7.2).
- Không có mâu thuẫn nào giữa các luồng đã nộp về các số T4 dùng (T2/T5/T7 khớp nhau về (m) #230, ENOSPC, Replay; T7 kiểm lại CA #93 khớp parent-261).

## §9. F mới

- **KHÔNG có F-262-T4-* mới.** W1 sạch cả 2 cửa; DECODE: T9 (S1) và P4 (G1, caveat §7.2) là file của luồng khác trong cửa DECODE — theo quy ước, DECODE F thuộc P3/T10 đếm, không lập F-262-T4-*.
- Không có vi phạm gate nào của T4 trong đợt (0 lần BLOCKED).

## §10. Gate log

Gate bắt buộc trước MỖI lần ghi vào repo-1 hoặc kit (script `gate262.sh`, 6 marker: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE, round262-t4/W1-ACTIVE, round262-t4/DECODE-MEASURING, hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING). **0 lần BLOCKED.**

| # | Giờ (Z) | Trước lần ghi | Kết quả |
|---|---------|---------------|---------|
| 1 | 23:41:25Z | POLL_TEST + khởi động poller/monitor | CLEAR (6/6) |
| 2 | 00:38:03Z | chạy `distinct-seq-262.py` | CLEAR |
| 3 | ~00:38Z | chạy `build-median-chain-262.py` | CLEAR |
| 4 | 00:38:53Z | chạy quét W1 (`scan-windows-262-w1.py`) | CLEAR |
| 5 | 00:44:27Z | copy `/tmp/scan262-w1.txt` vào kit | CLEAR |
| 6 | 00:46:43Z | sửa WINS trong `scan-windows-262.py` (cửa tái dựng) | CLEAR |
| 7 | 00:47:01Z | sửa WINS `scan-windows-262-outer.py` + chạy quét DECODE #1 | CLEAR (xác nhận sau sửa) |
| 8 | 00:51:02Z | copy `/tmp/scan262-1.txt` + `/tmp/scan262-2.txt` vào kit | CLEAR |
| 9 | 00:52:21Z | viết LIMITS này vào `docs/` (bản đầu, cửa tái dựng) | CLEAR |
| 10 | 00:56:01Z | sửa WINS `scan-windows-262.py` + `scan-windows-262-outer.py` theo P3 §13.1 (cửa thật) | CLEAR |
| 11 | 01:01:32Z | lưu kết quả quét P3-window vào kit (đổi tên bản recon + copy bản mới) | CLEAR |
| 12 | 01:01:44Z | sửa LIMITS (đính chính DECODE 127→128 + (A) KHÔNG ĐẠT + cửa thật P3) | CLEAR |
| 13 | 01:03:24Z | chốt LIMITS + tạo `.done` + viết paths file | CLEAR |

- **2 lần sửa WINS không có gate-check riêng ngay trước đó:** (a) lần sửa WINS trong `scan-windows-262-w1.py` chạy sau gate #3 ~1 phút; (b) lần sửa WINS trong `scan-windows-262-outer.py` (qua exec python) chạy sau gate #6 ~1 phút. Cả hai khoảng đều không có marker nào xuất hiện (DECODE đã GO 00:27:10Z, W1-ACTIVE đã dỡ 00:35:05Z); gate ngay sau mỗi lần sửa xác nhận CLEAR. Ghi theo mẫu 261 (T4-261 cũng ghi caveat tương tự).
- **1 lần ghi kit không qua gate:** copy `b.json` từ kit 261 vào kit 262 lúc ~23:43Z (setup) không chạy gate262.sh riêng. Kiểm lại: không marker nào hiện lúc đó (S1 chưa mở — 23:46:08Z; W1 chưa mở); check-files sau đó rc=0. Bài học: mọi lần ghi vào kit đều phải qua gate, kể cả copy file setup (xem §12).
- Các lần ghi khác vào kit (khởi động poller i1/i3, ghi attempt-done, ledger/median-chain output) đều nằm sau các gate trên, trong khoảng không có marker.

## §11. Neo cho T4-263 (đề xuất, parent quyết)

- Yên #127: 1 lượt hợp lệ (attempt2-f0926429); chuỗi lượt hợp lệ **3**; chuỗi 0-valid **0**; **P3' 80**.
- Sổ: **218/221 distinct, occ 343/362, valid_rounds_p3 77**.
- Median chain: verified_core **n 75, mean 48,24, gap 5**; claimed 80.
- Labellag (b) chuỗi **GIỮ 10** (caveat §4.3 — parent quyết 10 hay 11); lag5 (b) chuỗi **GIỮ 0**.
- W1: 2 cửa SẠCH; chuỗi 0-vi-phạm **GIỮ 0**.
- DECODE: **128** (đề xuất; +1 F: T9 qua S1; D1a/D1b 0 nhóm mới; G1 0 F theo tiền lệ — P4 birth trong G1, mtime sau GO).
- Sampler v2: **KHÔNG CHẠY** đợt 262 (early-rate 2/16 = 12,5%).
- (A): **KHÔNG ĐẠT** đợt 262 (2 mẫu RMS=0 pass d); chuỗi (A) đề xuất **3 → 0 (GÃY)**.
- Boot: #232 f0926429 (btime 1796774046) — còn sống lúc T4 đóng; reboot #51 chưa phán (T2/T01/parent).
- Poller: resume đã ghi BOOT-DOI — kit 263 giữ lại khối này.

## §12. Vận hành / bài học

1. **Monitor lần 1 + lần 2 (setsid) chết ngay không rõ nguyên nhân; lần 3 (plain nohup, pid 3889, ~23:56:24Z) chạy được.** Cùng mẫu đợt 261 (monitor lần đầu thất bại bí ẩn). Lần 2 chết trong ~15 s sau khi khởi động bằng setsid — có thể do teardown của exec trước (drain timeout) giết process group, không phải lỗi monitor. Ghi vào LIMITS để T4-263 dùng plain nohup ngay từ đầu (không setsid).
2. **Poller resume không phát hiện reboot bằng phép so sánh PREV_BOOTID** (giới hạn thiết kế cũ) — đã khắc bằng dòng BOOT-DOI ở tầng resume (§1.3). Nợ kit 262 ĐÃ TRẢ.
3. **Exec `sleep 600` (proc_3918ae2fb869) bị gián đoạn bởi runtime restart trùng reboot #51** — chỉ là sleep + đọc, không mất dữ liệu.
4. **Lúc 23:55:52Z một lần exec báo `poll-t4.log: No such file or directory` thoáng qua** nhưng file vẫn còn nguyên (3.139 B) — glitch môi trường, không phải xóa thật.
5. **Check-files lúc đầu thiếu b.json** (chưa copy từ kit 261) — đã copy và kiểm rc=0 trước khi gate mở lần đầu. Xem thêm caveat gate ở §10 (copy b.json không qua gate riêng).
6. **Kit 262 dựng từ kit 261 bằng copy + sed 261→262 + sửa tay:** DEADLINE_S `2026-12-09 01:30:00 UTC`; PHASE_SPLIT_END_S `2026-12-08 23:45:51 UTC`; monitor END_S `2026-12-09 01:35:00 UTC`; T5FLAG fallback round262-t56; build-median-chain range(128,263)/range(139,263), `_claimed = 79 + _n262`; thêm khối BOOT-DOI vào poll-wait. Syntax check OK cho mọi script.sh/.py; `check-files-262.sh setup-test` rc=0 (mọi md5 analyzer/probe/config khớp); POLL_TEST=1 rc=7 đúng thiết kế (poll #1 test 23:41:27Z: boot d958ab63, load1 2,93, RAM 1.123 MB, tree YES, apt=1).
7. **D1 bao gồm reboot #51** — lần đầu tiên (theo hồ sơ T4) cửa D1 bị reboot cắt ngang: driver bị giết 23:54:06Z, khởi động lại 23:56:05Z trên boot mới, vẫn hoàn thành 5/5 OK. Marker stale (driver #231) được driver #232 touch lại. T4 ghi nhận cho P3-263: driver nên ghi rõ marker stale vào log khi restart (hiện chỉ có dòng "marker DAT" 23:56:05Z, không ghi marker cũ stale).
8. **P3-262 nộp LIMITS lúc 00:54:53Z (52.879 B / `13ff3b29`) — SAU khi T4 viết LIMITS lần đầu (00:52Z).** T4 đã đọc §13.1/§13.2 của P3, sửa lại DECODE từ 127 → 129 (sai: đếm cả P3) thành **127 → 128 (1 F: T9)** — P3 là người đo nên không tính (tiền lệ 261: P3 đề xuất 5 F ngoài P3, parent cộng P4-261 thành 6 F vì file P4 có mtime trong S1), và quét lại ×2 với cửa thật P3 §13.1 (S1/G1/D1a/D1b) thay cho cửa tái dựng — kết quả KHỚP về nhóm mọi cửa. Bài học: không đóng LIMITS khi P3 chưa nộp nếu còn trong hạn nộp sớm — chờ P3 rồi đối chiếu, đừng đóng bằng cửa tái dựng.

## §13. Đề xuất

- **(a)** Chấp nhận yên #127: attempt2-f0926429 hợp lệ; chuỗi lượt hợp lệ 2 → 3; P3' 79 → 80.
- **(b)** Chấp nhận sổ 218/221, occ 343/362, valid_rounds_p3 77; median n 75 mean 48,24 gap 5.
- **(c)** Labellag (b) chuỗi GIỮ 10 (caveat: tiền lệ 257/258 cho 10→11 — parent quyết); lag5 (b) chuỗi GIỮ 0.
- **(d)** W1: 2 cửa SẠCH, 0 sự kiện, chuỗi 0-vi-phạm GIỮ 0; không lập F-262-T4-*.
- **(e)** DECODE: 127 → 128 (1 F: T9 qua S1) theo tiền lệ G1 = 0 F và P3 không tính (người đo); **caveat P4 trong G1** (§7.2): 2 file P4 chỉ có birth trong G1, mtime sau GO → 0 F theo tiền lệ (khác P4-261: mtime trong S1 nên tính) — P3-262 đã ghi nhận để parent phán; T4 xác minh ×2 KHỚP.
- **(f)** **Khe yên sau reboot: KHÔNG cần luật mới** (bằng chứng §3.3 — cửa DECODE đã che giai đoạn tải lại sau reboot; gate mở ngay poll đầu sau GO). Điều kiện kích hoạt xem lại: nếu reboot xảy ra SAU GO (giữa GO và attempt) thì T4-263 phải xem lại luật (ghi rõ trong brief 263).
- **(g)** Sampler v2 chạy ở 261 nhưng không chạy ở 262 — P3 xem lại ngưỡng early-rate 15% (long+a 2/16 = 12,5% đợt này) hay do driver bị reboot cắt ngang.
- **(h)** T4-263: dùng plain nohup cho monitor ngay từ đầu (bỏ setsid); giữ khối BOOT-DOI trong poller; gate-check trước MỌI lần ghi kit kể cả copy setup.
- **(i)** Reboot #51: chờ T2-262/T01-262/parent phán (T4 chỉ xác minh độc lập, §14).

## §14. Reboot #51 — T4 xác minh độc lập trên đĩa (KHÔNG phán reboot thật)

- **#231 → #232, ~23:54:06Z.** btime mới **1796774046** (= 23:54:06Z), boot_id mới **`f0926429-392a-43d9-b74e-780ad611928a`**. Xác minh lúc 23:55:28Z trên đĩa: `uptime -s` = 23:54:06Z (= btime); /proc/1 start 23:54:24.649Z (+18 s sau btime); journal chỉ idx 0 = #232 (first entry 23:54:24Z); wtmp 1 dòng `reboot system boot 7.0.0-56-generic Tue Dec 8 23:54 still running`, wtmp begins 23:54:24Z; /tmp wipe (chỉ còn 1 entry `round262-p1` mới sau reboot); kernel GIỮ 7.0.0-56-generic; **#231 sống 1.203 s** (1796774046 − 1796772843).
- T2-262 đã ghi reboot #51 trong LIMITS của họ; T5-262 §0 ghi T01-262/T9-262 xác minh #51 (T5 không phán lại). T4 KHÔNG phán #51 là reboot thật hay không — thuộc T2-262/T01-262/parent (tiền lệ 259/260: T2 phán, parent quyết).
- Hệ quả với T4: poller i1 + monitor lần 1 chết theo #51; /tmp wipe (log trung gian trong /tmp trước reboot đã mất — chỉ còn các file đã copy vào kit); poller resume i3 ghi BOOT-DOI (§1.3).

---
*T4-262 — nộp ~01:04Z 09/12/2026 (trước hạn nộp sớm ~01:35:51Z). 3 cờ: LIMITS này + `.done` + paths file (xem handoff). Bản LIMITS đầu viết 00:52Z dùng cửa tái dựng; bản này đã đính chính theo P3-262 §13.1 (nộp 00:54:53Z) — xem §12 mục 8.*
