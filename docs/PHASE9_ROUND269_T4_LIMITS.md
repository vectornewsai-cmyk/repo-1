# T4-269 — Yên #133 + W1 — LIMITS

Đợt 269 mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07); hạn nộp sớm ~04:35:51Z (FREEZE). T4 nộp 04:40Z — SAU FREEZE ~4 phút (3 attempt chạy tới 04:26:57Z, poller tự thoát; xem §2.5), TRƯỚC hạn cứng ~55 phút.
Boot lúc mở #248 (btime 1796870107 = 02:35:07Z, boot_id be72c7f7-f8fc-4e1b-89f4-3b987929946e — T4 kiểm trực tiếp /proc/stat + boot_id lúc 02:41Z; T1-269 xác minh 02:42Z KHỚP brief). Reboot #67 (#247→#248, 02:35:07Z, ~44 s TRƯỚC khi đợt mở — T1-269). **Reboot #68 (#248→#249, 02:52:04Z, GIỮA đợt; #248 sống 1.017 s; btime 1796871124, boot_id bb895581-e9fb-434c-bca7-c4625ccea1d0 — T4 kiểm trực tiếp 02:53Z; T1-269 xác minh 02:58:33Z + 03:00:56Z).** Poller T4 chạy trên #249 từ 02:53:25Z (boot lúc mở #248 đã chết trước khi poller chạy). **Không có reboot #69 tới lúc T4 đóng** (btime/boot_id kiểm lại 04:34:39Z vẫn #249).
Kernel: 7.0.0-56-generic (kiểm trực tiếp `uname -r` lúc đóng; T01-269 xác minh GIỮ xuyên suốt các boot). /tmp WIPE: tổng 13 sau #66 (parent (g)-268) → 14 sau #67 → **15 sau #68** (T5-269 xác nhận trực tiếp: `/tmp/waiter269.log` + `/tmp/waiter269.sh` của T7 mất theo #68; T56-269 §9 xác nhận).

## §0. Verdict (parent phán FINAL ở §14.2-269)

