# T4-272 — Yên #136 + W1 — LIMITS

Đợt 272 mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); hạn cứng 23:35:51Z (06:35:51 +07 11/12); FREEZE ~22:35:51Z. Poller deadline 23:00:00Z (theo mẫu 270/271). **Nộp: 22:42Z 10/12/2026 (sau FREEZE, trước hạn cứng — poller đã thoát có verdict 21:53:27Z, không cần chờ tới deadline poller).**
Boot lúc mở #255 (btime 1796934908 = 20:35:08Z; reboot #74 #254→#255 ~43 giây TRƯỚC khi đợt mở). **Trong đợt có 1 reboot: #75 (#255→#256, 21:05:43Z, TRONG cửa DECODE — xem §2.7).** /tmp WIPE #21 (lúc mở) + #22 (sau #75).
Kernel: 7.0.0-56-generic (kiểm trực tiếp `uname -r` lúc 20:41:13Z; #255 và #256).

## §0. Verdict (parent phán FINAL ở §14.2-272)

- **Yên #136: 0 LƯỢT HỢP LỆ — 3/3 attempt đã dùng, CẢ 3 INVALID vì tickCost median > 60 ms (75,0 / 69,0 / 70,0).** Đây là đợt ĐẦU TIÊN gate A mở được kể từ khi tree-md5 được cập nhật (xem §2.5) — khác 270/271 (gate không mở lần nào). Cả 3 attempt đều 20/20 pass + class B 5/5 DAT + F6' DONG + labellag (b) 0 occurrence — chỉ tickCost median vượt bar 60 ms nên không hợp lệ. **Verdict: 0 valid → P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 5 → 6 (đợt 0-valid thứ 4 liên tiếp sau #133/#134/#135).** Neo parent (l)-271: P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-272: 3 cửa, 0 vi phạm — T4 phán FINAL cho toàn đợt (xem §8). Chuỗi 0-vi-phạm 0 → 1** (đợt đầu tiên CÓ cửa W1 và 0 vi phạm kể từ khi chuỗi VỀ 0 — tiền lệ (o)-270/(p)-185: chuỗi chỉ tính lại từ 1 ở đợt đầu tiên có cửa và 0 vi phạm).
- **F-271-T4-1: ĐÃ SỬA GỐC ở setup đợt 272** (xem §12) — kit 272 sạch stale, check-files + trap test PASS, poll #1/#2 tree=YES ngay từ đầu.
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-272 kiểm lại A/B/C trên #255 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (trap-fix-test-272.sh, 20:43:47–48Z, boot a8df2a27; log `~/.cache/vcut-t4-checkpoints/trap-fix-test-272.log`).
- **DECODE-272: T4 quét độc lập, đối chiếu P3 — tập file KHỚP TUYỆT ĐỐI (24 unique). P3 đề xuất 291 → 292 (1 F = T56 replay-watch-272.log trong G1); P4 đồng thuận. T4 CHẤP NHẬN đề xuất P3** (xem §9.3/§9.5 — 2 file monitor của T4: P3 xếp caveat daemon-append 0 F theo tiền lệ poller-log 271; T4 giữ tự báo để parent phán; nếu đếm cả 2: 3 F → 294).
- **Reboot #75 TRONG cửa DECODE, giết poller i1 + monitor + session T4** (xem §2.7) — resume i2 làm tay 21:07:29Z, checkpoint nguyên vẹn 0 mất (poll #1–#30 đầy đủ). Đây là reboot thật THỨ NĂM liên tiếp checkpoint sống qua (#70–#75, trừ #74 xảy ra trước khi poller chạy).

## §1. Boot — thời gian đo + boot_id

- **#255:** btime **1796934908** = 20:35:08Z, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3` (khớp brief; kiểm trực tiếp `/proc/stat` + `boot_id` lúc 20:41:13Z).
- **#254:** btime 1796920434 = 16:33:54Z (T4-271), boot_id `563108a1-e929-4e3e-a4d8-e218566caf9d`. Sống 16:33:54Z → 20:35:08Z (14.474 s). Chết theo reboot #74, ~43 giây trước khi đợt mở.
- Kernel 7.0.0-56-generic trên #255 (kiểm trực tiếp lúc 20:41:13Z). **/tmp BỊ WIPE theo #74** (ls /tmp lúc 20:42Z = 0 mục).
- **dpkg.log:** 1.569 dòng từ poll #1 (20:44:00Z), apt=0 — replay xong trước khi poller chạy (cùng số dòng với #251/#252/#253).
- **#256:** btime **1796936743** = 21:05:43Z (theo đồng hồ #256), boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 21:06:45Z). Kernel 7.0.0-56-generic (kiểm trực tiếp). **/tmp BỊ WIPE theo #75** (ls /tmp lúc 21:06:45Z = 0 mục — WIPE #22).
- **Reboot #74/#75 THẬT/KHÔNG:** parent quyết ở §14.2-272 (T4 chỉ báo cáo sự kiện + btime/boot_id kiểm trực tiếp).

## §2. Poller — ĐÃ XONG (77 poll, 2 boot; poller thoát 21:53:27Z có verdict "DA HET 3 ATTEMPT/DT")

### §2.1. Lịch sử instance

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 40547 | 20:44:00Z | #1–#30 (boot #255) | CHẾT theo reboot #75 (~21:05:4x–21:06:0xZ; poll cuối #30 21:05:53Z theo đồng hồ #255) |
| i2 | 2326 | 21:07:29Z (POLL_RESUME=30) | #31–#77 (boot #256) | THOÁT có verdict 21:53:27Z (đã hết 3 attempt, 0 lượt hợp lệ) |

- **Monitor:** 40621 (chết theo #75) → 2422 (khởi động lại 21:07:29Z cùng i2; thoát 21:53:33Z sau khi thấy verdict — đúng F-246-T4-20, không khởi động lại poller đã thoát có verdict).
- **Poll bị mất do #75:** poller chết sau #30 (21:05:53Z, đồng hồ #255) và resume ở #31 (21:07:29Z, đồng hồ #256) — khoảng trống ~1,5 phút ≈ 2 poll không đo được (không phải mất dữ liệu: checkpoint giữ trọn #1–#30, 0 mất — xem §2.4/§2.7). Đồng hồ lệch giữa 2 boot ~10 s (btime #256 21:05:43Z trong khi poll #30 ghi 21:05:53Z theo đồng hồ #255 — nhỏ hơn lệch 30–40 s của 269/270/271; đừng suy diễn thứ tự sự kiện chỉ từ timestamp tuyệt đối khi đổi boot).
- **Vị trí chạy:** poller + monitor chạy từ bản copy persistent `~/.cache/vcut-t4-checkpoints/` (poll-wait-t4-272.sh + monitor-272.sh — diff với kit = trống, kiểm 20:43:53Z); CKPTLOG persistent `~/.cache/vcut-t4-checkpoints/round272-t4-log-checkpoint.log` (ngay từ poll #1).
- **Phase-gate checkpoint:** poll-t4.log / chain-t4.log / phase-gate-272.log trong kit — flush sau GO (DECODE) theo thiết kế marker-based (mtime 21:53:27Z / 21:53:27Z / 21:49:09Z — đều SAU GO 21:40:09Z).

### §2.2. Gate A (tới poll #77, 21:49:09Z — poller thoát sau attempt3)

**Trên #255 (poll #1–#12, trước DECODE):** tải cao luân phiên, RAM dao động 601–3.205 MB, gate0=T4-check-only từ poll #4 nhưng load5 > 2 ở phần lớn thời gian.
- Poll #1 (20:44:00Z): load1 1,61 / load5 1,58; RAM 1.068 MB; tree YES 30fe95fd; blockers 0; check-only BỎ QUA (khe tách-pha P2, trước 20:45:51Z); gate0=khong-dat; decode-flag=0.
- Poll #2 (20:44:45Z): load1 1,78 / load5 1,67; RAM 1.327 MB; tree YES; check-only BỎ QUA (khe tách-pha); gate0=khong-dat.
- Poll #3 (20:45:30Z): check-only BỎ QUA (khe tách-pha — poll này TRƯỚC 20:45:51Z, khác 271 khi poll #3 đã sau mốc tách-pha).
- Poll #4 (20:46:15Z): load1 1,67 / load5 1,72; RAM 1.017 MB; **postboot_exit=0 (pb_age=0), gate0=T4-check-only** — check-only ĐẦU TIÊN trên #255 PASS: "DU DIEU KIEN chay WebKit" (log postboot-t4-272-gate0wait-i1-4.log).
- Poll #5 (20:47:01Z): load1 3,40 / load5 2,15; RAM 1.334 MB; gate0=T4-check-only (pb_age=0 — check-only chạy cả ở #5, mốc i≡1 mod 4).
- Poll #7 (20:48:32Z): **RAM min trên #255: 601 MB.**
- Poll #9 (20:50:03Z): load1 4,21 / load5 3,53; RAM 2.189 MB; gate0=T4-check-only (pb_age=0); check-only chạy lần 3.
- Poll #10–#12 (20:50:49Z–20:52:19Z): load1 3,48–3,64, load5 3,46–3,50; RAM 1.762–2.366 MB; gate0=T4-check-only (pb_age 1–3); tree YES; decode-flag=0.
- **Thống kê #255 (poll #1–#30):** 30 poll liên tục; load1 min 0,11 / max 8,18; load5 min 1,58 / max 5,21; load5 < 2 ở 6 poll; RAM min 601 (#7) / max 3.205 MB; RAM < 1.024 MB ở 5 poll; blockers comm-based > 0 ở 6 poll (max 1, legacy max 2); lock=khong ở CẢ 30 poll; gate0=T4-check-only ở #4–#12 (9 poll), khong-dat từ #13 (DECODE bật); t5flag=chua-co suốt (T56 không viết cờ cho #255 trong đợt — chỉ có POSTBOOT_PASS-a8df2a27 + POSTBOOT_FINAL-a8df2a27-T56-272.txt, xem §2.3); tree=YES ở CẢ 30 poll; decode-flag=1 ở #13–#30 (18 poll).

**Trên #256 (poll #31–#74, trong DECODE):** check-only KHÔNG BAO GIỜ chạy (DECODE bật suốt — BỎ QUA theo thiết kế, no F-227-T4-2); gate0=khong-dat suốt; pb_age lên tới 44.
- Poll #31 (21:07:29Z, resume): load1 2,74 / load5 1,37; RAM 1.382 MB; tree YES; postboot_exit=chua-chay (pb_age=1); gate0=khong-dat; decode-flag=1.
- Poll #33–#37 (21:08:59Z–21:12:01Z): load1 1,10–6,14, load5 1,15–3,47; RAM 791–1.091 MB; blockers=1 ở #33–#37 (comm-based; legacy=1–2).
- Poll #55 (21:25:35Z): load1 0,85 / load5 1,60; **RAM 106 MB — RAM min toàn đợt (kỷ lục mới, thấp hơn 318 MB của 271)**; gate0=khong-dat (pb_age=25); decode-flag=1.
- Poll #65 (21:33:08Z): load1 0,26 / load5 1,31; RAM 712 MB; gate0=khong-dat (pb_age=35); decode-flag=1.
- Poll #74 (21:39:56Z): load1 1,28 / load5 1,79; RAM 2.068 MB; gate0=khong-dat (pb_age=44 — max đợt); decode-flag=1 (poll cuối cùng còn flag=1).
- **Thống kê #256 trước GO (poll #31–#74):** 44 poll liên tục; load1 0,26–6,14; load5 1,08–3,64; load5 < 2 ở 21 poll; RAM 106–2.670 MB (max 2.670 MB ở #40); RAM < 1.024 MB ở 17 poll; blockers comm-based > 0 ở 5 poll (max 1); lock=khong ở CẢ 44 poll; gate0=khong-dat suốt (check-only chưa từng chạy trên #256 trước GO); t5flag=chua-co suốt; tree=YES suốt; decode-flag=1 suốt.

**Sau GO (poll #75–#77 — 3 poll mở cửa liên tiếp):**
- **Poll #75 (21:40:41Z): check-only chạy ngay sau GO — postboot_exit=0 (pb_age=0), gate0=T4-check-only** (log postboot-t4-272-gate0wait-i2-75.log); load1 0,82 / load5 1,60; RAM 1.911 MB; blockers=0; lock=khong; tree YES; decode-flag=0 — **CUA YEN MO → attempt1 chạy ngay** (21:40:41Z).
- Poll #76 (21:44:53Z): load1 1,54 / load5 1,54; RAM 2.426 MB; gate0=T4-check-only (pb_age=1); tree YES — **CUA YEN MO → attempt2 chạy ngay** (21:44:54Z).
- Poll #77 (21:49:09Z): load1 1,00 / load5 1,55; **RAM 3.642 MB (max toàn đợt)**; gate0=T4-check-only (pb_age=0 — check-only chạy lại); tree YES — **CUA YEN MO → attempt3 chạy ngay** (21:49:09Z). Poller thoát 21:53:27Z sau khi attempt3 xong (đã hết 3 attempt).
- **Thống kê TOÀN ĐỢT (poll #1–#77, 2 boot):** 77 poll liên tục, không trùng/khuyết (trừ khoảng trống reboot #75 ~1,5 phút ≈ 2 poll không đo được giữa #30 và #31); load1 min 0,11 / max 8,18; load5 min 1,08 / max 5,21; load5 < 2 ở 30 poll; RAM min 106 (#55) / max 3.642 MB (#77); RAM < 1.024 MB ở 22 poll; blockers comm-based > 0 ở 11 poll (max 1, legacy max 2); lock=khong ở CẢ 77 poll (không lane nào giữ vite lock trong lúc poller chạy); gate0=T4-check-only ở #4–#12 (9 poll) + #75–#77 (3 poll), khong-dat còn lại; t5flag=chua-co suốt 77 poll (T56 không viết POSTBOOT_PASS cho boot đang chạy trong đợt — xem §2.3); decode-flag=1 ở 62 poll (#13–#74, liên tục qua reboot); pb_age max 44 (poll #74); check-only chạy 5 lần (pb_age=0 ở #4, #5, #9, #75, #77).

### §2.3. Gate 0 — postboot / T5 / dpkg (tới poll #77 — poller đã thoát)

- **#255:** t5flag=chua-co từ poll #1 tới #30; **KHÔNG có cờ T5 nào cho #255 lúc poller chạy.** Sau đó T56-272 đã viết `POSTBOOT_PASS-a8df2a27` (1.459 B, md5 `dc0778afb340f517d969d0c21b055155`, viết 21:44Z sau W1-GO) + `POSTBOOT_FINAL-a8df2a27-T56-272.txt` — **POSTBOOT #255 = PASS FINAL theo T56-272** (poll0/poll2 byte-identical, md5 3104b268, exit 0; selfcheck 929 B md5 a9bcf641, 20:52:11Z). T5-272 KHÔNG phán POSTBOOT #253 FINAL — (q)-271 giao cho T56-272; T5 chỉ ghi nhận bằng chứng đã kiểm độc lập.
- **Check-only của T4:** postboot_exit=0 từ poll #4 (20:46:15Z — check-only ĐẦU TIÊN, PASS "DU DIEU KIEN chay WebKit"; log postboot-t4-272-gate0wait-i1-4.log). Check-only chạy ở poll #4 (luật PB=chua-chay — chưa từng chạy; poll #3 bị BỎ QUA vì khe tách-pha), #5, #9 (pb_age về 0 ở mỗi lần chạy) — rồi BỎ QUA khi DECODE bật (#13–#74) theo thiết kế (no F-227-T4-2); chạy lại ngay sau GO ở #75 (21:40:41Z, pb_age=0, log postboot-t4-272-gate0wait-i2-75.log), rồi #77 (pb_age=0, log postboot-t4-272-gate0wait-i2-77.log). **Ngưỡng gate0: PB=0 + pb_age ≤ 3 → T4-check-only; pb_age ≥ 4 → khong-dat** (poll #13 pb_age=4 = khong-dat; pb_age max 44 ở poll #74).
- **dpkg.log:** 1.569 dòng từ poll #1 (replay xong trước poller; apt=0 suốt). Theo T01-272: entry đầu 20:35:41Z = boot+33s, entry cuối 20:37:44Z, không ghi thêm tới 20:42:24Z.
- **Trên #256 (kiểm cuối 21:59Z):** t5flag=chua-co suốt 47 poll #31–#77 (chưa có cờ T5 cho #256 lúc poller thoát 21:53:27Z — T56-272 phán POSTBOOT #256); check-only PASS ngay sau GO ở #75 (poll đầu tiên postboot_exit=0 trên #256 — trước đó postboot_exit=chua-chay vì DECODE bật suốt từ lúc resume); gate0=T4-check-only ở #75–#77 (3 poll). Trên #256: 3 attempt, 0 lượt hợp lệ (xem §3).
- **POSTBOOT #254 = PASS theo check-only T4 (poll #149, 271)** — T56-272 đã viết `POSTBOOT_FINAL-563108a1-T56-272.txt` (T4 thấy lúc 21:59Z); T5-272/T56-272 phán FINAL. **POSTBOOT #253 = PASS FINAL** (T56-271/T5-271 đồng thuận; T5-272 §1b xác nhận lại bằng chứng).

### §2.4. Checkpoint — SỐNG QUA REBOOT #75 (bằng chứng thứ năm liên tiếp)

- **Checkpoint 272:** `~/.cache/vcut-t4-checkpoints/round272-t4-log-checkpoint.log` — **202.401 B, md5 `740b970e98e3e84dd0fbfcaa68ff0e91`, 160 dòng "poll #"** (kiểm trực tiếp 22:04Z, sau khi poller thoát) — 77 poll đầy đủ (#1–#77, 0 trùng/khuyết ngoài khoảng trống reboot), 0 mất.
- **Checkpoint 271 còn nguyên sau reboot #75:** kiểm trực tiếp sau #75 (21:06:45Z): poll #1–#30 đầy đủ trong checkpoint 272 lúc resume — 0 mất/trùng (xem §2.7).
- **Vị trí bền:** `df -T ~/.cache` = `/dev/mapper/rv` btrfs (disk, không phải tmpfs) — đã xác minh ở 270.
- Đây là reboot thật THỨ NĂM liên tiếp checkpoint sống qua (#70, #71, #72, #73, #75 — #74 xảy ra trước khi poller 272 chạy nên không tính cho checkpoint 272). F-264-T4-1 ĐÃ ĐÓNG ở (l)-270 — T4-272 chỉ ghi nhận bằng chứng bổ sung, không đề xuất lại.

### §2.5. Gate A ĐÃ MỞ (khác 270/271) — nhờ cập nhật tree-md5.txt

- **Điều kiện GATE_ALL trong poll-wait-t4-272.sh:** GATE0OK=1 + PB=0 + APTN=0 + **TREEOK=1** + load1<2 + load5<2 + RAM≥1024 + LOCKOK + blockers=0 + DECODEF=0. TREEOK=1 chỉ khi `tree=YES` (preview.tsx md5 == tree-md5.txt = 30fe95fd sau cập nhật setup — xem §12).
- **tree=YES ở CẢ 77 poll** (preview.tsx không đổi lần nào trong đợt — md5 30fe95fd, mtime 16:02:46Z từ cuối đợt 271). Khác 271 (tree chặn cứng từ poll #10): đợt 272 gate A chỉ còn bị chặn bởi load/RAM/gate0/DECODE — và đã mở ngay ở poll đầu tiên sau GO (#75) khi mọi điều kiện khác xanh.
- **Bằng chứng cập nhật tree-md5.txt đúng:** poll #1/#2 đã tree=YES ngay từ đầu (không còn MD5-KHAC từ poll đầu); check-files-272.sh setup PASS (preview.tsx md5=30fe95fd == tree-md5.txt mới); 3 cửa yên mở liên tiếp #75/#76/#77.

### §2.6. tree-md5 — preview.tsx KHÔNG ĐỔI cả đợt

- tree=YES (md5 `30fe95fd` — preview.tsx == tree-md5.txt mới) ở poll #1–#77. **0 lần đổi trong đợt** (khác 271: 4 lần đổi; 270: 0 lần đổi; 269: 2 lần đổi trong D1a).
- `~/workspace/repo-1/.git` KHÔNG TỒN TẠI — repo-1 ở đây là cây làm việc không có .git; kiểm tree chỉ bằng md5 preview.tsx (như mọi đợt).

### §2.7. Reboot #75 — poller chết theo boot, resume i2 (bổ sung sau khi đóng nháp §2)

- **Reboot #75 (#255 → #256, ~21:05:4x–21:06:0xZ giờ thật):** btime **1796936743** = 21:05:43Z (theo đồng hồ #256), boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 21:06:45Z). #255 sống 20:35:08Z → 21:05:43Z (1.835 s theo btime 2 boot). Kernel 7.0.0-56-generic trên #256 (kiểm trực tiếp). **/tmp BỊ WIPE theo #75** (ls /tmp lúc 21:06:45Z = 0 mục — WIPE #22; trước #75 /tmp cũng 0 mục sau WIPE #21).
- **Poller i1 CHẾT theo reboot:** poll cuối trên #255 là **#30 (21:05:53Z theo đồng hồ #255)** với load1 2,61/load5 2,06, lock=khong, blockers=0, RAM 904 MB, tree=YES:30fe95fd, gate0=khong-dat (pb_age=21), decode-flag=1. **0 attempt đã dùng lúc reboot** (gate chưa mở lần nào — DECODE đang bật) — không attempt nào bị giết. Session làm việc của T4 cũng bị gián đoạn (runtime restart cùng lúc với reboot — 2 lệnh sleep kiểm tra định kỳ mất kết quả xác nhận; chỉ là lệnh đọc, không có tác vụ nào bị lặp).
- **Checkpoint persistent SỐNG QUA #75:** `round272-t4-log-checkpoint.log` 12.271 B lúc 21:05Z (kiểm 21:06:45Z), poll #1–#30 đầy đủ, 0 mất — bằng chứng thứ năm liên tiếp. **preview.tsx SỐNG QUA #75 vẫn là 30fe95fd** (poll #31/#32) — tree vẫn YES, gate A không bị chặn bởi tree sau reboot.
- **DECODE SỐNG QUA #75:** marker DECODE-MEASURING vẫn HIỆN sau reboot (file trong hidden_files, không phải /tmp) — cửa DECODE là MỘT cửa liên tục 20:53:04Z → 21:40:09Z (xem §9.1); poller ghi 2 dòng MO (20:53:04Z + 21:07:29Z lúc resume) là artefact của resume, không phải 2 cửa thật — T4 ghi rõ ở §9.1.
- **Resume i2 (T4 làm tay, 21:07:29Z):** `POLL_RESUME=30 POLL_INST=i2` từ bản copy persistent (`~/.cache/vcut-t4-checkpoints/poll-wait-t4-272.sh`); monitor-272.sh khởi động lại cùng lúc (pid 2422). Poller ghi dòng `BOOT-DOI RESUME poll #30 2026-12-10T21:07:29Z boot-hien-tai=bc5b4d1e btime=2026-12-10T21:05:43Z boot-trong-log-cuoi=a8df2a27 (doi boot: a8df2a27 -> bc5b4d1e)` rồi tiếp tục poll #31 (21:07:29Z) trên #256 — chuỗi poll liên tục #1–#30 (#255) → #31+ (#256), không trùng/khuyết (chỉ thiếu ~2 poll trong khoảng trống reboot).
- **Gate0 trên #256 (mới):** t5flag=chua-co (T56-272 chưa viết cờ cho #256 — cờ POSTBOOT_PASS-a8df2a27 của #255 không áp cho boot mới); postboot_exit=chua-chay ở poll #31–#74 (check-only BỎ QUA vì DECODE bật suốt — không phải FAIL); gate0=khong-dat. Poll #75 (21:40:41Z, ngay sau GO): check-only chạy — postboot_exit=0 (pb_age=0), gate0=T4-check-only, cửa yên mở ngay.
- **Reboot #75 THẬT/KHÔNG:** parent quyết ở §14.2-272 (T4 chỉ báo cáo sự kiện + btime/boot_id kiểm trực tiếp). Lưu ý: reboot xảy ra TRONG cửa DECODE (20:53:04Z–21:40:09Z) và TRƯỚC FREEZE (22:35:51Z) — poller resume kịp và chạy đủ 3 attempt trước khi thoát 21:53:27Z.
- **Poller thoát có verdict (21:53:27Z):** `attempt3-bc5b4d1e khong hop le - DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller (agent xem xet)`. Monitor thoát 21:53:33Z sau khi thấy verdict (F-246-T4-20). Checkpoint cuối: `~/.cache/vcut-t4-checkpoints/round272-t4-log-checkpoint.log` **202.401 B, md5 `740b970e98e3e84dd0fbfcaa68ff0e91`, 160 dòng "poll #"** (kiểm 22:04Z) — 77 poll đầy đủ + dòng BOOT-DOI + dòng thoát. Kit logs: poll-t4.log (mtime 21:53:27Z), chain-t4.log 21:53:27Z, phase-gate-272.log (mtime 21:49:09Z), decode-windows-272.txt (21:53:27Z).

## §3. Attempt — 3/3 đã dùng, 0 lượt hợp lệ

- **3 attempt, 0 CUA YEN HỢP LỆ, 0 lượt hợp lệ.** Gate A mở 3 lần liên tiếp sau GO (#75/#76/#77); cả 3 attempt đều chạy đủ 20/20 pass, exit=0, nhưng tickCost median vượt bar 60 ms nên KHÔNG hợp lệ (xem §4).
- Ngân sách 3 attempt đã hết. Không có attempt nào bị giết bởi reboot #75 (0 attempt đã dùng lúc reboot — xem §2.7).
- Khác 270/271 (0 attempt vì gate không mở): 272 là đợt đầu tiên sau 3 đợt 0-attempt mà gate mở được — nhờ cập nhật tree-md5.txt (xem §2.5).

| Attempt | Tag | Cửa (W1-ACTIVE) | Chạy | Kết quả |
|---|---|---|---|---|
| 1 | attempt1-bc5b4d1e | 21:40:41Z–21:44:29Z | 20/20, exit=0 | INVALID — tickCost median 75,0 ms |
| 2 | attempt2-bc5b4d1e | 21:44:54Z–21:48:41Z | 20/20, exit=0 | INVALID — tickCost median 69,0 ms |
| 3 | attempt3-bc5b4d1e | 21:49:10Z–21:52:54Z | 20/20, exit=0 | INVALID — tickCost median 70,0 ms |

## §4. Class B — 5/5 DAT ở cả 3 attempt (không phải nguyên nhân invalid)

- **Attempt1:** LOP-B-TONG DAT 5/5 (B1 load5 cuối 1,49 ≤ 2,5; B2 load1 max 2,46 ≤ 4 + không process phân tích nặng khác — ps-before/after chỉ có shell launcher của T9 + sampler/b2watch/marker-watch/autotrigger của T9, là hạ tầng đo, không phải lane phân tích khác; B3 không reboot trong lúc đo; B4 pgrep -x=0, ps exact-comm=0, dpkg delta=0; B5 RAM min 661 MB, 0 mẫu < 500 MB). Ghi nhận: 43/110 mẫu RAM < 1.024 MB (cảnh báo, không vi phạm). Sampler n=110, load1_max=2,46, RAM 661–1.743 MB; dpkg 1.569 → 1.569 (delta 0); boot không đổi (btime #256).
- **Attempt2:** LOP-B-TONG DAT 5/5 (B1 load5 cuối 1,61; B2 load1 max 3,64; B3 DAT; B4 pgrep -x=0, ps exact-comm=0, dpkg delta=0; B5 RAM min 2.131 MB, 0 mẫu < 500 MB). Ghi nhận: 0/109 mẫu RAM < 1.024 MB. Sampler n=109, load1_max=3,64, RAM 2.131–2.772 MB; dpkg delta 0.
- **Attempt3:** LOP-B-TONG DAT 5/5 (B1 load5 cuối 1,16; B2 load1 max 2,06; B3 DAT; B4 pgrep -x=0, ps exact-comm=0, dpkg delta=0; B5 RAM min 2.464 MB, 0 mẫu < 500 MB). Ghi nhận: 0/108 mẫu RAM < 1.024 MB. Sampler n=108, load1_max=2,06, RAM 2.464–3.698 MB; dpkg delta 0.
- **Kết luận:** class B không loại attempt nào — nguyên nhân invalid duy nhất là tickCost median > 60 ms (xem §5).

## §5. Số đo yên — 0 lượt hợp lệ (chỉ có số đo attempt INVALID, không dùng làm P3')

- Không có lượt hợp lệ → không có số đo yên nào (không có P3' mới, không có chuỗi lượt hợp lệ mới). Các số dưới đây là số đo của attempt INVALID — ghi để chẩn đoán, KHÔNG đưa vào sổ/median chain.
- **Attempt1 (preview-b-f3-flip-webkit-t4-attempt1-bc5b4d1e.json, 3.408.247 B):** 20/20 pass; tickCost n=460 median=75,0 p90=105,0 max=172 min=52; hậu flip+2000ms n=345 median=77,0; tBlend gap n=369 median=134,0 p90=203,6 max=3.436; BlendTick/pass=18,5; rAF/pass median=31 (min 25, max 43); webkit=27,2; pageErrs=[]. F6' DONG (skipLatest n=89, nhân 100,0%, pixel-verified 100,0%). Labellag (b) lag≥+5f: 0 occurrence (n=178, median 0f, p90 0f, max 1f, min −15f, âm 2). Stall: tick hậu-flip n=282; baseline P(stall≥2)=103/281=0,367; (c2)=0 — không có seq để kiểm P3'.
- **Attempt2 (3.406.715 B):** 20/20 pass; tickCost n=492 median=69,0 p90=103,9 max=211 min=52; hậu flip+2000ms n=372 median=69,0; tBlend gap n=400 median=133,0 p90=192,0 max=2.945; BlendTick/pass=20,1; rAF/pass median=31 (min 23, max 39); webkit=27,2; pageErrs=[]. F6' DONG (skipLatest n=90, nhân 100,0%, pixel-verified 100,0%). Labellag (b) lag≥+5f: 0 occurrence (n=180, median 0f, p90 0f, max 4f, min −1f, âm 1). Stall: tick hậu-flip n=306; baseline P(stall≥2)=104/305=0,341; seq 143: labelMs=43.492 prev=43.492 stall_truoc=6 → P3' DAT; P3' TONG: 1/1 seq stall≥2 — P3' DAT (mỗi seq đều ở cuối chuỗi đồng bằng ≥ 2 tick). (P3' là prereg DEF v0.5 cho 138+; P3 A1 nghiêm ngặt vẫn giữ và báo riêng.)
- **Attempt3 (3.424.694 B):** 20/20 pass; tickCost n=498 median=70,0 p90=99,0 max=174 min=52; hậu flip+2000ms n=376 median=69,0; tBlend gap n=404 median=131,0 p90=179,7 max=2.662; BlendTick/pass=20,2; rAF/pass median=30 (min 26, max 42); webkit=27,2; pageErrs=[]. F6' DONG (skipLatest n=101, nhân 100,0%, pixel-verified 100,0%). Labellag (b) lag≥+5f: 0 occurrence (n=202, median 0f, p90 0f, max 4f, min −13f, âm 14). Stall: tick hậu-flip n=307; baseline P(stall≥2)=116/306=0,379; (c2)=0 — không có seq để kiểm P3'.
- **Chẩn đoán tickCost (để parent/T10 xem xét, T4 không tự đổi bar):** cả 3 attempt đều vượt bar 60 ms với biên +9/+10/+15 ms (69,0/70,0/75,0); p90 99–105 ms; min 52 ms (sát bar — ngay cả tick nhanh nhất cũng gần 60). Cả 3 chạy trên cùng boot #256, cùng preview.tsx 30fe95fd (rect-fix (a) của P1-271), cùng webkit 27,2. Không có dấu hiệu nhiễu ngoài (class B 5/5 cả 3; load/RAM trong cửa đều trong ngưỡng). TickCost cao là tính chất ổn định của lượt đo này, không phải outlier một attempt.

## §6. Sổ P3' — GIỮ (0 lượt hợp lệ)

- **P3' GIỮ 82. Sổ GIỮ: distinct 220/223, occ 349/368, valid_rounds_p3 79.** Không chạy build-median-chain / distinct-seq (không có lượt hợp lệ mới — theo đúng mẫu 270/271).
- Chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 5 → 6 (yên #136 là đợt 0-valid thứ 4 liên tiếp sau #133/#134/#135).

## §7. Labellag — GIỮ

- **labellag (b) GIỮ 10; lag5 (b) GIỮ 0.** Không có lượt hợp lệ mới nên không đo lại (dù cả 3 attempt INVALID đều có (b) lag≥+5f = 0 occurrence — số này thuộc attempt invalid, không đưa vào sổ).
- seq 307 vẫn MỚI HOÀN TOÀN (không có lượt nào để kiểm).

## §8. W1 — 3 CỬA, 0 VI PHẠM (T4 phán FINAL cho toàn đợt)

- **W1-272: 3 cửa, 0 vi phạm.** 3 cửa = 3 attempt (W1-ACTIVE 3 đường: round272-t4/ + hidden_files/ + repo-1/): cửa 1 21:40:41Z–21:44:29Z (attempt1), cửa 2 21:44:54Z–21:48:41Z (attempt2), cửa 3 21:49:10Z–21:52:54Z (attempt3). Poller chạy tới khi thoát có verdict 21:53:27Z — cửa sổ quan sát đầy đủ 20:44:00Z–21:53:27Z, 2 boot.
- **Bằng chứng 0 vi phạm (T4 đọc trực tiếp b2-spikes.log của T9, 22:0xZ):** 0 dòng `=== SPIKE` nào có timestamp trong bất kỳ cửa nào trong 3 cửa. Dòng duy nhất trong cửa là `=== GATE-SUPPRESSED first=[2026-12-10T21:45:55Z load1=3.64] last=[2026-12-10T21:46:37Z load1=3.09] count=22 (W1-ACTIVE present, no spike written) ===` — nằm trong cửa 2 (attempt2): đây là tóm tắt ức chế theo thiết kế (b2watch-gated-272.sh, fix F-265-T9-2, parent (o)-265: khi W1-ACTIVE hiện, watcher KHÔNG ghi spike mà chỉ đếm số lần ức chế) — tải cao đó là của chính probe WebKit của T4 (load1 3,64 KHỚP load1_max=3,64 của sampler attempt2), không phải process ngoài. 3 dòng GATE-SUPPRESSED còn lại trong log đều từ 09/12 (đợt cũ), không liên quan đợt 272.
- **Bối cảnh:** spike gần nhất ngoài cửa: 21:21:40Z/21:21:45Z (load1 4,01/3,77, boot bc5b4d1e — trong cửa DECODE, không phải cửa W1); spike sau khi poller thoát: 22:01:19Z+ (load1 ~10,28 — sau 21:53:27Z, ngoài mọi cửa W1; có thể là harness lane khác, T4 không phán).
- **Chuỗi 0-vi-phạm 0 → 1** theo tiền lệ (o)-270/(p)-185: 270/271 là 0 cửa (gate chưa kiểm chứng, chuỗi GIỮ 0); 272 là đợt đầu tiên CÓ cửa W1 và 0 vi phạm sau khi chuỗi VỀ 0 → tính lại từ 1.
- Đối chiếu: T7-272 ghi "W1 = 0 cửa tới lúc nộp" (~20:50Z, trước khi DECODE mở) — KHỚP với T4 tới thời điểm đó; T9-272 đếm **1 cửa gộp** (mở 21:40:41Z, đóng ~21:53Z) trong khi T4 đếm **3 cửa theo attempt** — cùng kết luận **0 vi phạm** (T9: "0 spike trong cửa W1", "22 poll bị chặn trong W1" = GATE-SUPPRESSED; T4: 0 dòng SPIKE + 1 dòng GATE-SUPPRESSED count=22 trong cửa 2). T4 phán FINAL cho toàn đợt (tới 21:53:27Z) vì gate mở 3 lần sau GO. Parent quyết cách đếm cửa cho chuỗi (3 theo attempt hay 1 gộp — không đổi số vi phạm = 0).
- Không có vi phạm nào để liệt kê; không có (c2) mới (xem §10 — (c2) 14 → 15 theo T7-272).

## §9. DECODE — quét ĐỘC LẬP của T4 (dùng đúng cửa P3-272)

### §9.1. Cửa (theo P3 decode-scan272-out.txt, quét 21:41:56Z, 264.851 file; P3-272 LIMITS chưa nộp lúc T4 quét — T4 dùng file quét của P3, không dùng mốc dự kiến)

- **S1 [20:52:22Z, 20:54:28Z]** (1796935942, 1796936068) — smoke trên #255; marker đặt 20:52:22Z (poller thấy flag=0 ở poll #12 20:52:19Z và flag=1 ở poll #13 20:53:04Z — mốc P3 nằm trong bracket này, KHỚP).
- **G1 [20:54:28Z, 20:55:50Z]** (1796936068, 1796936150) — khe giữa smoke và driver D1a (82 s; chứa lần gỡ marker sau smoke + driver start 20:55:50Z).
- **D1a [20:55:50Z, 21:40:09Z]** (1796936150, 1796938809) — driver-272: long OK, a/b/c/d OK; **kết thúc ở trap-GO 21:40:09Z** (poller thấy flag=1 ở poll #74 21:39:56Z và flag=0 ở poll #75 21:40:41Z — mốc P3 nằm trong bracket này, KHỚP; T5-272 ghi marker CLEAR 21:40:23Z theo vòng chờ của T5 — cũng trong bracket).
- **LƯU Ý — cửa DECODE là MỘT cửa liên tục, không phải hai:** marker DECODE-MEASURING bật 20:53:04Z (theo poll) và tắt 21:40:41Z (theo poll), SỐNG QUA reboot #75 (file marker trong hidden_files, không phải /tmp). Poller ghi 2 dòng MO trong decode-windows-272.txt (20:53:04Z + 21:07:29Z lúc resume i2) — dòng MO thứ hai là artefact của resume (poller không biết marker đã bật từ trước reboot vì nó chết theo boot), không phải cửa mới. Cửa thật: S1+G1+D1a liên tục 20:52:22Z–21:40:09Z (~47m47s theo mốc P3; ~47m37s theo poll 20:53:04Z–21:40:41Z). T4 dùng đúng 3 cửa S1/G1/D1a của P3 để quét (không gộp, không tách thêm).

### §9.2. Quét độc lập của T4 (scan-windows-272-run.py — bản copy của scan-windows-271-run.py với WINS = cửa P3-272, thay bằng regex `^WINS=\{.*$` — đúng bài học lỗi quét 270; chạy 22:03:49Z)

- Quét 287.866 file (mtime) / 287.866 (birth), rc=0, stderr trống (xem scan-windows-272-out.err.txt); output `scan-windows-272-out.txt`. Số file khác P3 (264.851) vì P3 loại `node_modules` + `.git` ở repo-1, T4 quét toàn bộ.
- **S1:** mtime repo-1 = 0; hidden (trừ T4) = 0; birth = 1 (smoke log P3). **G1:** mtime repo-1 = 0; hidden (trừ T4) = 3 (smoke log + smoke JSON + replay-watch-272.log); birth = 1 (smoke JSON). **D1a:** mtime repo-1 = 0; hidden (trừ T4) = 15 (toàn P3 driver); birth = 17 (P3 driver 17).
- **T4 trong mọi cửa: 0 file theo bộ lọc quét** (scan loại `round272-t4` khỏi hidden — xem §9.4: 2 file monitor của T4 có mtime trong D1a, T4 TỰ BÁO riêng, không giấu trong bộ lọc).

### §9.3. Đối chiếu với quét chính thức của P3 (decode-scan272-out.txt, 21:41:56Z)

- **Cửa dùng CHUNG:** S1/G1/D1a giống hệt (cùng epoch). **Hợp các cửa: P3 24 file unique vs T4 thấy trực tiếp 22 + 2 file giải thích được (b2-spikes.log append-live + conc272-d.log ở biên đóng phải) + 2 file monitor T4 tự báo = 24 — KHỚP NHAU về tập file** (xem chi tiết dưới).
- **Khác biệt do biên nửa-mở [a,b) (T4) vs đóng [a,b] (P3):** smoke JSON (birth+mtime 20:54:28Z): P3 đếm S1 + G1, T4 chỉ G1; 3 file driver (birth 20:55:50Z): P3 đếm G1 + D1a, T4 chỉ D1a; driver-272.log + probe-272-longA-normal-d.log (mtime 21:40:09Z) + conc272-d.log (birth+mtime 21:40:09Z): P3 đếm D1a, T4 loại (nằm ở biên đóng phải). **Hợp các cửa thì 2 lần quét KHỚP NHAU về tập file** (trừ 1 file append-live dưới).
- **1 file append-live (cùng mẫu 270/271):** `round265-t9/b2-spikes.log` (mtime 21:38:25Z lúc P3 quét → trôi khỏi D1a lúc T4 quét 22:03Z vì append liên tục) — log live đang append, không phải file mới — T4 không cộng thêm.
- **Caveat daemon-append đứng:** `b2-spikes.log` (T9) + `early-rate272.log` (P3, birth 20:56:58Z trong D1a, mtime 21:23:23Z) + `replay-watch-272.log` (T56, birth 20:51:03Z trước S1, mtime 20:55:35Z trong G1 — append vào log đã có) + `poll-t4.log`/`chain-t4.log`/`phase-gate-272.log` (T4, chỉ flush sau GO — mtime 21:49:09Z/21:53:27Z, SAU GO) ghi liên tục qua các cửa nhưng thoát quét mtime — ghi nhận bỏ sót, KHÔNG cộng F.
- **ĐỐI CHIẾU VỚI ĐỀ XUẤT P3 (P3-272 LIMITS nộp 22:13:06Z, 25.394 B): P3 đề xuất DECODE 291 → 292 (1 F = S1 0 + G1 1 + D1a 0; 1 F là T56 replay-watch-272.log, MTIME 20:55:35Z trong G1). P4-272 đồng thuận (291 → 292, 1 F — T4 scan chưa có lúc P4 đóng). T4 CHẤP NHẬN đề xuất P3: tập file KHỚP TUYỆT ĐỐI (24 unique, cùng 20 P3 + 4 lane khác, cùng 3 caveat daemon b2-spikes.log + 2 monitor T4 + ... — xem §9.5); khác biệt duy nhất là phân loại 2 file monitor của T4: P3 xếp caveat daemon-append 0 F (tiền lệ poller-log 271, `round271-t10-poll.log`); T4 đã tự báo chúng là ứng viên F ở §9.5 và để parent phán (nếu đếm cả 2: 3 F → 294).** Parent phán FINAL ở §14.2-272.

### §9.4. File các lane trong các cửa (tự báo đầy đủ cho T4; các lane khác theo P3)

- **S1 — 2 file (P3):** P3 ×2 driver (smoke log birth 20:52:22Z + smoke JSON birth+mtime 20:54:28Z, 0 F). **T4 ×0.**
- **G1 — 6 file (P3):** P3 ×3 driver (long log + driver-272.log + driver-272-nohup.out, birth 20:55:50Z, 0 F) + smoke log (MTIME 20:55:27Z) + smoke JSON (20:54:28Z, biên); T56 ×1 (replay-watch-272.log, MTIME 20:55:35Z — append vào log birth 20:51:03Z, daemon-append 0 F). **T4 ×0.**
- **D1a — 21 file (P3):** P3 ×18 driver (0 F — gồm driver-272.log + probe-272-longA-normal-d.log + conc272-d.log ở biên đóng phải 21:40:09Z); T9 ×1 (b2-spikes.log, MTIME 21:38:25Z lúc P3 quét — daemon-append 0 F); **T4 ×2 (monitor-272.err.log + monitor-272.out.log, MTIME 21:07:32Z — xem §9.5).** **T4 ×0 theo bộ lọc quét (2 file monitor tự báo riêng).**
- **Repo-1 trong S1/G1/D1a: 0 file** (giống 270; khác 271: 3 file). Không lane nào sửa src trong cửa DECODE đợt này.

### §9.5. Ứng viên F (để T10/parent phán — T4 chỉ liệt kê, KHÔNG tự cộng số)

- **monitor-272.out.log + monitor-272.err.log trong D1a (2 file, MTIME 21:07:32Z):** mtime này do T4 khởi động lại monitor sau reboot #75 (21:07:29Z, cùng lúc resume poller i2) — shell redirect `> monitor-272.out.log` truncate file + monitor ghi dòng đầu, TRONG lúc marker DECODE đang bật (cửa D1a liên tục 20:55:50Z–21:40:09Z). Đây là thao tác khôi phục bắt buộc sau reboot (monitor phải sống lại để canh poller — không restart thì poller i2 chết sớm sẽ không ai khởi động lại), không phải ghi đo lường. Cùng file đã tồn tại từ 20:44:03Z (trước S1) — không phải file mới; nội dung cuối (mtime 21:53:33Z) là dòng thoát sau GO. T4 TỰ BÁO 2 file này (P3 đếm 2 file trong D1a; T4 không giấu sau bộ lọc loại round272-t4). **T10/parent phán 2 F hay 0 F (caveat khôi phục-sau-reboot).** Nếu tính: DECODE 291 → 293 (2 F, cả 2 là T4).
- **Tổng ứng viên (chưa trừ driver/daemon, theo cách đếm P3-270/271):** S1 0 + G1 1 (T56 replay-watch) + D1a 0 = **1 F** (P3 đề xuất); P3 driver 2+3+18 = 23 file 0 F (tính cả 3 file ở biên đóng phải); daemon/live 0 F: b2-spikes.log + early-rate272.log + 3 log poller T4 (flush sau GO) + 2 log monitor T4 (caveat daemon-append theo P3, ứng viên F theo T4 — xem dưới). **KHỚP TUYỆT ĐỐI với đề xuất P3 (291 → 292, 1 F) và quét độc lập P4 — 3 lần quét độc lập (P3, T4, P4) đồng thuận về tập file và số F (P4 đóng trước khi có scan T4 nhưng cùng kết luận 1 F).** Parent phán FINAL ở §14.2-272.
- **Ghi chú phân loại (để parent phán):** 1 F duy nhất là **T56 replay-watch-272.log (G1, MTIME 20:55:35Z, birth 20:51:03Z)** — log poll dpkg của T56; dòng cuối trong G1 là `W1-SKIP-SUMMARY` (6 dòng poll bị nuốt trong cửa W1). P3 đếm 1 F; T56 chưa nộp LIMITS lúc P3 đóng — T56 tự báo (kiểu F-271-T56-1). **2 file monitor của T4** (monitor-272.out.log + monitor-272.err.log, MTIME 21:07:32Z trong D1a): T4 tự báo là ứng viên F ở F-272-T4-1 (§12) vì mtime do resume-restart (truncate + ghi lại) trong lúc DECODE bật; P3 xếp chúng là caveat daemon-append 0 F (tiền lệ poller-log 271) với lý do: stdio của monitor daemon, live-append, (re)created lúc monitor khởi động lại sau reboot #75, nội dung là vòng đời poller/attempt. **Nếu parent đếm cả 2: DECODE 291 → 294 (3 F).** T4 không tranh luận thêm — ghi cả hai cách đếm để parent quyết.

## §10. Đối chiếu các lane (đọc trực tiếp LIMITS đã nộp tới 22:37Z, sau FREEZE; chỉ T56/T10 chưa nộp lúc T4 chốt)

- **P1-272 (22.544 B, .done 22:21Z — bản CUỐI, đã cập nhật sau prereg): Arm N — BÁC. H1 VẪN MỞ.** Pooled OLD stab10 **18,44** (sd 2,40, khoảng 15,78–21,12, n=6) vs bar ≤15 (cách 3,44), vs K 16,69 (+1,75), vs M 17,01 (+1,43), vs J 16,93 (+1,51); stab9v **16,45** (sd 2,85) — TỐT NHẤT từ trước (vượt M 16,58 −0,13); bal 16,09; validity 0 INVALID (38 snapshot). Không đề xuất arm O đợt này. **Object-fit fix — ĐÃ LÀM 22:19:45Z** (preview.tsx toProject content-rect + styles.css `object-fit: contain`; tsc exit=0, build staging exit=0; bundle mới `index-DA3R7cKv.js` 1.861.794 B md5 `2ae285d9…`; **CHƯA verify O8** — T8 verify; KHÔNG copy dist/). **Tone DpsjYYVi — ĐẠT (2 lần đo độc lập: lần 2 max 0,047620 dB, lần 1 max 0,048382 dB, 0/56 vượt).** **FPS — KHÔNG ĐẠT 1,00×** (2 clean run, mean stab/off 0,53; pooled clean 261–272: 7 run, 0,67). **Lưu ý cho T4-273: P1 sửa preview.tsx SAU khi poller T4 thoát (mtime 22:18:07Z) — md5 hiện tại fc77a247, KHÔNG còn 30fe95fd (xem §14).**
- **P2-272 (38.045 B, .done 22:34Z): Tone ĐẠT — max 0,048288 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB); chuỗi đề xuất **25 → 26**; biên 0,006712 dB. **VID 0/28 ĐẠT (max 0,065687 dB)** — cải thiện mạnh so với 271 (0,107909); xu hướng tệ dần 269→271 ĐÃ GÃY. **Vid head 3/4 SẠCH (b −0,115510 nổ)** — KHÔNG ĐẠT trọn 4/4; chuỗi 4/4 GIỮ 0; tương quan first-sound ↔ |head| của 271 ĐÃ GÃY. **Volkey v2: 8/8 ĐẠT (max 0,161 dB). W1' (kfvol v2): 4/4 ĐẠT (max 0,0297 dB), chuỗi ≤0,0315 dB 4 → 5.** W1-head spike KHÔNG tái phát (đợt thứ 9). **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 7/44 case ≥0,90×** (271: 0/44); **1 pass ĐẠT TRỌN 4/4 (pass a: 0,99/1,00/1,00/1,00× — pass trọn đầu tiên kể từ 269)**; trigger (f)-266 KHÔNG kích hoạt (7/44 > 5/44); **trần ~0,87× ĐÃ GÃY** (tỉ lệ cao nhất 1,00×); **giả thuyết rAF ĐÃ ĐƯỢC CHỨNG MINH BẰNG SỐ ĐO** (rAF hiệu dụng 31–60 fps; ct/wall ≈ fps/60); warmup ≥300 KHÔNG đủ một mình. Chuẩn (ii) GIỮ NGUYÊN. **Postfix: SẠCH ×4, chuỗi 7 → 8. (A) KHÔNG ĐẠT (chuỗi 1 → 0). Sampler v2 CHẠY, chuỗi BẬT 5 → 6.** tsc exit 0. **P2: 0 F mới; 0 file trong mọi cửa DECODE, 0 vi phạm W1.**
- **P3-272 (25.394 B, .done 22:13Z): (A) KHÔNG ĐẠT** — a 2 mẫu + b 2 mẫu RMS=0 sau tiếng đầu (ph 290–291); chuỗi đề xuất **1 → 0**. **DECODE đề xuất 291 → 292 (1 F)** — xem §9.3/§9.5 (T4 CHẤP NHẬN). Driver 5/5 OK att1, GO 21:40:09Z; **F-272-P3-1** (reboot #75 giữa pass a — driver + watcher chết, khởi động lại 21:09:34/21:09:37Z trên #256); **F-272-P3-2** (watcher lần chạy đầu sai đường dẫn tương đối — file lạ `~/early-rate-watcher272-nohup.out` 58 B đã xóa). Build exit=0 (20,59 s); suite **148/148 PASS**; AB-NOFIX PASS. Repo-1: 0 file đổi trong cửa DECODE.
- **P4-272 (21.515 B, .done 22:34Z): N2a #73 HOLD UNMET 55/56** (3 run giống hệt, chỉ fail pitch-artifact-440). **Arm N BÁC** (pooled OLD stab10 18,44 — KHỚP từng số P1-272 §4.1). **DECODE 291 → 292 (1 F)** — đồng thuận P3. **Merge push #12: 99 batch / 251 entry / 217 distinct / 207 mới** — khớp từng số parent rr271-count.py. FPS sạch đợt 272 KHÔNG ĐẠT 1,00× (2 run sạch, mean 0,53; tổng 5 run sạch mean 0,72). Đồng hồ (recon P2) KHÔNG ĐẠT (ii) — 7/44. Tone DpsjYYVi (recon) ĐẠT max 0,048288 dB. Object-fit fix XONG 22:19:45Z, bundle DA3R7cKv CHƯA verify O8.
- **T01-272 (16.354 B, 20:46Z): Boot #255 survey 12/12 ĐẦY ĐỦ** (20:41:19–20:42:24Z; btime/boot_id/kernel KHỚP brief). **GAP §198 ĐÃ APPEND 20:45:20Z** (TRƯỚC S1, gate CLEAR; GAP 2.511.919 B / 9c1b884d → 2.546.553 B / c09e8e34; 3.674 → 3.696 dòng; trích CHỈ từ §14.2-271 bản parent thật). Reboot #74: chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG. Không có kit mạo danh parent đợt 272 (kiểm 20:43Z).
- **T1-272 (30.153 B): Backfill đọc #20 — ĐỀ XUẤT ĐÓNG LANE** (trio 0/3 vĩnh viễn, không còn kiểm chứng được; (a) `claimed = finished` = 0 hàng chỉ còn là tripwire — bàn giao cho T7 giữ bằng 1 COUNT trong lần đọc CA; phantom GIỮ 3). **Sub-60 W272 TẠM = 45/543 CHƯA CHỐT** (run 272 đang chạy; khi xong với cf-final X: 46/(543+X)). **F-272-T1-1** (mâu thuẫn đánh số CA: run trung gian 02af67d7 = CA #108, run 272 = CA #109 theo phương án A — T7-272/parent quyết). **F-272-T1-2** (caveat: thành phần W271-parent KHÔNG xác minh được — c3b5a9be bị prune trong cửa bao trùm giờ parent đóng 271; nếu prune sau giờ đóng thì snapshot sub-60 thật lúc đóng là 46/552). GAP §112: KHÔNG còn nợ cập nhật. Spawn đợt 272 = 14 spawn, sid 3017–3030.
- **T2-272 (19.300 B, nộp 21:40Z, TRƯỚC FREEZE): (m) #252 = 1 FINAL + (m) #254 = 1 FINAL** (triple #252 eids 14726/14727/14728, run 270, legs 51,003/51,065/51,102 s — PHÁT HIỆN MỚI, chưa được quan sát trong đợt 271; triple #254 eids 14770/14771/14772, run 271, legs 42,823/42,896/42,936 s — KHỚP TỪNG SỐ với parent (d)-271). **(m) #251/#253/#255 = 0 FINAL** (không triple). **(m) #256 = 1 QUAN SÁT, CHƯA FINAL** (eids 14804/14805/14806, run 272, legs 46,215/46,320/46,379 s — T2-273 phán FINAL khi run 272 xong). **n (m) 135/161 → 137/166 (đề xuất)** — đính chính projection (d)-271 "n → 136/162" (parent giả định chỉ phán #254). Reboot #75 trong đợt; /tmp WIPE #22.
- **T5-272 (51.133 B): Pin #252 KĐDK (FINAL); Replay #253 FULL FINAL (chuỗi 15 → 16); E-247 GIỮ 23 (0 ghìm mới); RAM-min 271 ĐẦY ĐỦ 395.296 main / 378.796 live (110/110, KHÔNG ĐỔI so với đóng băng); B2 #81 ĐẦY ĐỦ = 620; live #89 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 9.820); birefnet 271 ĐẦY ĐỦ 0 WOULD-FIRE.** **DECODE-272 MỞ 20:55:50Z — GO 21:40:09Z** (marker CLEAR 21:40:23Z theo vòng chờ T5 — KHỚP bracket poller #74/#75). Reboot #75 TRONG DECODE — /tmp WIPE #22 xóa nháp + script phân tích của T5; T5 viết lại + chạy lại, số KHỚP bản trước từng số. T5-272: 0 F mới.
- **T7-272 (45.042 B, nộp ~20:50Z — TRƯỚC khi DECODE mở): CA #108 = run 02af67d7, ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); run 272 CHƯA PHÁN** (lúc T7 nộp; T1-272 sau đó nêu run 272 = CA #109 theo phương án A — T7-272/parent quyết); **worker đổi muộn 19 → 20; (c2) 14 → 15;** backfill đọc #20; sub-60 W272 45/543; **W1 = 0 cửa tới lúc nộp** (KHỚP T4 tới thời điểm đó — T4 phán FINAL 3 cửa 0 vi phạm, xem §8); T7 = 0 file trong mọi cửa DECODE quan sát được.
- **T8-272 (30.649 B, .done 22:21Z): Harness run 1 trên #256: 4/5 pha exit=0, KHÔNG HOÀN CHỈNH** — webkit 84l10 E4 PASS, chromium 84l10 E4 PASS, chromium 85m4 PASS, chromium 86n2 P6 KHÔNG-KẸT; webkit 85m4 exit=1 (P2 W7-TÁI-HIỆN +1, natural-end, KHÔNG phải stall). **O8 KHÔNG CHẠY (0/3 run, NOT RUN — không phải FAIL sản phẩm):** gate poll postboot=0 (không có bằng chứng postboot cho #256; CHUAN bị chặn bởi 85m4=1). Đề xuất: **O8 GIỮ 14; 84l10-clean 1 → 2; 86n2-clean 15 → 16; stall 85m4 sạch đợt thứ 17. T8: 0 F trong cửa DECODE-272.**
- **T9-272 (57.576 B, .done 22:30Z): Pin #252 = KĐDK (T5-272 phán FINAL; T9-272 KHỚP TUYỆT ĐỐI). Pin #253 = KHÔNG GHIM** (T9-272 phán; T5-272 hoãn sang T5-273). **Pin #255 = HỒ SƠ** (đề xuất KHÔNG GHIM; T9-273/T5-273 phán FINAL). **RAM-min 271 ĐẦY ĐỦ = 395.296 main / 378.796 live (110/110) — KHỚP T5-272 TUYỆT ĐỐI. B2 #81 ĐẦY ĐỦ = 620. Live #89 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 9.820).** RAM-min 272 LIVE (snapshot 22:22:25Z, 94/94) = 355.496/363.236; B2 #82 LIVE = 340; live #90 LIVE KHÔNG ĐẠT (tổng 9.914). **ENOSPC #254 = NO DATA (0/3, FINAL); #255 = 1/3 UNDETERMINED; #256 = 2/3 lúc nộp.** Sampler v2 CHẠY (chuỗi BẬT 5 → 6). **Gate b2watch 272: 22 poll bị chặn trong W1 (GATE-SUPPRESSED thứ 4); 0 spike trong cửa W1 — KHỚP TUYỆT ĐỐI với T4 (§8). W1-272: T9 đếm 1 cửa gộp (mở 21:40:41Z, đóng ~21:53Z; attempts 1–3, 0 lượt hợp lệ — T4-272 phán FINAL).** T9 0 file ghi tay trong cửa; daemon-append caveat 0 F; relaunch lan 272b trong D1a chỉ append vào log đã có, 0 file mới.
- **T56-272: CHƯA NỘP LIMITS lúc T4 chốt** (chỉ có cờ POSTBOOT_FINAL-*.txt — #253/#254/#255 đều PASS FINAL, xem §2.3). **T10-272: CHƯA NỘP lúc T4 chốt.**

## §11. Chuỗi / neo tổng hợp (để parent phán ở §14.2-272)

- **Yên #136 = 0 valid (3/3 attempt INVALID vì tickCost)** → P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 5 → 6; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0.
- **W1-272: 3 cửa, 0 vi phạm** → chuỗi 0-vi-phạm 0 → 1 (đợt đầu tiên CÓ cửa và 0 vi phạm kể từ khi chuỗi VỀ 0).
- **(m) #252 = 1 FINAL + (m) #254 = 1 FINAL (T2-272)** → n 135/161 → 137/166 (đề xuất); (m) #251/#253/#255 = 0 FINAL; (m) #256 = 1 QUAN SÁT (T2-273 phán FINAL).
- **POSTBOOT: #253 PASS FINAL + #254 PASS FINAL + #255 PASS FINAL (T56-272 đã viết cả 3 file POSTBOOT_FINAL-*-T56-272.txt lúc 21:44Z, sau W1-GO); #256 chưa phán (T56-273).** #254 FINAL theo check-only T4 (KHÔNG có cờ POSTBOOT_PASS-563108a1 trên đĩa — T56 + T01-272 find độc lập 20:42Z; bằng chứng: poll #149–#176 exit=0 liên tục, 7 log gate0wait byte-identical md5 e1e3c624).
- **Replay #253 FULL FINAL (chuỗi 15 → 16, T5-272); pin #252 KĐDK (FINAL, T5-272).** E-247 GIỮ 23.
- **CA #108 đề xuất KHÔNG TÍNH (T7-272); run 272 = CA #109 theo phương án A (T1-272 nêu, T7/parent quyết).**
- **Backfill: T1-272 ĐỀ XUẤT ĐÓNG LANE sau đọc #20** (trio mất vĩnh viễn; tripwire (a) bàn giao cho T7).
- **DECODE 291 → 292 (1 F = T56 replay-watch-272.log trong G1; P3/P4/T4 đồng thuận về tập file 24 unique và số F).** 2 file monitor T4 (MTIME trong D1a do resume sau reboot #75): P3 xếp caveat daemon-append 0 F (tiền lệ poller-log 271); T4 tự báo là ứng viên F (F-272-T4-1) — parent phán; nếu đếm cả 2: 3 F → 294.
- **Reboot #74/#75: T4 chỉ báo cáo sự kiện; parent phán THẬT/KHÔNG ở §14.2-272.** #75 xảy ra TRONG cửa DECODE; 0 attempt bị giết.
- **(c2): 14 → 15** (T7-272). **F-218: parent phán (T4 không cộng).** **STALE: (T4 không quan sát thay đổi; T56-272 xem LIMITS T56).**

## §12. F mới + F cũ liên quan

- **F-272-T4-1 (MỚI — T4 TỰ BÁO): 2 file monitor của T4 có mtime trong cửa D1a-272 do resume sau reboot #75** (monitor-272.out.log + monitor-272.err.log, MTIME 21:07:32Z — xem §9.5). Thao tác khôi phục bắt buộc sau reboot (monitor phải sống lại để canh poller); cùng file đã tồn tại từ 20:44:03Z (trước S1), không phải file mới. **P3-272 xếp 2 file này là caveat daemon-append 0 F** (tiền lệ poller-log 271) và đề xuất DECODE 291 → 292 (1 F = T56 replay-watch); **P4-272 đồng thuận. T4 CHẤP NHẬN đề xuất P3** nhưng giữ tự báo ở đây để parent phán cuối: nếu đếm cả 2: DECODE 291 → 294 (3 F).
- **F-271-T4-1 (MỚI đợt 271 — ĐÃ SỬA GỐC ở setup đợt 272, 20:42–20:43Z):** chuỗi thời gian/md5 đợt 270 còn sót trong kit 271 (comment + log-string, KHÔNG ảnh hưởng chức năng). Đã sửa hết trước khi poller chạy:
  - `poll-wait-t4-272.sh` dòng 25: md5 `7de56451` → `30fe95fd` (ghi rõ lịch sử: 7de56451 đợt 244, fde1482c đợt 271).
  - Dòng 43/44/47: "Han cat 11:00Z ... han co ~16:35Z, han cung 11:35:51Z" → "Han cat 23:00Z ... han co ~22:35Z, han cung 23:35:51Z".
  - Dòng 88/351/385/393: "02:45:51Z" → "20:45:51Z".
  - Dòng 191/193/241/408/469/472/490/524/526: "17:00Z"/"11:00Z" → "23:00Z".
  - DEADLINE_S: `2026-12-10 17:00:00 UTC` → `2026-12-10 23:00:00 UTC`; PHASE_SPLIT_END_S: `2026-12-10 14:45:51 UTC` → `2026-12-10 20:45:51 UTC`.
  - `monitor-272.sh` dòng 2/17/18: "17:25Z"/"17:00Z"/"11:00Z" → "23:25Z"/"23:00Z"; END_S: `2026-12-10 17:25:00 UTC` → `2026-12-10 23:25:00 UTC`.
  - Kiểm sau sửa (grep toàn kit): 0 chuỗi stale còn sót ("17:00", "11:00", "02:45", "7de56451" chỉ còn trong comment lịch sử dòng 25; "14:45:51" = 0). `bash -n` PASS cho cả 9 script (.sh) trong kit.
  - **tree-md5.txt: fde1482c → 30fe95fd** (quyết định của T4-272 theo lựa chọn trong brief (q)-271: cập nhật tree-md5.txt theo md5 hiện tại khi P1 sửa file, thay vì chờ P1 revert — vì rect-fix (a) của P1-271 là src mới đã được parent chấp nhận ở §14.2-271 (rect-fix (a') ĐÃ CHỨNG MINH); chờ revert sẽ chắc chắn thêm một đợt 0-valid. Nếu P1-272 sửa tiếp preview.tsx, poller ghi md5 mới và gate A chặn lại cho tới khi cập nhật tiếp — T4 ghi rõ trong §2.5/§2.6).
  - T5FLAG fallback: round270-t56 → round271-t56 (poll-wait dòng 82/83); build-median-chain-272.py: khoảng round (267..271) → (267..272), range(139,272) → range(139,273).
  - **Bằng chứng sửa đúng trước khi chạy:** check-files-272.sh setup PASS toàn bộ 20:43:42Z (preview.tsx md5=30fe95fd == tree-md5.txt mới); trap-fix-test-272.sh A/B/C PASS 20:43:47–48Z trên boot #255 (log `~/.cache/vcut-t4-checkpoints/trap-fix-test-272.log`); poll #1/#2 ghi tree=YES:md5=30fe95fd (không còn MD5-KHAC từ poll đầu — khác hẳn đợt 271); gate A mở 3 lần sau GO (#75/#76/#77).
- **F-264-T4-1 (mất log poll): ĐÃ ĐÓNG ở (l)-270.** Bằng chứng bổ sung đợt 272: checkpoint 272 sống qua reboot #75 (xem §2.4).
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-272 kiểm lại A/B/C trên #255 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (20:43:47–48Z, boot a8df2a27).
- **F-269-T4-2 + F-269-T4-3: ĐÃ SỬA (270)** — 0 đường dẫn stale trong kit 272 (grep kiểm lúc setup: chỉ còn comment lịch sử nhắc "dot 269").
- **F-270-T4-1 (28 file kit T4 trong S1-270) + F-270-T4-2 (1 file G1-270 + 3 log daemon):** parent phán ở §14.2-270 — xem aggregate. Đợt 272: T4 KHÔNG copy/sửa kit trong cửa (copy kit 20:42:06Z, trước marker lên 20:52:22Z; trap test + check-files chạy 20:43:42–48Z, cũng trước marker). Ngoại lệ duy nhất: 2 file monitor mtime trong D1a do resume sau reboot #75 — tự báo ở F-272-T4-1 trên.

## §13. Gate-check trước mỗi lần ghi — NHẬT KÝ ĐẦY ĐỦ

- **Quy tắc:** mọi lần ghi của T4-272 đều qua `gate272.sh` + `&&` (điều kiện hóa bằng `&&`/exit tường minh, KHÔNG BAO GIỜ nối bằng `;` — bài học mở rộng F-269-P2-1 từ F-270-T8-1). Script gate kiểm 6 marker: `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round272-t4/W1-ACTIVE`, `hidden_files/round272-t4/DECODE-MEASURING`.
- **Các lần gate-check (ghi rõ từng lần):**
  1. 20:42:06Z — gate CLEAR 6/6 (gate271.sh, trước khi copy kit) → copy kit round271-t4 → round272-t4.
  2. 20:43:42Z — gate CLEAR 6/6 (gate272.sh) → check-files-272.sh setup (PASS).
  3. 20:43:47Z — gate CLEAR → trap-fix-test-272.sh A/B/C (PASS cả 3).
  4. 20:43:53Z — gate CLEAR → copy poll-wait/monitor sang bản persistent `~/.cache/vcut-t4-checkpoints/` (diff với kit = trống).
  5. 20:44:00Z — poller i1 (pid 40547) + monitor (pid 40621) khởi động từ bản persistent (poll #1).
  6. 20:45:29Z — gate CLEAR 6/6 → ghi nháp LIMITS (LIMITS-DRAFT-272.md trong kit).
  7. 21:07:29Z — resume poller i2 + monitor (khởi động lại từ bản persistent — KHÔNG gate-check bằng gate272.sh trước khi resume vì marker DECODE đang bật; resume là thao tác khôi phục bắt buộc, không phải ghi file mới vào repo-1 — nhưng nó làm 2 file monitor trong kit đổi mtime trong D1a, tự báo ở F-272-T4-1).
  8. 22:02:55Z — gate CLEAR 6/6 → sửa WINS trong scan-windows-272-run.py (cửa P3-272) + chạy quét độc lập DECODE (chỉ đọc cây quét; script + output ghi trong kit T4 sau GO).
  9. 22:05:51Z — gate CLEAR 6/6 → ghi lại toàn bộ nháp LIMITS này (LIMITS-DRAFT-272.md trong kit).
  10. ~22:10Z — 2 lần sửa §2.3/§11 (POSTBOOT #253/#254/#255 FINAL theo cờ T56-272) **KHÔNG chạy gate272.sh ngay trước khi sửa** — thiếu sót thủ tục, T4 ghi nhận: lần gate gần nhất 22:05:51Z CLEAR; DECODE tắt từ 21:40:09Z và W1 tắt từ 21:53:27Z; không marker nào bật trong khoảng 22:05–22:10Z (kiểm lại 22:39:46Z vẫn CLEAR). Không ghi sai do thiếu gate lần này; lần sau chạy gate trước mọi lần sửa kể cả sửa nhỏ.
  11. 22:42:02Z — gate CLEAR 6/6 → copy LIMITS cuối sang `repo-1/docs/` + tạo paths-loop + `.done` (3 cờ xong).
  12. 22:42:16Z — gate CLEAR 6/6 → sửa §14 trong file LIMITS cuối (đính chính mô tả paths-loop cho khớp file thật: chỉ 2 entry, theo mẫu thực tế T4-271) + ghi entry này. Sau lần sửa này, KHÔNG sửa LIMITS nữa.
- **Không có lần ghi nào của T4 rơi trong cửa DECODE, TRỪ 2 file monitor ở lần 7** (resume sau reboot #75 — tự báo F-272-T4-1; khác 271: T4 trong mọi cửa = 0 file). Mọi lần ghi nháp LIMITS đều sau GO (21:40:09Z).

## §14. Bàn giao cho T4-273 + file paths-loop

- **Neo cho T4-273 (parent phán ở §14.2-272):** yên #136 = 0 valid, 3/3 attempt INVALID vì tickCost (75,0/69,0/70,0 ms); P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN; W1-272 3 cửa 0 vi phạm, chuỗi 0-vi-phạm 0 → 1 (đề xuất); **tree-md5.txt HIỆN STALE: preview.tsx đổi SAU khi poller T4 thoát — P1-272 object-fit fix (mtime 22:18:07Z, md5 hiện tại `fc77a247`, 548.543 B; lúc T4 chạy là 30fe95fd, mtime 16:02:46Z)** — T4-273 cập nhật tree-md5.txt lên fc77a247 ở setup (fix là src mới có chủ đích, như rect-fix (a) đợt 271 → 272) HOẶC chờ P1 revert — ghi rõ lựa chọn + số liệu; boot hiện tại **#256** (btime 1796936743 = 21:05:43Z, boot_id bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad) — POSTBOOT #256 chưa phán (T56-273); reboot #74/#75 THẬT/KHÔNG do parent phán; **F-272-T4-1 cần T10/parent phán** (2 file monitor mtime trong D1a do resume sau reboot #75; P3 xếp caveat 0 F, T4 tự báo ứng viên F); **tickCost median 69–75 ms vượt bar 60 ms ở CẢ 3 attempt** — T4-273 theo dõi xem đây là tính chất ổn định của webkit 27,2 + preview.tsx 30fe95fd hay nhiễu một đợt (parent/T10 quyết có điều chỉnh bar không — T4 KHÔNG tự đổi bar).
- **File paths-loop:** `~/workspace/repo-1-push/paths-loop/phase9-round272-t4.txt` (NUL-delimited, 73 B, 2 entry: LIMITS này + `.done` — theo đúng mẫu THỰC TẾ của T4-271, file paths-loop của T4-271 cũng chỉ có 2 entry này; kit round272-t4 + checkpoint 272 + log poller/monitor + log gate0 + scan output nằm ngoài cây push nên không đưa vào batch — đính chính mô tả ở bản nháp §14 cũ vốn liệt kê cả kit).
- **`.done`:** `~/workspace/repo-1/docs/PHASE9_ROUND272_T4_LIMITS.md.done` — 0 byte, tên CHÍNH XÁC (kiểm tên 2 lần — bài học P3-270 sai tên). Tạo SAU lần sửa LIMITS cuối.

## §15. Vận hành / bài học

- **Reboot TRONG cửa DECODE (lần đầu):** reboot #75 giết poller + monitor + session T4 giữa cửa DECODE (20:53:04Z–21:40:09Z); resume i2 làm tay trong ~2 phút (21:07:29Z) từ bản persistent, checkpoint nguyên vẹn 0 mất, poller chạy tiếp 47 poll + 3 attempt tới verdict. **Bài học đứng: poller phải resume từ bản persistent + POLL_RESUME — không chạy lại từ đầu (tránh trùng poll); và checkpoint phải nằm ngoài /tmp (đã chứng minh qua 5 reboot liên tiếp #70–#73, #75).** Tác dụng phụ duy nhất: monitor restart làm 2 file log của chính T4 đổi mtime trong D1a (F-272-T4-1 — tự báo, để parent phán).
- **Cửa DECODE là một cửa liên tục qua reboot:** marker sống qua reboot (file trong hidden_files, không phải /tmp); poller ghi 2 dòng MO là artefact của resume, không phải 2 cửa thật. Khi đối chiếu cửa DECODE, dùng mốc P3 (S1/G1/D1a) + bracket poll, không đếm dòng MO của poller.
- **Gate A mở được lần đầu sau 3 đợt 0-attempt:** cập nhật tree-md5.txt theo md5 hiện tại (30fe95fd) đã gỡ chặn cứng — 3 cửa mở liên tiếp sau GO. Nhưng 3 attempt đều invalid vì tickCost median 69–75 ms > bar 60 ms: gate mở không đồng nghĩa có lượt hợp lệ — bar tickCost giờ là chặn quyết định, không phải tree/load/RAM.
- **Đồng hồ lệch giữa các boot (GẶP LẠI ở #75):** poll #30 ghi 21:05:53Z theo đồng hồ #255 trong khi boot #256 btime 21:05:43Z — lệch ~10 s (nhỏ hơn 30–40 s của 269/270/271). Đừng suy diễn thứ tự sự kiện chỉ từ timestamp tuyệt đối khi đổi boot.
- **Nộp sau FREEZE:** như 270/271, T4-272 nộp sau FREEZE 22:35:51Z nhưng trước hạn cứng 23:35:51Z — poller đã thoát có verdict 21:53:27Z (không cần chờ tới deadline poller 23:00Z), nhưng T4 chờ các lane còn lại nộp để đối chiếu §10/§9 trước khi nộp cuối. Đây là hành vi đúng theo brief, không phải trễ hạn.