- **Yên #133: 0 LƯỢT HỢP LỆ — 3/3 attempt đã dùng, không lượt nào hợp lệ.** Gate mở 3 lần (poll #109/#110/#111, 04:14:58Z/04:19:24Z/04:23:12Z — lần đầu sau 1 giờ 39 phút kẹt). Attempt1: probe exit=3 (pass-timeout ở pass 10, renderer kẹt rAF 120 s; 9/20 pass, partial JSON có). Attempt2: 20/20 pass, probe exit=0, dữ liệu đầy đủ — NHƯNG lớp B VI PHẠM (B5: RAM min 478 MB < 500 MB, 1 mẫu 04:21:08Z). Attempt3: 20/20 pass, probe exit=0, dữ liệu đầy đủ — NHƯNG lớp B VI PHẠM (B5: RAM min 492 MB < 500 MB, 1 mẫu 04:23:36Z). **Ngân sách 3/3 đã dùng. Chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 2 → 3. P3' GIỮ 82. Sổ + median chain GIỮ NGUYÊN** (xem §6).
- **Số đo tham chiếu (KHÔNG dùng chốt ngưỡng — cả 2 lượt đều nhiễm):** attempt2 tickCost median 42,0 (mean 46,49; min 26; max 122; over60 104/545); attempt3 tickCost median 40,0 (mean 45,24; min 26; max 105; over60 95/577). Per-pass-chunk medians: att2 median-of-medians 43,0 (mean 42,50; min 34,0; max 53,0); att3 median-of-medians 41,2 (mean 41,50; min 34,5; max 53,0). Cả hai đều nằm trong [39, 60] của chain — nhưng KHÔNG được cộng vào chain vì lớp B vi phạm (quy tắc check-classb: "Neu BAT KY muc nao VI PHAM: luot KHONG dat dieu kien yen — KHONG dung chot nguong").
- **W1-269: 3 cửa (attempt1/2/3) — 4 FILE LANE KHÁC GHI TRONG CỬA (xem §8.2).** attempt1 [04:14:59Z, 04:19:24Z]: T56 `stale269-check-0405.txt` 04:16:00Z + P2 `PHASE9_ROUND269_P2_LIMITS.md` 04:17:03Z. attempt2 [04:19:25Z, 04:23:12Z]: T8 `PHASE9_ROUND269_T8_LIMITS.md` 04:22:08Z + `.done` 04:22:12Z. attempt3 [04:23:12Z, 04:26:57Z]: 0 file lane khác. **Chuỗi 0-vi-phạm W1: T10/parent phán** (đợt 268: 0 cửa → GIỮ 0; đợt 269 có 3 cửa + 4 file lane khác — T4 không tự phán số vi phạm).
- **F-264-T4-1 (mất log poll): SỬA GỐC ĐÃ TRIỂN KHAI + KIỂM CHỨNG BẰNG THỰC THI — đề xuất ĐÓNG (xem §2.4).** Kill-test: poller test bị SIGKILL giữa lúc DECODE bật — kit log 0/5 poll, checkpoint /var/tmp 5/5 poll. **PHÁT HIỆN QUAN TRỌNG: /var/tmp là tmpfs (mất theo reboot)** — checkpoint /var/tmp KHÔNG cứu được trường hợp reboot thật (đúng kịch bản 268: #63/#64); bằng chứng: thư mục trap-test + file edit269*.py mất theo reboot #68. T4 đã chuyển checkpoint sang persistent `~/.cache/vcut-t4-checkpoints/` (ngoài cây quét, trên disk btrfs — cùng lý do parent (l)-268 duyệt /var/tmp: "ngoài cây quét repo-1 + ngoài hidden_files") và chuyển poller i1→i2 live với 0 poll mất/trùng (poll #1–#111 liên tục). Checkpoint persistent đã giữ trọn 111 poll + 3 attempt (225 dòng "poll #") qua hết đợt — KHÔNG reboot nào sau khi chuyển nên chưa có bằng chứng reboot-thật cho checkpoint persistent; T4-270 kiểm lại sau reboot kế.
- **F-266-T4-2 (trap EXIT exit=0): FIX VẪN ĐỨNG — KIỂM LẠI ĐỘC LẬP A/B/C TRÊN #249, CẢ 3 PASS** (log trap-fix-test-269.log). Parent (l)-268 ĐÃ ĐÓNG; T4-269 xác nhận không tái phát. Attempt1 exit=3 → attempt-done (không attempt-killed) — đúng hành vi fix (xem §3).
- **F-269-T4-1 (MỚI — T4 TỰ BÁO): 4 file setup của T4 có mtime trong cửa S1** (poll-wait-t4-269.sh 02:50:12Z, build-median-chain-269.py 02:50:33Z, scan-windows-269.py 02:50:33Z, monitor-269.sh birth+mtime 02:50:43Z — các lần sửa setup 8–39 s sau khi S1 mở 02:50:04Z, trước khi T4 biết marker đã bật (gate check 02:51Z mới thấy BLOCKED). P3 đếm 4 file này trong S1 9 F (§13.2a). Đề xuất T10/parent phán số F (1 sự kiện hay 4 file) — xem §9.5.
- **F-269-T4-2 (MỚI — T4 TỰ BÁO): đường dẫn stale trong `t4-attempt-inner.sh` (W=round268-t4) — TOÀN BỘ output attempt (3 JSON đo, 3 load-mid sampler log, 3 run-webkit log, 3 vite log, 3 ps-after) rơi vào kit round268-t4 thay vì round269-t4.** Hậu quả: analyzer của T4 tìm JSON ở round269-t4 → "KHONG CO JSON" cho cả 3 attempt (dù dữ liệu CÓ ĐẦY ĐỦ ở round268-t4); check "file sửa sau marker" trong inner script tìm `round266-*` (stale) và loại trừ `round268-t4` nên VACUOUS (không tìm thấy gì). Dữ liệu đã được T4 đọc trực tiếp từ round268-t4 và đối chiếu trong LIMITS này (xem §3/§4); các file được liệt kê đúng vị trí thật trong paths (xem §16).
- **F-269-T4-3 (MỚI — T4 TỰ BÁO): đường dẫn stale trong `check-classb-t4.sh` (W=round266-t4) — analyzer lớp B tìm sampler log ở round266-t4 (không tồn tại) nên B2/B5 "KHONG DANH GIA DUOC" cho cả 3 attempt.** Kết luận tự động "LOP-B-TONG: VI PHAM" ĐÚNG về tổng thể nhưng SAI về lý do: T4 đánh giá lại bằng tay với file sampler THẬT (ở round268-t4): B1 DAT, B2 DAT (load1 max 2,38/1,51/2,39 ≤ 4), B3 DAT, B4 DAT, **B5 VI PHẠM THẬT (RAM min 486/478/492 MB < 500 MB, mỗi attempt đúng 1 mẫu)**. Xem §4.
- **DECODE-269: P3 đề xuất 142 → 219 (77 F) = S1 9 + G1 6 + D1a 62 — parent phán FINAL, P4-269 đối chiếu độc lập.** Quét độc lập của T4 (03:38:30Z) KHỚP P3 về tập file hợp các cửa (trừ 3 file bị viết lại sau quét P3 + file ở giây biên do quy ước nửa-mở vs đóng — xem §9.3); T4 không đề xuất số khác. **Repo-1 trong D1a: KHỚP 9/9.** T4 = 4 file trong S1 (F-269-T4-1); T4 = 0 file trong G1/D1a. **(A): long 1.485,7 ms; a 873,4; b 608,3; c 1.812,4 (lớn nhất đợt, kèm holdLoopRestart=1); d 627,0; smoke 823,6 — 0 RMS=0; TICK DROUGHT 0.**
- **O8 cross-check: XONG — T8 3/3 FULL PASS (21/21 × 3, exit=0) trên #249, bundle DSS_eF7i; T56 đối chiếu độc lập 20/21 + 21/21 + 21/21.** F-268-T8-4 ĐÃ SỬA GỐC (P1 verify 21/21; T8/T56 verify độc lập — S2 TrackPanel true cả 3 run). Đề xuất chuỗi (parent quyết): O8 13 → 14; 84l10-clean 4 → 5; 86n2-clean 12 → 13. Xem §11.
- **Sổ GIỮ NGUYÊN (không có lượt hợp lệ):** distinct 220/223, occ 349/368, valid_rounds_p3 79; median chain n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. Labellag **(b) GIỮ 10**; **Lag5 (b) GIỮ 0**. Seq **307 vẫn MỚI HOÀN TOÀN**.
- **Lỗi của T4 trong đợt (ghi trung thực):** (1) F-269-T4-1 — 4 lần sửa setup rơi vào cửa S1. (2) Lần đầu triển khai checkpoint /var/tmp mà không kiểm tra /var/tmp có phải tmpfs không — phát hiện nhờ thư mục trap-test mất theo reboot #68; đã sửa bằng cách chuyển sang persistent. (3) Đồng bộ script kit SAU GO (03:32:54Z) đã ghi đè mtime/birth S1 của poll-wait-t4-269.sh + monitor-269.sh — bằng chứng mtime S1 của 2 file này chỉ còn trong dump quét của P3 (03:31:53Z); lần sau quét DECODE TRƯỚC khi động vào script kit (bài học (e)-268). (4) F-269-T4-2 + F-269-T4-3 — kit copy 268→269 không cập nhật 2 đường dẫn stale (round268-t4 trong t4-attempt-inner.sh; round266-t4 trong check-classb-t4.sh) — lần sau grep toàn bộ kit tìm `round26[0-9]-t4` TRƯỚC khi đợt mở (xem §15).
- **Thay đổi file ngoài do tiến trình khác (bằng chứng, KHÔNG phải T4 viết):** `preview.tsx` (03:01:30Z, fde1482c) + `stabilizePreview.ts` (03:00:09Z, rồi viết lại 03:30:45Z sau GO, md5 không đổi fd553a32) + `EnhancePanel.tsx`/`MotionPanel.tsx`/`clicktest-59p8-enhance-presets.mjs` (03:14:36–56Z) — P1-269 arm work trong cửa D1a; `tree-md5.txt` đã cập nhật 6b1aec47 → **fde1482c** lúc 03:32:54Z (SAU GO — xem §2.6).

## §1. Boot — thời gian đo + boot_id

- **#248:** btime **1796870107** = 02:35:07Z, boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e` (khớp brief; kiểm trực tiếp `/proc/stat` + `boot_id` lúc 02:41Z; T1-269 xác minh 02:42Z). Sống 02:35:07Z → 02:52:04Z (1.017 s). **Chết theo reboot #68, TRONG đợt, TRƯỚC khi poller T4 chạy.** Reboot #67 xảy ra ~44 s TRƯỚC khi đợt mở (02:35:07Z vs mở 02:35:51Z) — #67 không thuộc đợt 269 (T1-269).
- **#249:** btime **1796871124** = 02:52:04Z (giờ mới), boot_id `bb895581-e9fb-434c-bca7-c4625ccea1d0` (kiểm trực tiếp 02:53Z; T1-269 xác minh 02:58:33Z + 03:00:56Z, không đổi; kiểm lại 04:34:39Z vẫn #249). Đang sống lúc T4 đóng. **Chưa có reboot #69 tới lúc đóng.**
- **Kernel 7.0.0-56-generic** cả 2 boot (kiểm trực tiếp lúc đóng; T01-269 xác minh GIỮ xuyên suốt). **/tmp BỊ WIPE 2 lần trong đợt (#67, #68)** — tổng wipe 13 (cuối 268) → **15** (T5-269 xác nhận trực tiếp; T56-269 §9 xác nhận). Bằng chứng wipe #68: /tmp/edit269*.py + /var/tmp/t4-269-trap-test biến mất (xem §2.4).
- **dpkg.log:** 2 (trên #249 lúc poll #1, apt replay đang chạy) → **1.569 (từ poll #14, replay xong, apt=0)**. POSTBOOT #249: cờ T56 `POSTBOOT_PASS-bb895581` (1.295 B, md5 `a6a799d31846e34533f47c4877da7612`, mtime 03:33:25Z — T5-269 kiểm trực tiếp 03:37Z; T56-269 §2 xác nhận) xuất hiện poll #55 (03:33:43Z; t5flag=PASS từ poll #55). **Replay #249: REPLAY_DONE 03:30:02Z** (watcher gen 19 T56-269, pid 2103; dpkg 1.569 dòng, md5 `36635bdca656a8469216f51776fc8495`, GST 269/269, cache 180, lists 39 — T5-269 kiểm độc lập) — CHƯA FINAL-eligible (boot còn sống). POSTBOOT #247 = PASS — PHÁN FINAL (T5-269 + T56-269: cờ `POSTBOOT_PASS-9018aeb3`, 1.278 B, md5 `0c07735428183b8236cfb09a17`, mtime 20:15:13Z; #247 chết 02:35:07Z). POSTBOOT #248 = KHÔNG PASS, ĐÃ ĐÓNG (T56-269: replay XONG — dpkg 1.569 dòng, gói cuối libc-bin 02:37:59Z, md5 `b1ec271b` — NHƯNG KHÔNG CÓ poll0/poll2).
- **Reboot #67/#68 CHƯA được parent phán THẬT/KHÔNG** (T1-269, T01-269, T56-269 đều chỉ báo cáo sự kiện, không phán; parent quyết ở §14.2-269).

## §2. Poller — 2 instance, 1 lần đổi checkpoint chủ động, gate mở 3 lần

### §2.1. Lịch sử instance (từ checkpoint persistent — nguồn chính; kit poll-t4.log flush đầy đủ sau GO)

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 2198 | 02:53:25Z | #1–#13 (boot #249, checkpoint /var/tmp) | T4 SIGKILL chủ động ~03:02:3xZ để đổi checkpoint sang persistent (KHÔNG phải reboot — xem §2.4) |
| i2 | 11289 | ~03:02:4xZ, POLL_RESUME=13 | #14–#111 (boot #249, checkpoint persistent) | TỰ THOÁT 04:26:57Z sau attempt3 (ngân sách 3/3 đã dùng, 0 lượt hợp lệ — dòng cuối checkpoint: "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller") |

- **Monitor:** 2261 (kit, i1) → 11367 (persistent copy, i2); mỗi thời điểm đúng 1 monitor (kiểm bằng pgrep); **không double-monitor đợt này**. Monitor log trống (không lần restart nào — mọi resume đều là T4 làm tay; monitor chỉ canh). Cả poller + monitor đều đã thoát lúc T4 đóng (ps kiểm 04:31:42Z: không còn process poll-wait/monitor nào).
- **Poll đã ghi: 111 poll chính (#1–#111 trên #249, liên tục, không trùng/khuyết — kiểm bằng regex trên checkpoint: 111 detail line, số #1..#111 đủ, thiếu: không).** Đếm theo (số, boot) — poll #0 chỉ xuất hiện trong dòng DECODE-WINDOW-MO ("poll #0 flag=0", không phải poll thật). Checkpoint có 225 dòng "poll #" (111 detail + 111 dòng blockers-summary + 3 dòng CUA YEN MO).
- **Gate mở: 3 lần** (poll #109 04:14:58Z → attempt1; #110 04:19:24Z → attempt2; #111 04:23:12Z → attempt3). Phase-gate log: 62 dòng (poll #109/#110/#111 là 3 dòng cuối).
- **Phase-gate checkpoint:** 62 dòng (chỉ ghi khi marker sạch — sau GO).

### §2.2. Gate A kẹt — vì sao cửa mở muộn 1 giờ 39 phút

- **Load:** load1 0,17–10,57; load5 0,79–6,06 trong 111 poll. Load5 < 2 chỉ 21 poll; cả load1+load5 < 2 chỉ 18 poll — và 10/18 poll đó rơi vào lúc DECODE bật + cây MD5-KHAC + gate0 không đạt (xem danh sách §2.2.1).
- **Lock vite:** KHÔNG có tới poll #61; từ poll #62: lock T56 (pid 31976, port 5390/5490, #62–#80) → T8 (pid 40963, #81–#83, #89–#94, #96–#103) → T56 (pid 51897, port 5560, #84–#88) → T8 (pid 78748, port 5560, #105–#108). Tổng lock=co: 45 poll; lock=khong: 66 poll. Lock T8 pid 78748 (port 5560, O8 webkit att1) còn tới poll #108 (04:14:13Z), nhả trước poll #109 (04:14:58Z) — đúng lúc gate mở.
- **Blockers:** 0 ở poll #1–#24 → 1 ở poll #25 (03:11:05Z, P1 o8-verify vite) → 5 ở poll #34–#35 (03:17:52Z) → 1–7 ở poll #52–#94 (T56/T8 harness: clicktest-84l10/85m4 + vite + MiniBrowser; max 7) → 2 ở poll #96–#103 → 5 ở poll #105–#108 → 0 từ poll #109. Tổng blockers=0: 53 poll; >0: 58 poll (max 7). Snapshot blockers chỉ lưu được từ sau GO (poll #52+; trong cửa DECODE chỉ đếm qua pipe, không lưu file — no F-227-T4-2).
- **RAM avail:** 398–3.387 MB; < 1.024 MB ở 17 poll (thấp nhất 398 MB poll #33, 454 MB poll #21, 723 MB poll #15, 740 MB poll #16).
- **Cây:** tree=YES tới poll #10; MD5-KHAC từ poll #11 tới #53 (P1 đổi preview.tsx 2 lần trong D1a — xem §2.6); **YES lại từ poll #54** (sau khi T4 cập nhật tree-md5.txt 03:32:54Z, sau GO). Tổng tree YES: 68 poll; MD5-KHAC: 43 poll.

#### §2.2.1. Các poll gate A gần-đủ (load+RAM+blockers+lock đều xanh — vẫn kẹt vì tree/gate0/DECODE)

| Poll | Giờ | load1/load5 | RAM | tree | gate0 | DECODE |
|---|---|---|---|---|---|---|
| #11 | 03:00:58Z | 0,57/1,73 | 1.791 | MD5-KHAC:7f126f62 | khong-dat | 1 |
| #12 | 03:01:43Z | 1,26/1,76 | 1.183 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #13 | 03:02:28Z | 0,93/1,62 | 1.680 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #14 | 03:02:46Z | 0,94/1,58 | 1.604 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #18 | 03:05:48Z | 1,42/1,72 | 1.885 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #19 | 03:06:33Z | 0,89/1,54 | 1.746 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #20 | 03:07:18Z | 0,66/1,38 | 1.439 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #29 | 03:14:05Z | 0,56/1,95 | 1.551 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #30 | 03:14:50Z | 0,50/1,75 | 1.479 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #44 | 03:25:24Z | 0,43/1,82 | 1.483 | MD5-KHAC:fde1482c | khong-dat | 1 |
| #109 | 04:14:58Z | 1,36/1,84 | 1.319 | YES:md5=fde1482c | T5 | 0 |
| #110 | 04:19:24Z | 0,36/1,22 | 1.196 | YES:md5=fde1482c | T5 | 0 |
| #111 | 04:23:12Z | 0,61/0,93 | 1.154 | YES:md5=fde1482c | T5 | 0 |

### §2.3. Gate 0 — postboot / T5 / dpkg

- **#248:** chưa có cờ T5 (T4 chưa kịp chạy check-only — poller bắt đầu sau khi #248 chết); postboot_exit không đo được trên #248.
- **#249:** t5flag=chua-co tới poll #54; **PASS từ poll #55** (03:33:43Z; cờ `round269-t56/POSTBOOT_PASS-bb895581`, T56 viết 03:33:25Z); postboot_exit=chua-chay tới poll #49 (check-only BO QUA mọi poll vì DECODE bật — no F-226-T4-14/F-227-T4-2); **=0 từ poll #50** (03:29:56Z — check-only đầu tiên sau GO, PASS; pb_age=0); gate0=T4-check-only từ #50 tới #54, =T5 từ #55 tới #111 (57 poll). **#249 là boot đầu tiên trong đợt có cờ T5.**
- **dpkg.log:** 2 lúc poll #1 (apt-get đang chạy, apt=1) → 1.569 từ poll #14 (replay xong, apt=0). **POSTBOOT #247 = PASS — PHÁN FINAL** (T5-269 + T56-269; xem §1). **POSTBOOT #248: không cờ** (chết trước khi replay xong — T5-269; T56-269: replay xong nhưng KHÔNG CÓ poll0/poll2 → KHÔNG PASS, ĐÃ ĐÓNG).

### §2.4. F-264-T4-1 — SỬA GỐC + KIỂM CHỨNG + PHÁT HIỆN /var/tmp LÀ TMPFS

- **Triển khai (parent (l)-268 DUYỆT):** mọi dòng qua `log_write()` đều append ngay ra checkpoint song song ngoài cây quét (mỗi poll + mọi dòng log B/C/P), kể cả khi marker bật. Code trong `poll-wait-t4-269.sh` (dòng CKPTLOG) + `monitor-269.sh` (đọc LAST từ checkpoint khi restart).
- **Kiểm chứng bằng thực thi — kill-test (03:02Z trước, chạy 02:54:14Z–02:58:00Z):** bản copy poller chạy với marker DECODE giả trong kit test (`/var/tmp/t4-269-ckpt-test/`, ngoài cây quét), 5 poll (#1–#5, 02:54:14Z–02:57:16Z) đều đệm trong LOG_BUF; SIGKILL (`kill -9` pid 4136, mô phỏng reboot) lúc 02:58:00Z → **kit log test: 0 poll** (file poll-t4.log không tồn tại — tái hiện đúng F-264-T4-1); **checkpoint /var/tmp: 5/5 poll còn nguyên** (11 dòng `poll #` = 5 poll × 2 dòng + 1 dòng DECODE-WINDOW-MO). Bằng chứng: `ckpt-test-269/ckpt.log` trong kit.
- **PHÁT HIỆN — /var/tmp là tmpfs (RAM, mất theo reboot):** `df -T /var/tmp` = `tmpfs` 2 GB; thư mục `/var/tmp/t4-269-trap-test` (tạo ~02:51:3xZ giờ thật trên #248, trap test A/B/C đã chạy xong 02:52:06–08Z giờ #248) **biến mất sau reboot #68**; `/tmp/edit269*.py` cũng mất. Kết luận: checkpoint /var/tmp chỉ cứu được SIGKILL tiến trình, KHÔNG cứu được reboot — đúng kịch bản gốc của F-264-T4-1 (reboot #63/#64 đợt 268 giết poller). Parent (l)-268 duyệt /var/tmp theo lý do "ngoài cây quét" — lý do đó đúng, nhưng vị trí sai (tmpfs).
- **Sửa vị trí (03:02Z, TRƯỚC khi có thêm reboot):** checkpoint chuyển sang persistent `~/.cache/vcut-t4-checkpoints/round269-t4-log-checkpoint.log` (trên disk btrfs `/dev/mapper/rv`, ngoài cây quét repo-1 + hidden_files — P3 decode-scan269.py chỉ quét HF + R1 nên ~/.cache ngoài phạm vi quét; cùng lý do parent duyệt /var/tmp). Quy trình chuyển: dừng monitor kit (SIGTERM 2261) → SIGKILL poller i1 (2198) → đọc poll cuối từ checkpoint /var/tmp (#13) → copy checkpoint sang persistent (28 dòng) → chạy bản copy poller/monitor từ persistent dir với CKPTLOG persistent, POLL_RESUME=13, POLL_INST=i2 → kiểm sau ~50 s: poll #14 (03:02:46Z) + #15 (03:03:31Z) đã vào checkpoint persistent, /var/tmp dừng ở 28 dòng, **không poll nào mất/trùng** (chuỗi #1–#111 liên tục — xem §2.1). Sau GO, kit script đã đồng bộ cùng nội dung (diff trống).
- **Caveat:** chưa có reboot nào SAU khi chuyển sang persistent (tới lúc đóng chỉ có #68, xảy ra TRƯỚC khi chuyển) nên chưa có bằng chứng reboot-thật cho checkpoint persistent — T4-270 kiểm lại checkpoint sau reboot kế. Đề xuất ĐÓNG với 3 bằng chứng: (1) kill-test 5/5 vs 0/5; (2) vị trí mới trên disk bền (tính chất filesystem, đã xác minh bằng df); (3) chuyển live 0 mất/trùng + checkpoint persistent giữ trọn 111 poll + 3 attempt tới cuối đợt.
- **Không mất poll nào khác trong đợt:** i1→i2 là chuyển chủ động (không phải reboot); mọi poll đều có trong checkpoint persistent + (sau GO) trong kit poll-t4.log (198 dòng "poll #").

### §2.5. Poller tự thoát sau attempt3 (không cần TERM)

- Poller i2 tự thoát 04:26:57Z ngay sau attempt3 ("DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller (agent xem xet)"). Monitor thoát cùng lúc. T4 KHÔNG cần SIGTERM poller (kế hoạch dừng ~04:20Z đã lỗi thời vì gate mở muộn — attempt1 bắt đầu 04:14:59Z, sau thời điểm dừng dự kiến). T4 nộp SAU FREEZE ~4 phút vì 3 attempt chạy tới 04:26:57Z — đây là hệ quả của việc gate mở muộn, không phải chậm trễ của T4 (viết LIMITS ngay sau khi poller thoát).
- **Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-P2-1):** kiểm 04:34:39Z — W1-ACTIVE VẮNG ở cả 3 đường (round269-t4/, hidden_files/, repo-1/); boot vẫn #249 (bb895581, btime 1796871124); không reboot #69. An toàn để viết.

### §2.6. tree-md5 cập nhật (preview.tsx đổi 2 lần trong cửa D1a)

- `preview.tsx` md5 **6b1aec47 → 7f126f62 → fde1482c**; `stabilizePreview.ts` md5 **0592855a → fd553a32**. Mốc đo trực tiếp của T4: poll #10 (03:00:12Z) tree=YES (6b1aec47); poll #11 (03:00:58Z) tree=MD5-KHAC:7f126f62; poll #12 (03:01:43Z) tree=MD5-KHAC:fde1482c; stat trực tiếp 03:05:38Z: `preview.tsx` mtime **03:01:30.990Z** (545.913 B), `stabilizePreview.ts` mtime **03:00:09.405Z** (78.780 B, md5 fd553a32). Cả 3 lần viết đều trong cửa D1a [02:54:02Z, 03:29:41Z] — P1-269 arm work (kèm test `stabilizePreview269P1.test.ts` birth 03:08:03Z, mtime 03:16:04Z).
- `stabilizePreview.ts` viết lại lần nữa **03:30:45Z (SAU GO)**, md5 KHÔNG đổi (fd553a32) — lần viết trong cửa (03:00:09Z) chỉ còn chứng minh được qua quan sát trực tiếp của T4 lúc 03:05:38Z (bài học (e)-268: file bị viết lại sau quét thì bằng chứng mtime chỉ còn trong dump/quan sát trước đó).
- `tree-md5.txt` trong kit đã cập nhật 6b1aec47 → **fde1482c** lúc 03:32:54Z (SAU GO, bằng `mv` nguyên tử — không ghi kit trong cửa); CHECK-FILES chạy lại ở attempt1/2/3 đều **DU FILE, md5 dung** (preview.tsx fde1482c == tree-md5.txt). Gate (0e) dùng giá trị mới từ poll #54 (tree=YES:md5=fde1482c).
- dist bundle: `index-a5iXP8B5.js` 1.861.463 B, mtime 02:47Z (trước D1a, sau mở đợt — P1 build lại dist trước khi DECODE mở). P1-269 sau đó cập nhật dist sang bundle mới `index-DSS_eF7i.js` (1.861.653 B, md5 `2fd52e1706bd350bf65c1642c08ed715`) lúc 04:03:12Z — SAU khi gate (0e) đã chốt md5 fde1482c cho preview.tsx (source), không ảnh hưởng attempt (attempt chạy trên source hiện tại qua vite dev, preview.tsx vẫn fde1482c — kiểm ở mỗi attempt: "preview.tsx fde1482c").

## §3. Attempt — 3/3 đã dùng, 0 lượt hợp lệ

| Attempt | Cửa (W1) | Probe | Pass | JSON | Kết quả |
|---|---|---|---|---|---|
| attempt1-bb895581 | 04:14:59Z–04:19:24Z (265 s) | exit=3 | 9/20 (partial, pass-timeout ở pass 10) | CÓ (1.380.929 B, ở round268-t4 — xem F-269-T4-2) | FAIL — renderer kẹt rAF 120 s, trang wedged; attempt-done (không attempt-killed) |
| attempt2-bb895581 | 04:19:25Z–04:23:12Z (213 s) | exit=0 | 20/20 | CÓ (3.065.843 B, ở round268-t4) | 20/20 NHƯNG lớp B VI PHẠM (B5) — lượt nhiễm, KHÔNG dùng verdict |
| attempt3-bb895581 | 04:23:12Z–04:26:57Z (213 s) | exit=0 | 20/20 | CÓ (3.155.496 B, ở round268-t4) | 20/20 NHƯNG lớp B VI PHẠM (B5) — lượt nhiễm, KHÔNG dùng verdict |

- **attempt1 chi tiết:** WebKit 27.2, Xvfb :193, app boot OK 04:15:08Z, case b (b.json, stripes-nonperiodic.mp4, mask=true). Pass 1–9 bình thường (mỗi pass ~3,3–3,8 s wall-clock, 31–41 khung rAF; partial JSON 9/20: tickCost n=256, blendTick n=209, c2DrawLog n=500; FLIP rVFC tắt sau pass 5, wallMs=28710). Pass 10 kẹt: heartbeat [HB129] 04:15:55Z–04:17:45Z (24 lần, elapsed 5–115 s, passesDone=9, timeoutMs=120000) → "play pass 10 lỗi: pass-timeout: pass 10 không tiến trong 120000ms wall-clock (kẹt rAF/renderer)" 04:17:50Z → cả 3 lần writePartial fetch đều TIMEOUT 30 s (tickCost, blendTick, c2DrawLog — trang wedged) → partial JSON giữ 9/20 → thoát 3 (04:19:20Z). sampler-stop: load-mid-lines=130. vite lock giữ 265 s, nhả sạch (curl :5187 = 000). W1-ACTIVE xóa 04:19:24Z, rc=3. run-attempt exit=3 → **attempt-done** (đúng hành vi fix F-266-T4-2: exit≠0 với partial → attempt-done, không attempt-killed).
- **attempt2 chi tiết:** start 04:19:25Z (load 0,36/1,22/2,29; RAM 1.196 MB), 20/20 pass, probe exit=0 (inner-end 04:23:09Z), vite lock giữ 213 s, nhả sạch. JSON đầy đủ (3.065.843 B): tickCost n=545, blendTick n=441, c2DrawLog n=1054; flip afterPass 5, wallMs 30184; pageErrs []. run-attempt exit=0 → attempt-done. Analyzers chạy NGOÀI cửa sổ attempt (quyết-p-dot-179) từ 04:23:12Z.
- **attempt3 chi tiết:** start 04:23:12Z (load 0,61/0,93/1,95; RAM 1.154 MB), 20/20 pass, probe exit=0 (inner-end 04:26:54Z), run-attempt exit=0 → attempt-done. JSON đầy đủ (3.155.496 B): tickCost n=577, blendTick n=464, c2DrawLog n=1118; flip afterPass 5, wallMs 29099; pageErrs [].
- **Không có attempt-killed nào trong đợt** (cả 3 attempt đều attempt-done). Không file `marker-t4-*` nào còn tồn tại sau khi attempt kết thúc (W1-ACTIVE xóa sau mỗi attempt; kiểm lúc đóng: vắng ở cả 3 đường).
- **Vị trí file output (F-269-T4-2):** TẤT CẢ output attempt (JSON, load-mid, run-webkit log, vite log, ps-after) nằm ở `hidden_files/round268-t4/` thay vì `round269-t4/` vì `t4-attempt-inner.sh:17` đặt `W=.../round268-t4`. Xem §12.

## §4. Lớp B (class B) — verdict tự động ĐÚNG tổng thể, SAI lý do; đánh giá lại bằng tay

### §4.1. Verdict tự động (check-classb-t4.sh — bị lỗi đường dẫn F-269-T4-3)

Cả 3 attempt: `LOP-B-TONG: B1=DAT B2(load)=KHONG-DANH-GIA B3=DAT B4=DAT B5=KHONG-DANH-GIA` → **VI PHAM**. Lý do ghi trong file classb: "sampler: KHONG CO FILE .../round266-t4/load-mid-t4-attemptN-bb895581.log (probe khong chay / chet truoc khi sampler ghi)". File classb nằm ở `round266-t4/classb-t4-attemptN-bb895581.txt` (cũng sai đường dẫn — xem F-269-T4-3).

### §4.2. Đánh giá lại bằng tay với file sampler THẬT (ở round268-t4)

| Mục | Quy tắc | attempt1 | attempt2 | attempt3 |
|---|---|---|---|---|
| B1 (load5 cuối ≤2,5) | load5 lúc kết thúc | DAT (1,22) | DAT (0,93) | DAT (1,13) |
| B2 (load1 giữa lượt ≤4) | sampler load1 max | DAT (max 2,38; n=129 mẫu) | DAT (max 1,51; n=103) | DAT (max 2,39; n=103) |
| B3 (không reboot trong lúc đo) | boot đầu = boot cuối | DAT (bb895581 = bb895581) | DAT | DAT |
| B4 (không replay apt/dpkg) | pgrep -x + dpkg delta + ps exact-comm | DAT (apt=0, dpkg=0, ps=0; dpkg.log 1569 không đổi) | DAT | DAT |
| **B5 (RAM giữa lượt không <500MB)** | sampler RAM min | **VI PHẠM (min 486 MB, 1 mẫu 04:16:18Z)** | **VI PHẠM (min 478 MB, 1 mẫu 04:21:08Z)** | **VI PHẠM (min 492 MB, 1 mẫu 04:23:36Z)** |
| **LOP-B-TONG (đánh giá lại)** | | **VI PHẠM (B5)** | **VI PHẠM (B5)** | **VI PHẠM (B5)** |

- **B5 là vi phạm THẬT, không phải artifact:** mỗi attempt có đúng 1 mẫu sampler (2 s/mẫu) dưới 500 MB (486/478/492 MB); các mẫu còn lại 500–1.237 MB. Quy tắc B5 (check-classb-t4.sh:10–17, prereg-t3, dot 138): "RAM avail GIUA LUOT (sampler 2s) khong roi <500MB" — BẤT KỲ mẫu nào <500 MB đều VI PHẠM ("Neu BAT KY muc nao VI PHAM: luot KHONG dat dieu kien yen — KHONG dung chot nguong"). Tiền lệ: R5 attempt2 mở gate với RAM 1.515 MB nhưng sụt xuống 350–600 MB giữa lượt rồi chết ở pass 10 — prereg cũ chỉ kiểm RAM lúc bắt đầu nên không loại được; ngưỡng 500 MB vì dưới mức này WebKit target đã chết ở R5 (avail 350–600 MB, swap 434 MB đã dùng); <1.024 MB giữa lượt chỉ GHI NHẬN (cảnh báo), không vi phạm.
- **Lưu ý cho parent:** cả 3 lần dip đều là 1 mẫu đơn lẻ (2 s) và WebKit target KHÔNG chết ở attempt2/3 (cả hai đều 20/20, exit=0) — khác R5 (target chết). Nếu parent cho rằng 1 mẫu đơn lẻ là nhiễu và nới B5 (ví dụ: chỉ vi phạm khi ≥2 mẫu liên tiếp hoặc dip kéo dài), attempt2/3 sẽ trở thành lượt hợp lệ với tickCost median 42,0/40,0. **T4 KHÔNG tự nới quy tắc** — đề xuất giữ verdict VI PHẠM theo quy tắc đã viết; parent quyết FINAL ở §14.2-269.
- **Hệ quả:** 0 lượt hợp lệ → sổ + median chain giữ nguyên (§6); số đo attempt2/3 chỉ ghi làm tham chiếu (§0), không cộng vào chain.

## §5. (Trống — không có lượt hợp lệ để phân tích per-pass)

Không có lượt hợp lệ nên không chạy `run-analyzers-269.sh` / `distinct-seq-269.py` / `build-median-chain-269.py` (chỉ chạy khi có lượt hợp lệ). Các file analyzer trong kit (analyze-t4-*.py) đã có từ lúc dựng kit, chưa chạy đợt này.

## §6. Sổ + median chain (GIỮ NGUYÊN — không có lượt hợp lệ)

- Ledger `round269-t4/distinct-seq-ledger.json` (= bản 268): seen_c2 223, seen_dat **220**, occ_dat **349**, occ_total **368**, valid_rounds_p3 **79**.
- Seq (c2) đợt này: không có (0 lượt hợp lệ). Seq **307 vẫn MỚI HOÀN TOÀN** (chưa ghi sổ; kiểm lại ở 270 nếu attempt hợp lệ có (c2)).
- Median chain neo: n_valid **66**, mean **48,3258**, min 39,0, max 60,0, over60 0, claimed P3' **82**, gap 5. Script `build-median-chain-269.py` đã sửa cho 270 (range 128–270).
- **Chuỗi (đóng với 0 lượt hợp lệ):** chuỗi lượt hợp lệ **GIỮ 0**; chuỗi 0-valid **2 → 3**; P3' **GIỮ 82**.
- Số đo tham chiếu (không cộng chain): attempt2 tickCost median 42,0 (overall; median-of-pass-chunk-medians 43,0); attempt3 tickCost median 40,0 (overall; median-of-pass-chunk-medians 41,2). Cả hai đều trong [39, 60].

## §7. Labellag — (b) GIỮ 10, lag5 GIỮ 0

- Không có lượt hợp lệ nên không có số labellag mới. **(b) GIỮ 10; Lag5 (b) GIỮ 0.**

## §8. W1 — 3 cửa, 4 FILE LANE KHÁC GHI TRONG CỬA

### §8.1. Ba cửa W1 (mỗi attempt một cửa)

| Cửa | Attempt | Bắt đầu | Kết thúc | rc | File W1-ACTIVE |
|---|---|---|---|---|---|
| W1-1 | attempt1-bb895581 | 04:14:59Z | 04:19:24Z | 3 | tạo 04:14:59Z, xóa 04:19:24Z (tag=attempt1) |
| W1-2 | attempt2-bb895581 | 04:19:25Z | 04:23:12Z | 0 | tạo 04:19:25Z, xóa 04:23:12Z (tag=attempt2) |
| W1-3 | attempt3-bb895581 | 04:23:12Z | 04:26:57Z | 0 | tạo 04:23:12Z, xóa 04:26:57Z (tag=attempt3) |

- W1-ACTIVE được tạo ở cả 3 đường (round269-t4/ + hidden_files/ + repo-1/) lúc mỗi attempt bắt đầu và xóa lúc kết thúc. Kiểm lúc đóng (04:34:39Z): VẮNG ở cả 3 đường.
- **b2watch gate của T9:** T9-269 LIMITS CHƯA NỘP lúc T4 đóng — chưa đối chiếu được marker-watch.log + b2-spikes.log trong 3 cửa W1; T10/parent đối chiếu sau.

### §8.2. File lane khác ghi trong cửa W1 (kiểm bằng find mtime trên hidden_files + repo-1, cửa [04:14:59Z, 04:26:57Z] — 46 file, trừ file của chính T4)

| # | File | Mốc | Cửa | Lane |
|---|---|---|---|---|
| 1 | `round269-t56/stale269-check-0405.txt` | 04:16:00Z | W1-1 (attempt1) | T56 |
| 2 | `docs/PHASE9_ROUND269_P2_LIMITS.md` | 04:17:03Z | W1-1 (attempt1) | P2 |
| 3 | `docs/PHASE9_ROUND269_T8_LIMITS.md` | 04:22:08Z | W1-2 (attempt2) | T8 |
| 4 | `docs/PHASE9_ROUND269_T8_LIMITS.md.done` | 04:22:12Z | W1-2 (attempt2) | T8 |

- **W1-3 (attempt3): 0 file lane khác.** Tổng: **4 file trong cửa W1** (T56 ×1, P2 ×1, T8 ×2).
- **Bối cảnh:** cả 3 cửa W1 đều mở ĐỘT NGỘT (gate mở lần đầu 04:14:58Z sau 1 giờ 39 phút kẹt — các lane khác không được báo trước). P2 đã chốt LIMITS 04:12Z (theo header LIMITS của P2) rồi sửa lại file lúc 04:17:03Z — tức là sửa SAU khi nộp, trong cửa W1-1; P2 sau đó cập nhật LIMITS lần nữa + nộp đủ 3 cờ lúc 04:35:12Z (LIMITS 32.758 B). T8 nộp LIMITS + .done lúc 04:22:08Z/04:22:12Z — trong cửa W1-2. T56 viết stale-check lúc 04:16:00Z — trong cửa W1-1.
- **T4 không tự phán số vi phạm W1** — tiền lệ đợt 268: 0 cửa → 0 vi phạm, chuỗi GIỮ 0. Đợt 269 có 3 cửa + 4 file lane khác; parent/T10 phán (có tính bối cảnh "mở đột ngột, các lane không biết" hay không). File của chính T4 trong cửa (attempt outputs, marker, ps-before/after, attempt-done, phase-gate, chain-t4, poll-t4.log, vite-lock log/queue) là file đo — không tính vi phạm (tiền lệ DECODE: file của chính driver trong cửa 0 F).
- **Chuỗi 0-vi-phạm W1: T10/parent phán** (T4 đề xuất ghi nhận 4 file trên và để parent quyết).

## §9. DECODE — quét ĐỘC LẬP của T4 (dùng đúng cửa P3-269; P3-269 LIMITS §13 công bố 04:01Z)

### §9.1. Cửa (theo P3 decode-scan269-out.txt, quét 03:31:53Z, 258.002 file; P3-269 LIMITS §13 công bố 04:01Z)

P3-269 LIMITS §13 ĐÃ công bố lúc T4 đóng (04:01Z) — T4 dùng đúng 3 cửa đó (không dùng mốc dự kiến — bài học (p)(14)-264). P3 đề xuất DECODE **142 → 219 (77 F)** = S1 9 + G1 6 + D1a 62 — parent phán FINAL; P4-269 đối chiếu độc lập.

- **S1 [02:50:04Z, 02:52:13Z]** (1796871004, 1796871133) — smoke trên #248; marker đặt 02:50:04Z; smoke JSON 02:52:13Z; reboot #68 (02:52:04Z giờ #249) rơi vào cuối S1 theo đồng hồ #248 (chạy nhanh hơn ~20–40 s — trộn đồng hồ như 268).
- **G1 [02:52:13Z, 02:54:02Z]** (1796871133, 1796871242) — khe giữa smoke và driver D1 (49 s; chứa reboot #68 + khởi động lại + P3 gỡ marker stale 02:53:50Z; marker KHÔNG có trong 12 s cuối [02:53:50Z, 02:54:02Z]).
- **D1a [02:54:02Z, 03:29:41Z]** (1796871242, 1796873381) — driver-269 trên #249: long OK 02:59:19Z, a OK 03:06:44Z, b OK 03:11:35Z, c OK 03:19:16Z, d OK 03:29:41Z; **kết thúc ở trap-GO 03:29:41Z** ("MARKER DECODE-MEASURING GO (driver-269 ket thuc binh thuong)") — đúng định nghĩa parent (n)-268 (D1 kết thúc ở trap-GO, không phải reboot).
- marker-watch-269 CHẾT theo reboot #68 (dòng cuối 02:52:37Z giờ cũ) — T9 chưa relaunch tới lúc T4 đóng → không có quan sát marker độc lập sau #68; cửa S1/G1/D1a lấy theo driver log + file mtime của P3.

### §9.2. Quét độc lập của T4 (scan-windows-269-run.py — bản copy của scan-windows-269.py với WINS = cửa P3 + liệt kê riêng file T4; chạy 03:38:30Z)

- Quét 280.664 file (mtime) / 280.670 (birth), rc=0, stderr trống; output `scan-windows-269-out.txt` (bản chạy lưu trong kit; bản script chạy lưu `scan-windows-269-run.py`). Số file khác P3 (258.002) vì P3 loại `node_modules` + `.git` ở repo-1, T4 quét toàn bộ.
- **S1:** mtime repo-1 = 0; hidden (trừ T4) = 4; T4-riêng = 2; birth = 1. **D1a:** mtime repo-1 = 9; hidden (trừ T4) = 66; T4-riêng = 0; birth = 74. **G1:** mtime repo-1 = 0; hidden (trừ T4) = 9; T4-riêng = 0; birth = 9.
- **Repo-1 trong D1a (9 file — toàn mtime trong cửa):** `docs/PHASE9_ROUND269_T2_LIMITS.md` (03:00:23Z) + `.done` (03:00:37Z); `docs/PHASE9_ROUND269_T1_LIMITS.md` (birth 03:05:37Z, mtime 03:06:26Z) + `.done` (03:06:34Z); `apps/web/src/preview.tsx` (mtime 03:01:30Z); `apps/web/src/lib/stabilizePreview269P1.test.ts` (birth 03:08:03Z, mtime 03:16:04Z); `apps/web/scripts/clicktest-59p8-enhance-presets.mjs` + `apps/web/src/components/enhance/EnhancePanel.tsx` + `apps/web/src/components/motion/MotionPanel.tsx` (birth 03:14:36Z, mtime 03:14:56Z). **KHỚP 9/9 với P3.**
- **Repo-1 trong S1/G1: 0 file.** **T4 trong D1a/G1: 0 file.**
- **stabilizePreview.ts (lib) KHÔNG có trong danh sách quét của P3 lẫn T4** (mtime hiện 03:30:45Z — viết lại SAU GO; lần viết trong cửa 03:00:09Z chỉ còn chứng minh qua quan sát trực tiếp của T4 lúc 03:05:38Z: mtime 03:00:09.405Z, md5 fd553a32, 78.780 B — md5 hiện tại vẫn fd553a32, tức lần viết lại sau GO không đổi nội dung).
- **T4 KHÔNG đề xuất số DECODE khác P3** — quét độc lập của T4 KHỚP P3 về tập file hợp các cửa (xem §9.3); P3 đề xuất 142 → 219 (77 F), parent phán FINAL.

### §9.3. Đối chiếu với quét chính thức của P3 (decode-scan269-out.txt, 03:31:53Z)

- **Cửa dùng CHUNG:** S1/G1/D1a giống hệt (cùng epoch). **File repo-1 trong D1a: KHỚP 9/9** (cùng 9 file, cùng mtime).
- **Khác biệt S1 (P3: 11 file; T4: 6 mtime + 1 birth):** (a) smoke log + smoke JSON (mtime 02:52:13.158Z/02:52:13.088Z): P3 đếm vào S1 (biên đóng), T4 đếm vào G1 (biên nửa-mở [a,b) — bài học (b)-268: biên nửa-mở hay đóng làm dịch file ở giây biên giữa 2 cửa kề); (b) `xvfb-199/PROTOCOL.md` (mtime 02:50:33Z lúc P3 quét): T4 không thấy vì file bị viết lại 03:37:08Z (sau quét P3, trước quét T4); (c) `monitor-269.sh` + `poll-wait-t4-269.sh` (mtime S1 lúc P3 quét): T4 không thấy vì chính T4 đã ghi đè 2 file này lúc đồng bộ script 03:32:54Z (sau quét P3, trước quét T4 — xem §0 lỗi (3)).
- **Khác biệt G1 (P3: 14; T4: 9 mtime + 9 birth):** toàn bộ do biên: file birth/mtime đúng 02:54:02Z (probe-long.log, driver-269.log, driver-269-nohup.out) P3 đếm vào G1, T4 đếm vào D1a; smoke log/JSON P3 đếm S1, T4 đếm G1 (xem trên). **Hợp các cửa S1+G1+D1a: 2 lần quét KHỚP NHAU về tập file** (trừ 3 file bị viết lại sau quét P3: PROTOCOL.md, poll-wait, monitor — cả 3 đều có trong dump P3).
- **Khác biệt D1a cuối cửa (03:29:41Z — giây GO):** `driver-269.log`, `probe-269-longA-normal-d.log`, `conc269-d.log` (mtime/birth đúng 03:29:41Z): P3 đếm vào D1a (biên đóng), T4 loại khỏi mtime (nửa-mở) — cả 3 đều là file của chính driver (0 F theo tiền lệ (d)-268) nên không đổi số F.
- **Caveat daemon-append đứng (bài học (7)-264):** `replay-watch-269.log`, `early-rate269.log`, `marker-watch.log`, `b2-spikes.log`, `ram-sampler.log` của T9/T56 + `poll-t4.log` của T4 ghi liên tục qua các cửa nhưng thoát quét mtime (mtime cuối sau cửa) — ghi nhận bỏ sót, KHÔNG cộng F.

### §9.4. File của T4 trong các cửa (tự báo đầy đủ)

- **S1 — 4 file (xem F-269-T4-1, §9.5):** `poll-wait-t4-269.sh` (mtime 02:50:12Z; birth 02:46:33Z), `build-median-chain-269.py` (mtime 02:50:33Z; birth 02:46:34Z), `scan-windows-269.py` (mtime 02:50:33Z; birth 02:46:34Z), `monitor-269.sh` (birth+mtime 02:50:43Z — sed -i tạo inode mới). Cả 4 đều là sửa setup bằng tay của T4, 8–39 s sau khi S1 mở.
- **G1 — 0 file. D1a — 0 file.**
- Poller KHÔNG ghi file kit nào trong bất kỳ cửa nào (mọi dòng log đều đệm trong LOG_BUF + checkpoint ngoài cây quét; kit poll-t4.log chỉ flush sau GO — mtime sau 03:29:41Z).

### §9.5. Ứng viên F (để T10/parent phán — T4 chỉ liệt kê, KHÔNG tự cộng số)

- **F-269-T4-1 (T4 TỰ BÁO): 4 file setup của T4 trong S1** (xem §9.4) — ghi tay trong cửa; tiền lệ F-266-T01-1 (ghi tay trong S1 whole-phase → TÍNH), F-268-T56-2 (sửa script trong D1c → TÍNH). P3 đếm 4 file này trong S1 9 F (§13.2a). T10/parent phán: 1 sự kiện hay 4 file.
- **S1 9 F ứng viên (P3 §13.2a):** T4 ×4 (xem trên) + T10 `xcheck-269-t10-anchor.txt` (mtime 02:50:11Z) + T56 `replay-watch-269.sh` (mtime 02:51:36Z — cùng mẫu F-268-T56-2) + xvfb-199 ×3 (`xvfb-199-claim.sh` 02:50:14Z, `test-claim.sh` 02:50:24Z, `PROTOCOL.md` 02:50:33Z — cơ chế chung T56+T8, parent/T10 gán lane).
- **G1 6 F ứng viên (P3 §13.2b):** T9 `t9-269-freeze.py` (mtime 02:53:37Z — marker stale CÒN, P3 gỡ 02:53:50Z); T1 `pixel-ab-269.py` (birth+mtime 02:53:47Z — marker stale CÒN); T8 ×4 (`o8-driver-269t8.sh`, `run-chromium-269t8.sh`, `run-webkit-269t8-5pha.sh`, `run-webkit-269t8.sh` — birth+mtime 02:53:56–57Z, khe 12 s [02:53:50Z, 02:54:02Z] KHÔNG có marker sau khi P3 gỡ stale). P3 đề xuất tính đủ 6; nếu parent loại 4 file T8 (ghi lúc không có marker) → 2 F; nếu loại toàn bộ G1 → 0 F — parent quyết. T56 daemon log `replay-watch-269.log` (birth 02:53:51Z, append liên tục) 0 F theo caveat daemon-append.
- **D1a 62 F ứng viên (P3 §13.2c):** T1 ×4 (`pixel-ab-269b.py` 02:55:24Z, `pixel-ab-269c.py` 02:56:47Z, LIMITS birth 03:05:37Z/mtime 03:06:26Z, `.done` 03:06:34Z); T2 ×4 (`m242-verify269.py` birth 02:55:12Z/mtime 02:56:12Z, `m242-verify269.log` 02:55:15→02:56:17Z, LIMITS 03:00:23Z, `.done` 03:00:37Z); P1 ×49 (kit 44 — gồm 19 file copy-kit loạt birth 03:11:05Z, o8-verify run1/run2 logs + pngs/jsons — + repo 5: stabilizePreview269P1.test.ts, clicktest-59p8-enhance-presets.mjs, EnhancePanel.tsx, MotionPanel.tsx, preview.tsx); T9 ×4 (`driver-249-nohup.out` 0 B birth 03:10:20Z, `t9-269-driver-249.sh` 03:10:20Z, `autotrigger-269b.out` 03:10:20→03:10:21Z, `START-269.txt` mtime 03:12:24Z); T8 ×1 (`test-bootcheck-waiter-269t8.sh` mtime 02:54:59Z, 57 s sau khi D1a mở).
- **T1/T2 tự báo "0 lần ghi trong cửa DECODE" — SAI trên đĩa (P3 §13.2d):** T1-269 LIMITS §152/§182 ("0 lần ghi trong S1/D1", "không có marker DECODE/W1 nào lúc kiểm 03:00:56Z") — trên đĩa T1 ghi 5 file trong G1/D1a (pixel-ab-269.py 02:53:47Z, -269b.py 02:55:24Z, -269c.py 02:56:47Z, LIMITS 03:05:37–03:06:26Z, .done 03:06:34Z) và marker DECODE đã lên từ 02:54:02Z tới 03:29:41Z. T2-269 LIMITS §50–51/§360 ("KHÔNG có cửa DECODE/W1 nào đang mở lúc T2 viết LIMITS") — trên đĩa T2 ghi 4 file trong D1a. Cả hai lane đều kiểm gate sai (hoặc kiểm sai đường dẫn marker) — T10/parent đối chiếu lại quy trình gate của T1/T2; T4 chỉ báo cáo bằng chứng đĩa (quét độc lập của T4 KHỚP P3 về 9 file repo-1 trong D1a).
- **File của chính driver P3 trong các cửa: 0 F** (tiền lệ (d)-268: driver logs, probe logs, JSON long/a/b/c/d, conc logs, SAMPLER269-ON, early-rate logs). P3 đếm: S1 2, G1 7, D1a 17.
- **P2/P4/T5/T7 vắng mặt mọi cửa (0 file — P3 §13.2). T56 chỉ có 1 file S1 + 1 daemon log G1.**
- **T01 (S1) tự báo 0 F:** T01-269 LIMITS §6: **T01 0 F** (nháp GAP viết 02:47:38Z — TRƯỚC S1 mở 02:50:04Z → SẠCH; T01 không ghi file nào trong S1/D1; chỉ đọc + script monitor ở /tmp, ngoài cây quét). T9-269 LIMITS CHƯA NỘP lúc T4 đóng — T10/parent đối chiếu sau. T7-269 §9: 0 ghi của T7 trong cửa.

## §10. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

- **T1-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 45.320 B + .done, 03:06Z). Boot #248/#249 xác minh trực tiếp; reboot #67/#68 (T1 không phán THẬT/KHÔNG); (m) #249 triple legs 50,170/50,245/50,280 ms (eids 14664/65/66 @02:52:54Z — T56-269 xác nhận); hồi quy v4: NGUYÊN NHÂN ĐÃ XÁC ĐỊNH — rect preview đổi 1449x815 (266) → 1406x791 (268) do layout v4; F-269-T1-2 (đánh số CA: run 269 = #101 theo (q)-268 hay #103 theo đếm cơ học — T7/parent quyết); F-269-T1-3 (guard QY2RDq0S đã lỗi thời trước khi đợt mở — dist nay là index-a5iXP8B5.js 1.861.463 B / 7e02af2e); run 269 a683f8d1 đang chạy lúc nộp.
- **T2-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 29.061 B + .done, 03:00Z). (m) #242 = 0 FINAL (đề xuất); CA #100 parent đã phán KHÔNG TÍNH (T2 không phán lại); CA #101 = run 269 (T7-269 phán); (m) #242 + ENOSPC #242/#247 + OUTAGE cửa 268 (xem T2-269 LIMITS).
- **T7-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 55.054 B + .done, 03:41Z). CA run 269 CHƯA PHÁN (run đang chạy lúc nộp 03:35Z); đề xuất phương án A cơ học: 25ea70fc = CA #101, 9ea808fb = CA #102, run 269 = CA #103; F-218 53 → 55; (c2) GIỮ 12; worker đổi muộn 12 liên tiếp #89–#100 (parent đã phán); DECODE tự kiểm: 0 ghi của T7 trong cửa; T1/T2 viết trong D1a.
- **T5-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 68.425 B + .done, 03:48Z). Pin #241 GHIM + #242/#244/#245/#246 KHÔNG GHIM + #243 KĐDK (FINAL); Replay #242 FULL FINAL; POSTBOOT #247 PASS FINAL (1.278 B, md5 `0c077354`, mtime 20:15:13Z); Replay #249 REPLAY_DONE 03:30:02Z + POSTBOOT_PASS-bb895581 03:33:25Z (CHƯA FINAL — boot còn sống); RAM-min 266 ĐẦY ĐỦ = 145.280 main / 408.512 live (174/174 mẫu) — KHÔNG KỶ LỤC (kỷ lục live 156.960 kB); E-247 đề xuất +8 → 21 (xem §11); /tmp WIPE tổng 15 sau #68 (xác nhận trực tiếp); B2 #77 ĐẦY ĐỦ = 716 spike (CẬN DƯỚI); live #85 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng 9.266); birefnet tổng FIRE GIỮ 2. Đợt 267 BỊ BỎ QUA (cron chạy, kiểm lock, bỏ qua build, thoát sau 58 s).
- **T01-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 18.781 B + .done, 03:45Z). Reboot #67/#68 chỉ BÁO CÁO sự kiện, KHÔNG phán THẬT/KHÔNG (parent quyết); GAP §195 ĐÃ APPEND 03:42:08Z (sau GO + gate CLEAR 03:39:58Z; GAP 2.402.621 B / `d2cd6a9a` → 2.441.663 B / `1faf29c9`; 3.607 → 3.629 dòng; trích CHỈ từ §14.2-268 bản parent thật, md5 kiểm trước khi trích); DECODE-269: T01 0 F (nháp GAP 02:47:38Z trước S1); S1 1 attempt duy nhất (không có dòng exit= — wrapper bị #68 giết); D1 [02:54:02Z, 03:29:41Z] long + a/b/c/d đều OK att1 exit=0 → GO 03:29:41Z. Không có kit mạo danh parent đợt 269 (kiểm 02:50Z + 03:40Z); nhật ký ngày có mục "Bổ sung flush 07:08 +07" mô tả đúng việc parent làm nhưng parent KHÔNG viết — tác giả CHƯA NGÃ NGŨ (parent đã ghi nhận ở §14.2 (p)(30)-268).
- **P3-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 38.933 B + .done, 04:01Z). (A): long 1.485,7 ms; a 873,4; b 608,3; c 1.812,4 (lớn nhất đợt, kèm holdLoopRestart=1); d 627,0; smoke 823,6 — 0 RMS=0; TICK DROUGHT 0. DECODE đề xuất **142 → 219 (77 F)** = S1 9 + G1 6 + D1a 62 (parent phán FINAL; P4-269 đối chiếu độc lập). P3 ghi T1/T2 tự báo "0 lần ghi" là SAI trên đĩa (xem §9.5). **MÂU THUẪN CẦN T10/parent đối chiếu:** P3-269 LIMITS dòng 39 nói "Gate0 KHÔNG ĐẠT suốt đợt tới lúc chốt: chưa có POSTBOOT_PASS cho #249 (postboot_exit=chua-chay...)" — TRÁI với bằng chứng trực tiếp của T4 (poll log: postboot_exit=0 từ poll #50 03:29:56Z; t5flag=PASS từ poll #55 03:33:43Z — cờ `POSTBOOT_PASS-bb895581` mtime 03:33:25Z) và T5-269/T56-269 (cờ tồn tại, kiểm trực tiếp; REPLAY_DONE 03:30:02Z). P3 viết dòng đó dựa trên quan sát poll #13 của T4 (03:02:28Z) và chưa cập nhật sau GO — T4 ghi nhận để T10/parent đối chiếu, không phán thay P3.
- **P1-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 28.182 B + .done, 04:08Z). F-268-T8-4 — SỬA GỐC XONG, VERIFY BẰNG O8 THẬT: 21/21 PASS (attempt 2, webkit, vite dev, 03:17:28Z). Hai nguyên nhân gốc: (a) TrackPanel chỉ mount ở tab Animation, không có ở tab Video (đã sửa trước đợt, 01:53:54Z); (b) xung đột class `.mask-panel` giữa MotionPanel/EnhancePanel và MaskPanel thật (sửa 03:14:56Z). Bundle tham chiếu mới: `index-DSS_eF7i.js` (1.861.653 B, md5 `2fd52e1706bd350bf65c1642c08ed715`), dist cập nhật 04:03:12Z. Nhờ T8/T56 CHẠY LẠI O8 trên bundle/source hiện tại. H1 arm K — VẪN MỞ (K pooled stab10 = 16,6881, tốt nhất từ trước, nhưng vẫn cách bar ≤15 là 1,69; K stab9v = 18,19 TỆ HƠN J 17,88). FPS: 1 CLEAN RUN, 1,01× (ĐẠT ≥1,00×). Static/seek qua biên v4: HỒI QUY ỔN ĐỊNH, XÁC ĐỊNH (deterministic), KHÔNG PHẢI NHIỄU (static720/stab10: B=4,20 / K=4,38 — giống hệt đợt 268).
- **P2-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 32.758 B / md5 `87cd74ae` + .done + paths, 04:35:12Z — trước FREEZE 39 giây). LƯU Ý: lúc T4 kiểm 04:31Z, P2 mới chỉ có LIMITS (30.103 B, mtime 04:17Z — sửa SAU giờ chốt 04:12Z ghi trong header, trong cửa W1-1, xem §8.2) và CHƯA có .done; P2 đã cập nhật LIMITS (30.103 → 32.758 B) + tạo .done + paths lúc 04:35Z. Tone: ĐẠT — max 0,046882 dB, 0/56 VƯỢT (ngưỡng 0,055 dB); chuỗi đề xuất 22 → 23. VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,065060 dB — TỐT HƠN 268. Vid head (cửa sổ đầu): 4/4 SẠCH, max |head| 0,023684 dB — LẦN ĐẦU 4/4 sạch. T10/parent kiểm lại việc P2 sửa LIMITS trong cửa W1-1 (04:17:03Z, xem §8.2).
- **P4-269: ĐÃ NỘP đủ 3 cờ** (LIMITS + .done, 04:12Z). N2a #70 — HOLD UNMET lần 70 (55/56). PAIRS arm K — KHÔNG CÓ cặp đối chứng độc lập phía P4 (THIẾU). P4 lưu ý: P3-269 gọi reboot 02:52:04Z là "#67" — LỆCH 1 so với chuẩn P4 (P3 bỏ sót reboot #67 trước đợt mở, cùng mẫu lỗi ở 268); parent (b)-268 dùng cách đánh số của P4.
- **T8-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 27.362 B + .done, 04:22Z — trong cửa W1-2, xem §8.2). Xem §11 (O8 cross-check).
- **T56-269: ĐÃ NỘP đủ 3 cờ** (LIMITS 36.982 B + .done, 04:28Z). POSTBOOT #247 PASS FINAL; #248 KHÔNG PASS, ĐÃ ĐÓNG; #249 PASS (chưa FINAL). O8 cross-check: 2/3 PASS (webkit1=1 [chỉ E0 WebSocket], webkit2=0, chromium=0) — DONE 03:59:39Z trên #249, bundle index-a5iXP8B5.js; S2 TrackPanel true cả 3 attempt — F-268-T8-4 ĐÃ SỬA. Harness 5 pha: ALL DONE 03:53:16Z (14m37s). Xvfb :199 — CƠ CHẾ BÁO HIỆU ĐÃ TRIỂN KHAI + CHẠY THẬT. STALE GIỮ 29 (số thô 30 gồm 1 running hold của T8). F-268-T56-1: KHÔNG tái phát trong 269. F-268-T56-2: XÁC NHẬN NỘI DUNG lần sửa 18:38:15Z. Suites: fail-loud 29/1/0 (T2 DƯƠNG TÍNH GIẢ — T8 giữ :199), waiter-glob 21/0/0, bootcheck-waiter 16/0/0, o8gate-glob 9/0/0. Reboot #67/#68: KHÔNG phán THẬT/KHÔNG (parent quyết). DECODE-269: T56 KHÔNG ghi file nào trong cửa (§7).
- **T9-269: CHƯA NỘP lúc T4 đóng** (không có LIMITS/.done trong docs/ lúc 04:34Z). T10/parent đối chiếu b2watch/marker-watch trong 3 cửa W1 sau.
- **T10-269 (closer):** CHƯA NỘP lúc T4 đóng (đương nhiên — closer đóng sau các lane).

## §11. POSTBOOT / (m) / ENOSPC / Replay / CA / O8 / (A) — tổng hợp (owner: T2/T5/T56/T7/T9; T4 chỉ trích)

- **Replay:** #249: dpkg 2 → 1.569, apt=0 từ poll #14 — replay XONG trên #249 (T5-269 + T56-269: REPLAY_DONE 02:58:29Z, watcher REPLAY_DONE 03:30:02Z; md5 `36635bdca6`). #248: replay XONG nhưng KHÔNG PASS (T56-269: dpkg 1.569 dòng, gói cuối libc-bin 02:37:59Z, md5 `b1ec271b` — NHƯNG KHÔNG CÓ poll0/poll2 → KHÔNG PASS, ĐÃ ĐÓNG). **POSTBOOT:** #249 PASS (cờ T56 `POSTBOOT_PASS-bb895581`, từ poll #55 — CHƯA FINAL, T56-269 phán FINAL khi #249 chết); #248 KHÔNG PASS (không cờ); #247 PASS, PHÁN FINAL (T5-269 + T56-269).
- **(m):** T2-269 phán #242 = 0 FINAL (đề xuất); (m) #249 triple (T1 đo): legs 50,170/50,245/50,280 ms (eids 14664/65/66 @02:52:54Z) — T2-269/T2-270 phán. **ENOSPC / OUTAGE:** T2-269 LIMITS — (m) #242 + ENOSPC #242/#247 + OUTAGE cửa 268; T4 không trích lại số chưa đọc. **E-247:** T5-269 đề xuất +8 → 21 (header) — đồng thời §7 ghi "+1 → 13 (run CEIL 29 trên #241, quy về đợt 268 theo tiền lệ (f)-266; T9 giữ ý kiến quy về khoảng liên-đợt)" — hai con số khác nhau trong cùng bản T5; T10/parent đối chiếu, T4 không tự cộng.
- **Pin:** T5-269 phán FINAL: #241 GHIM; #242/#244/#245/#246 KHÔNG GHIM; #243 KĐDK. **RAM-min 266 ĐẦY ĐỦ = 145.280 main / 408.512 live** (174/174 mẫu) — KHÔNG KỶ LỤC (kỷ lục live 156.960 kB); main 145.280 kB là main thấp nhất từng quan sát trên dữ liệu đầy đủ.
- **CA:** T7-269: run 269 CHƯA PHÁN (đang chạy lúc nộp 03:35Z); phương án A: 25ea70fc = #101, 9ea808fb = #102, run 269 = #103; F-218 53 → 55 theo phương án A (parent quyết); (c2) GIỮ 12.
- **O8 cross-check — XONG (T4 đối chiếu độc lập, không chạy lại):**
  - **T8-269 (owner): 3/3 FULL PASS (21/21 × 3, exit=0)** trên #249, bundle DSS_eF7i: webkit att1 exit=0 (04:11:45–04:12:44Z), webkit att2 exit=0 (04:12:44–04:13:44Z), chromium exit=0 (04:13:44–04:14:45Z). S2 `{"maskPanel":true,"trackPanel":true}` cả 3 run; S3/S5/S7 PASS; E0 sạch cả 3 run. Harness 5 pha run 1 DUY NHẤT, HOÀN CHỈNH 5/5 trên #249 (ALL DONE 04:10:56Z, phase-gate 17/0/0). F-268-T8-4 ĐÃ SỬA GỐC. Đề xuất chuỗi (parent quyết): O8 **13 → 14 (FULL PASS)**; 84l10-clean **4 → 5**; 86n2-clean **12 → 13**; stall 85m4 sạch đợt thứ 14.
  - **T56-269 (đối chiếu độc lập, cùng src/bundle): 2/3 PASS** — att1 20/21 (FAIL duy nhất E0 `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Connection refused` — teardown artifact, HMR ws refused sau khi trang đóng; cùng họ E0 đợt 266 att2; S0–S7 đều PASS), att2 21/21, chromium 21/21. DONE 03:59:39Z. S2 TrackPanel true cả 3 attempt — khớp T8. T56 KHÔNG phán chuỗi O8 (owner quyết).
  - **T4 đối chiếu:** T8 chạy O8 trên bundle DSS_eF7i (P1 sửa gốc xong 03:14:56Z, dist cập nhật 04:03:12Z); T56 chạy trên bundle index-a5iXP8B5.js (bundle cũ, trước khi P1 cập nhật dist) — HAI BUNDLE KHÁC NHAU nhưng cùng source đã sửa (preview.tsx fde1482c, EnhancePanel/MotionPanel sửa 03:14:56Z). Kết luận chung: lỗi TrackPanel đã hết (S2 true ở cả 6 run của T8+T56); E0 của T56 att1 không phải lỗi sản phẩm. T4 KHÔNG chạy lại O8 (T8 đã chạy đủ 3/3; cross-check độc lập của T56 đã khớp).
  - **Lưu ý thời gian:** O8 của T8 kết thúc 04:14:45Z — 14 s TRƯỚC khi gate yên mở (poll #109, 04:14:58Z). Lock vite của T8 (pid 78748, port 5560) còn tới poll #108 (04:14:13Z), nhả trước poll #109. O8 của T56 kết thúc 03:59:39Z (trước khi gate mở).
  - **F-268-T8-4: ĐÃ SỬA GỐC — T4 xác nhận đóng** (P1 verify 21/21; T8 owner 3/3 FULL PASS; T56 đối chiếu 20/21+21/21+21/21). Parent phán FINAL ở §14.2-269.
- **(A) / sampler v2:** P3-269: (A) long 1.485,7 ms; a 873,4; b 608,3; c 1.812,4 (lớn nhất đợt, kèm holdLoopRestart=1); d 627,0; smoke 823,6 — 0 RMS=0; TICK DROUGHT 0. **DECODE đề xuất 142 → 219 (77 F)** (P3 §13.2; parent phán FINAL).

## §12. F mới + F cũ liên quan

- **F-264-T4-1 (mất log poll): SỬA GỐC + KIỂM CHỨNG BẰNG THỰC THI — đề xuất ĐÓNG.** Xem §0/§2.4. Kill-test 5/5 poll còn nguyên (kit log 0/5); phát hiện /var/tmp tmpfs + chuyển sang persistent; chuyển live 0 mất/trùng; checkpoint persistent giữ trọn 111 poll + 3 attempt tới cuối đợt. Caveat: chưa có reboot sau khi chuyển để chứng minh end-to-end — T4-270 kiểm lại.
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG Ở (l)-268; T4-269 KIỂM LẠI A/B/C TRÊN #249 — CẢ 3 PASS, KHÔNG TÁI PHÁT.** A (rc=0 + partial 4/20) → attempt-killed, không attempt-done; B (rc=0 + đủ 20) → attempt-done exit=0; C (rc=2 + partial) → attempt-done exit=2. Log `trap-fix-test-269.log` (1.080 B). Attempt1 đợt này (exit=3, partial 9/20) → attempt-done — đúng hành vi fix.
- **F-269-T4-1 (MỚI — T4 tự báo): 4 file setup của T4 trong S1** — đề xuất T10/parent phán số F. Xem §9.5.
- **F-269-T4-2 (MỚI — T4 tự báo): đường dẫn stale `W=round268-t4` trong `t4-attempt-inner.sh:17` — toàn bộ output attempt rơi vào kit round268-t4.** File bị ảnh hưởng (đều có mtime trong đợt, boot bb895581): 3 JSON đo (1.380.929 B / 3.065.843 B / 3.155.496 B), 3 load-mid log (130/104/103 dòng), 3 run-webkit log, 3 vite log, 3 ps-after. Hậu quả: (a) analyzer tìm JSON ở round269-t4 → "KHONG CO JSON" cho cả 3 attempt; (b) check "file sửa sau marker" tìm `round266-*` và loại trừ `round268-t4` nên vacuous. T4 đã đọc trực tiếp dữ liệu từ round268-t4 và đối chiếu trong LIMITS này; các file được liệt kê đúng vị trí thật trong paths (§16). Sửa cho 270: đổi W sang round270-t4 + grep kit tìm `round26[0-9]-t4` trước khi đợt mở (xem §15).
- **F-269-T4-3 (MỚI — T4 tự báo): đường dẫn stale `W=round266-t4` trong `check-classb-t4.sh:21` — analyzer lớp B tìm sampler log ở round266-t4 (không tồn tại) nên B2/B5 "KHONG DANH GIA DUOC" cho cả 3 attempt.** Kết luận tự động VI PHAM đúng tổng thể (B5 vi phạm thật — xem §4.2) nhưng sai lý do. Sửa cho 270: đổi W sang round270-t4 (cùng grep như F-269-T4-2).
- **F-146-T4-1 (tickCost median > 60):** 0 lượt hợp lệ đợt này — không ghi nhận thêm vi phạm. (Tham chiếu: attempt2/3 median 42,0/40,0 — đều ≤60, nhưng không phải lượt hợp lệ nên không tính.)
- **F-268-T8-4 (TrackPanel vắng, O8 0/3 đợt 268): ĐÃ SỬA GỐC — T4 xác nhận đóng** (xem §11: P1 verify 21/21; T8 3/3 FULL PASS; T56 20/21+21/21+21/21). Parent phán FINAL.

## §13. Gate log (tóm tắt)

- `gate269.sh` CLEAR 6/6 sau GO (03:32:54Z) — trước GO: BLOCKED (DECODE-MEASURING hiện).
- WINS quét DECODE = cửa P3-269 (S1/G1/D1a — xem §9.1); W1 có 3 cửa (attempt1/2/3 — xem §8.1).
- `scan-windows-269-run.py` WINS = S1 ('2026-12-10T02:50:04Z','2026-12-10T02:52:13Z'), G1 ('2026-12-10T02:52:13Z','2026-12-10T02:54:02Z'), D1a ('2026-12-10T02:54:02Z','2026-12-10T03:29:41Z').
- Poller tự thoát 04:26:57Z sau attempt3 (ngân sách 3/3). Monitor thoát cùng lúc. Không còn process T4 nào chạy lúc nộp (trừ session này).

## §14. Neo cho T4-270

- **Yên #133: 0 lượt hợp lệ.** Chuỗi lượt hợp lệ **GIỮ 0**; chuỗi 0-valid **2 → 3**; P3' **GIỮ 82**.
- **Sổ:** distinct 220/223, occ 349/368, valid_rounds_p3 79. **Median chain:** n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. **Labellag (b) GIỮ 10; Lag5 (b) GIỮ 0.** Seq **307 MỚI** (tiềm năng — chưa ghi sổ; kiểm lại ở 270 nếu attempt hợp lệ có (c2)).
- **Boot lúc mở 270 (dự kiến): #249** (btime 1796871124 = 02:52:04Z, boot_id bb895581) — **đã có apt replay, đã có POSTBOOT_PASS** (T56 viết 03:33:25Z); T4-270 kiểm postboot/replay trên #249 trước khi gate mở (gate0 có thể đạt ngay từ đầu nếu cờ còn hiệu lực + check-only PASS). Nếu #249 cũng chết sớm như #248, cân nhắc nộp sớm với 0 attempt thay vì chờ gate.
- **Checkpoint poll GIỜ Ở `~/.cache/vcut-t4-checkpoints/round269-t4-log-checkpoint.log`** (persistent, ngoài cây quét) — T4-270 DÙNG LẠI đường này, KHÔNG dùng /var/tmp (tmpfs — xem §2.4). Sau reboot kế, kiểm checkpoint còn nguyên không (bằng chứng end-to-end cho F-264-T4-1).
- **SỬA NGAY TRƯỚC KHI ĐỢT 270 MỞ (F-269-T4-2/F-269-T4-3):** đổi `W` trong `t4-attempt-inner.sh:17` (round268-t4 → round270-t4) và `check-classb-t4.sh:21` (round266-t4 → round270-t4); grep toàn bộ kit tìm `round26[0-9]-t4` + `round269` và sửa hết trước khi đợt mở; kiểm bằng 1 attempt test (hoặc dry-run) rằng JSON + load-mid + classb rơi đúng vào kit 270.
- **tree-md5 hiện tại: fde1482c** (preview.tsx sau P1 sửa 03:01:30Z). Nếu P1 đổi preview.tsx nữa sau lúc T4 đóng, gate (0e) sẽ fail ở 270 (check-files fail → poller exit 13, không tiêu ngân sách — theo quyết 158) — cập nhật tree-md5.txt SAU KHI marker sạch (không ghi kit trong cửa — bài học F-269-T4-1).
- **F mở chuyển sang 270:** F-264-T4-1 (chờ parent phán ĐÓNG — đã sửa gốc + kiểm chứng; T4-270 kiểm checkpoint sau reboot kế); F-269-T4-1 (chờ parent phán số F); F-269-T4-2 + F-269-T4-3 (mới — T4-270 sửa trước khi đợt mở); F-268-T8-4 (chờ parent phán ĐÓNG — T8/T56 đã verify).
- **(q) parent-268 = 69** (neo cuối); (q) parent-269 chờ parent đóng đợt này.
- **DECODE-270:** cửa thật chờ P3-270 LIMITS §13.x — KHÔNG dùng mốc dự kiến trong brief hay khoảng MW tạm thời làm cửa quét chính thức (bài học (p)(14)-264). Nếu P3 chưa nộp lúc T4 cần quét, dùng marker-watch/driver-log làm tạm thời và ghi rõ là tạm thời như đợt 268/269. **QUÉT DECODE TRƯỚC KHI ĐỘNG VÀO BẤT KỲ FILE KIT NÀO SAU GO** (bài học §0(3): đồng bộ script sau GO đã ghi đè mtime S1 của 2 file).
- **W1-270:** 3 cửa ở 269 (lần đầu có cửa W1 kể từ khi theo dõi) + 4 file lane khác trong cửa — gate b2watch của T9 chưa được kiểm chứng (T9 chưa nộp); tiếp tục đối chiếu marker-watch.log + b2-spikes.log khi có W1; **gate-check NGAY TRƯỚC khi viết LIMITS/.done/paths** (bài học F-266-P2-1). **Cửa W1 có thể mở ĐỘT NGỘT sau thời gian kẹt dài** (đợt này: 1 giờ 39 phút kẹt rồi mở 3 cửa liên tiếp trong 12 phút) — các lane khác cần kiểm W1-ACTIVE trước mỗi lần ghi (P2/T8/T56 đã ghi trong cửa vì không biết cửa đã mở).
- **Chuỗi 0-vi-phạm W1: chờ parent phán** (đợt 269 có 4 file lane khác trong 3 cửa W1 — xem §8.2).
- **Reboot:** 2 reboot trong đợt 269 (#67 trước mở đợt, #68 giữa đợt) sau 4 reboot đợt 268 (#62–#65) + #66 sau đóng — máy đang reboot ~1 lần/30–60 phút; T4-270 chuẩn bị tinh thần resume nhiều lần + mất poll đệm nếu DECODE đang bật (nhưng checkpoint persistent giờ đã cứu được).

## §15. Vận hành / bài học

1. **/var/tmp LÀ TMPFS — checkpoint ra /var/tmp KHÔNG sống qua reboot.** Parent (l)-268 duyệt /var/tmp theo lý do "ngoài cây quét" mà không ai kiểm tra tính bền của nó. Bài học: trước khi chọn vị trí checkpoint ngoài cây quét, kiểm `df -T` (tmpfs = RAM = mất theo reboot) — chỉ dùng vị trí trên disk bền (btrfs) ngoài cây quét. Bằng chứng mất mát (thư mục trap-test + file edit) chính là thứ phát hiện ra lỗi này.
2. **Đừng sửa file kit khi cửa DECODE đã mở mà chưa kiểm gate.** 4 lần sửa setup của T4 rơi vào S1 vì T4 không kiểm marker trước khi chạy script sửa (gate check chạy SAU các lần sửa, trong cùng lượt). Bài học: `gate269.sh` phải chạy TRƯỚC mọi lần ghi kit trong đợt, không chỉ trước khi start poller (quy tắc mới từ 235 chỉ bắt trước mỗi lần ghi — T4 vi phạm chính quy tắc này ở đầu đợt).
3. **Quét DECODE TRƯỚC khi động vào file kit sau GO.** Đồng bộ script kit sau GO (03:32:54Z) đã ghi đè mtime/birth S1 của poll-wait + monitor — bằng chứng chỉ còn trong dump P3. Thứ tự đúng sau GO: (a) quét DECODE, (b) rồi mới sửa file kit.
4. **Bằng chứng chỉ ở /var/tmp sẽ mất khi reboot (lần thứ 14–15).** Kill-test + trap-test lần đầu đều để bằng chứng ở /var/tmp và mất 1 phần theo #68. Từ nay: mọi bằng chứng kiểm chứng thực thi phải ở trong kit hoặc `~/.cache/vcut-t4-checkpoints/` (disk bền), không chỉ /var/tmp.
5. **Chuyển checkpoint live giữa 2 instance KHÔNG mất poll nào** (i1 SIGKILL → copy checkpoint → i2 POLL_RESUME=last — chuỗi poll liên tục #1–#111). Cơ chế này dùng được cho mọi lần đổi vị trí checkpoint sau này.
6. **Đồng hồ lệch giữa các boot liên tiếp** (~20–40 s, cũ nhanh hơn) — mọi mốc giờ sát reboot phải ghi rõ theo đồng hồ nào; quét DECODE ở giây biên có thể gán sai cửa khi trộn đồng hồ (S1/G1/D1a đợt này + smoke JSON ở đúng biên 02:52:13Z).
7. **Biên nửa-mở [a,b) vs đóng [a,b] làm dịch file ở giây biên giữa 2 cửa kề** (smoke log/JSON: P3 đếm S1, T4 đếm G1; driver log/d.log ở giây GO 03:29:41Z: P3 đếm D1a, T4 loại). Khi đối chiếu 2 lần quét, so sánh HỢP các cửa, không so từng cửa riêng.
8. **Kit copy giữa các đợt PHẢI grep đường dẫn stale — F-269-T4-2/F-269-T4-3.** Kit 269 copy từ 268 (và 268 copy từ 266) nhưng 2 script giữ đường dẫn cũ (`t4-attempt-inner.sh:17` W=round268-t4; `check-classb-t4.sh:21` W=round266-t4). Hậu quả: toàn bộ output attempt rơi sai kit; analyzer lớp B không tìm thấy sampler. Quy tắc mới: TRƯỚC khi đợt mở, grep toàn bộ kit tìm `round26[0-9]-t4` + số đợt cũ và sửa hết; kiểm bằng 1 lần chạy thử (dry-run hoặc attempt test) rằng output rơi đúng kit mới.
9. **Lớp B "KHONG DANH GIA DUOC" không có nghĩa là "không nhiễm" — và cũng không có nghĩa là "nhiễm".** Khi analyzer không tìm thấy sampler, verdict tự động là VI PHAM (an toàn) nhưng lý do sai; T4 phải đánh giá lại bằng tay với file thật trước khi kết luận. Đợt này: đánh giá lại cho thấy B5 vi phạm thật (1 mẫu RAM <500 MB mỗi attempt) nên verdict VI PHAM đứng — nhưng nếu file thật cho thấy B2/B5 đều DAT thì verdict phải sửa (và T4 phải ghi rõ cả hai).
10. **Cửa W1 có thể mở đột ngột sau thời gian kẹt dài — các lane khác cần kiểm W1-ACTIVE trước mỗi lần ghi.** Đợt này gate kẹt 1 giờ 39 phút rồi mở 3 cửa liên tiếp trong 12 phút; P2/T8/T56 đều ghi file trong cửa vì không biết cửa đã mở (P2 sửa LIMITS sau giờ chốt; T8 nộp LIMITS trong cửa W1-2). Quy tắc đứng: kiểm marker (DECODE/W1) trước mỗi lần ghi file, không chỉ trước khi bắt đầu làm việc.

## §16. Phạm vi đo

- **Thời gian đo:** Yên #133 đo trên boot #249; poller chạy 02:53:25Z–04:26:57Z qua 2 instance (i1 #1–#13, i2 #14–#111); 3 attempt 04:14:59Z–04:26:57Z; quét DECODE chạy 03:38:30Z (sau GO 03:29:41Z); quét W1 chạy 04:28Z (sau khi attempt3 kết thúc).
- **Boot lúc viết LIMITS:** #249 (btime 1796871124 = 02:52:04Z, boot_id bb895581 — kiểm trực tiếp trước khi viết, 04:34:39Z). Không có reboot #69 tới lúc nộp.
- **File stage (batch phase9-round269-t4):** LIMITS này + `.done` (tạo SAU lần sửa LIMITS cuối) + paths file. Chỉ stage, KHÔNG push; không release/tag. Paths liệt kê file ở VỊ TRÍ THẬT của chúng (gồm 3 JSON đo + 3 load-mid log ở round268-t4 và 3 file classb ở round266-t4 — xem F-269-T4-2/F-269-T4-3; các file này là output của T4-269 dù nằm sai kit).
- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round269-t4/` (poll-t4.log, poll-test-269.log, chain-t4.log, phase-gate-269.log, scan-windows-269-out.txt, scan-windows-269-run.py, distinct-seq-ledger.json, trap-fix-test-269.log, trap-fix-test-269.sh, ckpt-test-269/, round269-t4-log-checkpoint-MASTER.log, poll-wait-t4-269.sh (CKPTLOG persistent), monitor-269.sh (CKPTLOG persistent), gate269.sh, run-attempt-269.sh (trap F-266-T4-2), run-analyzers-269.sh, check-files-269.sh, scan-windows-269.py, build-median-chain-269.py, distinct-seq-269.py, attempt-done-attempt{1,2,3}-bb895581, ps-before-t4-attempt{1,2,3}-bb895581.txt, marker-t4-attempt{1,2,3}-bb895581, apt-history-before-attempt{1,2,3}-bb895581.txt, dpkg-lines-before-attempt{1,2,3}-bb895581.txt, blockers-list-*.txt, blockers-ps-*.txt).
- **Output attempt ở vị trí thật (do F-269-T4-2):** `hidden_files/round268-t4/preview-b-f3-flip-webkit-t4-attempt{1,2,3}-bb895581.json` + `load-mid-t4-attempt{1,2,3}-bb895581.log` + `run-webkit-t4-attempt{1,2,3}-bb895581.log` + `vite-5187-t4-attempt{1,2,3}-bb895581.log` + `ps-after-t4-attempt{1,2,3}-bb895581.txt`; `hidden_files/round266-t4/classb-t4-attempt{1,2,3}-bb895581.txt` (do F-269-T4-3).
- **Persistent (ngoài cây quét):** `~/.cache/vcut-t4-checkpoints/` (checkpoint log chính + bản copy poller/monitor + bằng chứng kill-test/trap-test + LIMITS draft).

---
*Batch stage / Tổng batch: đợt 269 T4 — 3 file text (LIMITS + .done + paths) + file đo tham chiếu (JSON/log, xem §16).*
