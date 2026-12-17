# T4-271 — Yên #135 + W1 — LIMITS

Đợt 271 mở 14:35:51Z 10/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z (00:35:51 +07 11/12); FREEZE ~16:35:51Z. Poller deadline 17:00:00Z (theo mẫu 270: hạn cứng − ~35 phút). **Nộp: 17:0xZ 10/12/2026 (sau deadline poller 17:00Z, trước hạn cứng — như đợt 270, T4 nộp 11:06Z sau FREEZE; không thể nộp trước FREEZE mà vẫn đủ số poll tới deadline).**
Boot lúc mở #253 (btime 1796913106 = 14:31:46Z, boot_id ce8080be-2d4a-4c26-98f1-917a37bf4c2a — T4 kiểm trực tiếp /proc/stat + boot_id lúc 14:40:53Z; KHỚP brief). Reboot #72 (#252→#253, 14:31:46Z, ~4 phút TRƯỚC khi đợt mở). **Trong đợt có 1 reboot: #73 (#253→#254, ~16:34:2x–16:34:5xZ, SAU FREEZE — xem §2.7).**
Kernel: 7.0.0-56-generic (kiểm trực tiếp `uname -r` lúc 14:40:53Z; #253 và #254).

## §0. Verdict (parent phán FINAL ở §14.2-271)

- **Yên #135: 0 LƯỢT HỢP LỆ — 0/3 attempt đã dùng (gate A KHÔNG BAO GIỜ mở trong cả đợt).** Poller chạy 176 poll trên 2 boot (#253: #1–#144; #254: #145–#176), gate A chưa từng đủ điều kiện. Chặn quyết định: **tree MD5-KHAC từ poll #10 (xem §2.5)** — gate A yêu cầu TREEOK=1; preview.tsx đổi 4 lần (defbdef2 → e7075341 → c536bac8 → 30fe95fd), KHÔNG lần nào về lại fde1482c. **Bằng chứng chặn là tree, không phải tải/RAM: đúng 3 poll (#149, #150, #168) mọi điều kiện khác đều xanh, chỉ tree chặn** (xem §2.5). Các chặn khác luân phiên: load5 > 2 ở phần lớn thời gian trên #253 (chỉ < 2 ở 12 poll: #30, #31, #37, #38, #48, #58, #106, #109–#113); RAM < 1.024 MB ở 72/176 poll; gate0=khong-dat trong suốt cửa D1 (pb_age lên tới 55) + sau reboot #73 (apt replay trên #254, poll #145–#148); vite lock bị T56/T8 giữ ở poll #75–#99 + #108–#117; blockers > 0 ở 58 poll. **Verdict: 0 valid → P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 4 → 5.** Neo parent (l)-270: P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 3 → 4 (sau #134); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. **B5 KHÔNG nới hồi tố** (parent (l)-269).
- **F-264-T4-1 (mất log poll): ĐÃ ĐÓNG ở (l)-270 (parent). Kiểm checkpoint SỐNG QUA reboot #72 (xem §2.4).**
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-271 KIỂM LẠI A/B/C TRÊN #253 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (trap-fix-test-271.sh, 14:44:22–23Z, boot ce8080be; log `~/.cache/vcut-t4-checkpoints/trap-fix-test-271.log`).
- **preview.tsx ĐỔI 2 LẦN trong cửa DECODE (xem §2.6):** fde1482c (poll #9, 14:51:00Z) → defbdef2 (poll #10, 14:51:45Z) → e7075341 (poll #11, 14:52:31Z; mtime file 14:51:55Z). Cả hai lần đổi đều trong lúc marker DECODE bật (MO giữa poll #9 và #10). Khác 270 (repo-1 = 0 file mọi cửa).

## §1. Boot — thời gian đo + boot_id

- **#253:** btime **1796913106** = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a` (khớp brief; kiểm trực tiếp `/proc/stat` + `boot_id` lúc 14:40:53Z).
- **#252:** btime 1796898592 = 10:29:52Z (parent (b)-270), boot_id `0a46ad2b-dcb0-413c-8074-895c13b77000` (T4-270). Sống 10:29:52Z → 14:31:46Z (14.516 s). Chết theo reboot #72, ~4 phút trước khi đợt mở.
- **Kernel 7.0.0-56-generic** trên #253 (kiểm trực tiếp lúc 14:40:53Z). **/tmp BỊ WIPE theo #72** (ls /tmp lúc 14:40Z chỉ còn 4 mục: jarvis-tool-output-*.json, rr270-count-fresh.err/.out, t10-271-poll.sh — T9-271 đếm chính thức).
- **dpkg.log:** 1.569 dòng từ poll #1 (14:44:55Z), apt=0 — replay xong trước khi poller chạy (cùng số dòng với #251/#252). POSTBOOT #253: CHƯA có cờ T5 lúc poll #1 (t5flag=chua-co; round271-t56 chưa tồn tại lúc 14:44:42Z); gate0 = T4-check-only từ poll #3.
- **#254:** btime **1796920434** = 16:33:54Z (theo đồng hồ #254), boot_id `563108a1-e929-4e3e-a4d8-e218566caf9d` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 16:36:24Z). Kernel 7.0.0-56-generic (kiểm trực tiếp). **Reboot #73 (#253→#254) giết poller i1 + monitor + session T4** (xem §2.7). **/tmp BỊ WIPE theo #73** (ls /tmp = 0 mục lúc 16:36:24Z).
- **Reboot #72 THẬT/KHÔNG + #73 THẬT/KHÔNG:** parent quyết ở §14.2-271 (T4 chỉ báo cáo sự kiện + btime/boot_id kiểm trực tiếp).

## §2. Poller — ĐÃ XONG (176 poll, 2 boot; poller thoát 17:00:37Z theo deadline)

### §2.1. Lịch sử instance

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 16125 | 14:44:55Z | #1–#144 (boot #253) | CHẾT theo reboot #73 (~16:34:2x–16:34:5xZ; poll cuối #144 16:34:23Z theo đồng hồ #253) |
| i2 | 6094 | 16:36:31Z (POLL_RESUME=144) | #145– (boot #254, đang chạy) | (chưa) |

- **Monitor:** 16127 (chết theo #73) → 6097 (khởi động lại 16:36:36Z cùng i2).
- **Poll bị mất do #73:** poller chết sau #144 (16:34:23Z, đồng hồ #253) và resume ở #145 (16:36:31Z, đồng hồ #254) — khoảng trống ~2 phút ≈ 2–3 poll không đo được (không phải mất dữ liệu: checkpoint giữ trọn #1–#144, 0 mất — xem §2.4/§2.7). Đồng hồ lệch giữa 2 boot ~30–40 s (tiền lệ 269/270): poll #144 ghi 16:34:23Z theo đồng hồ #253 trong khi boot #254 btime 16:33:54Z — đừng suy diễn thứ tự sự kiện chỉ từ timestamp tuyệt đối khi đổi boot.
- **Vị trí chạy:** poller + monitor chạy từ bản copy persistent `~/.cache/vcut-t4-checkpoints/` (poll-wait-t4-271.sh + monitor-271.sh — diff với kit = trống, kiểm 14:44:42Z); CKPTLOG persistent `~/.cache/vcut-t4-checkpoints/round271-t4-log-checkpoint.log` (ngay từ poll #1).
- **Phase-gate checkpoint:** poll-t4.log / chain-t4.log / phase-gate-271.log trong kit — flush sau GO (DECODE) theo thiết kế marker-based.

### §2.2. Gate A (tới poll #176, 16:59:52Z — poller đã thoát)

**Trên #253 (poll #1–#17):** kẹt load5 cao liên tục (3,05–4,87); RAM dao động mạnh 714–2.756 MB; gate0=T4-check-only từ poll #3 nhưng pb_age lớn dần khi DECODE bật (khong-dat từ pb_age ≥ 4).
- Poll #1 (14:44:55Z): load1 3,85 / load5 3,77; RAM 1.354 MB; tree YES fde1482c; blockers 0; check-only BỎ QUA (khe tách-pha P2, trước 14:45:51Z); gate0=khong-dat; decode-flag=0.
- Poll #2 (14:45:41Z): load1 3,21 / load5 3,61; RAM 1.297 MB; tree YES; check-only BỎ QUA (khe tách-pha); gate0=khong-dat.
- Poll #3 (14:46:26Z): load1 2,25 / load5 3,28; RAM 1.187 MB; **postboot_exit=0 (pb_age=0), gate0=T4-check-only** — check-only ĐẦU TIÊN trên #253 PASS: "DU DIEU KIEN chay WebKit" (log postboot-t4-271-gate0wait-i1-3.log, 816 B).
- Poll #7 (14:49:30Z): load1 5,70 / load5 4,49; RAM 1.663 MB; gate0=T4-check-only (pb_age=2).
- Poll #9 (14:51:00Z): load1 3,08 / load5 3,93; RAM 1.455 MB; gate0=T4-check-only (pb_age=0); tree YES fde1482c (lần cuối thấy md5 gốc).
- Poll #10 (14:51:45Z): load1 4,84 / load5 4,23; RAM 716 MB; **tree=MD5-KHAC:defbdef2**; decode-flag=1 (marker DECODE lên giữa poll #9 và #10); check-only BỎ QUA (DECODE bật).
- Poll #11 (14:52:31Z): load1 2,73 / load5 3,76; RAM 714 MB; **tree=MD5-KHAC:e7075341**; decode-flag=1.
- Poll #12 (14:53:17Z): load1 1,51 / load5 3,26; RAM 818 MB; blockers=0(comm-based,legacy=1); tree e7075341.
- Poll #13 (14:54:04Z): load1 2,33 / load5 3,24; RAM 1.948 MB; gate0=khong-dat (pb_age=4); tree e7075341; decode-flag=1.
- Poll #14 (14:54:49Z): load1 2,80 / load5 3,26; RAM 2.756 MB; tree e7075341; decode-flag=0 (marker tắt giữa #13 và #14).
- Poll #15 (14:55:34Z): load1 2,24 / load5 3,05; RAM 2.494 MB; tree e7075341; decode-flag=0.
- Poll #16 (14:56:19Z): load1 6,28 / load5 3,92; RAM 1.340 MB; decode-flag=1 (marker lên lại giữa #15 và #16 — cửa D1); gate0=khong-dat (pb_age=7).
- Poll #17 (14:57:05Z): load1 8,59 / load5 4,87; RAM 1.093 MB; decode-flag=1; gate0=khong-dat (pb_age=8).
- Poll #18–#23 (14:57:51Z–15:01:39Z): load1 1,54–10,05, load5 4,42–6,05; RAM 1.706–2.845 MB; gate0=khong-dat (pb_age 9–14); decode-flag=1 (cửa D1). Poll #18: blockers=1 comm-based NHƯNG KHÔNG lưu snapshot (DECODE đang bật — no F-227-T4-2) nên danh tính blocker #18 không rõ; load1 10,05 / load5 5,73 ở poll này.
- Poll #24–#31 (15:02:24Z–15:07:40Z): **gần mở nhất về tải** — load1 0,16–1,28, load5 3,85 → 2,19 → 2,17 → **1,63 (#31)**; RAM 1.239–2.370 MB; nhưng gate0=khong-dat (pb_age 15–22), decode-flag=1, tree=e7075341 — **3 chặn cùng lúc**, không có poll nào đủ điều kiện.
- Poll #32–#42 (15:08:25Z–15:15:59Z): load vọt lại (load1 0,99–6,50, load5 1,84–3,86); RAM 429–1.932 MB; gate0=khong-dat (pb_age 23–33); decode-flag=1. RAM min đợt là **395 MB ở poll #5 (14:47:58Z)**, không phải #39.
- Poll #43–#54 (15:16:44Z–15:25:04Z): load1 0,33–5,43, load5 1,81–3,51; RAM 731–2.023 MB; gate0=khong-dat (pb_age 34–45); decode-flag=1.
- Poll #55–#63 (15:25:49Z–15:31:52Z): load1 0,68–5,99, load5 1,90–3,82; RAM 614–2.104 MB; gate0=khong-dat (pb_age 46–54); decode-flag=1 (D1 vẫn chạy). load5 < 2 thêm ở poll #58 (1,81).
- **Cửa D1 ĐÓNG 15:32:38Z** (MO 14:56:19Z → DONG 15:32:38Z, dài ~2.179 s theo poll — tương đương D1a-270 ~37 phút).
- Poll #64 (15:32:38Z): decode-flag=0 lần đầu sau D1; load1 1,31 / load5 2,79; RAM 1.624 MB; gate0 vẫn khong-dat (pb_age=54 — check-only chưa kịp chạy lại).
- **Poll #65 (15:33:23Z): check-only chạy lại ngay sau GO — postboot_exit=0 (pb_age=0), gate0=T4-check-only** (log postboot-t4-271-gate0wait-i1-65.log); load1 1,31 / load5 2,79; RAM 1.624 MB; tree=e7075341; decode-flag=0.
- Poll #66–#67 (15:34:08Z–15:34:54Z): gate0=T4-check-only (pb_age=1–2); blockers=2 từ #67 (P1 vite port 5560 + vite preview port 5193 — xem dưới).
- Poll #68 (15:35:40Z): load1 1,88 / load5 2,67; RAM 862 MB (< 1.024); blockers=2 (comm-based,legacy=2); gate0=T4-check-only (pb_age=3); tree=e7075341; decode-flag=0.
- **Blockers comm-based ở poll #67–#70:** snapshot đã lưu (blockers-ps-67/68/69/70.txt + blockers-list-67/68/69/70.txt). Poll #67–#68: 2 tiến trình — (1) `node .../vite -c /tmp/round271-p1/vite.p1.config.mjs --port 5560` (pid 43299); (2) `/usr/bin/node .../vite.js preview --port 5193` (pid 44027). Poll #69: blockers=1 nhưng file list ghi 3 dòng (vite pid 43299 + vite pid 45409 cùng config port 5560 + preview pid 45737 port 5193) — số đếm poller (1) khác số dòng list (3), T4 ghi nhận không giải thích (có thể 2 vite là 2 instance nối tiếp nhau trên cùng port). Poll #70: blockers=2, cùng 3 dòng list. Cả hai đều là công việc của P1 sau GO — không phải vite.lock của T4 (lock=khong suốt đợt).
- **Poll #69 (15:36:26Z): t5flag=PASS LẦN ĐẦU — gate0=T5.** T56 đã viết cờ `POSTBOOT_PASS-ce8080be` (1.379 B, mtime 15:35Z) — xem §2.3. Poll #70 (15:37:13Z): gate0=T5; load1 5,41 / load5 3,11; RAM 1.259 MB; blockers=2.
- Poll #71–#74 (15:37:58Z–15:40:23Z): load1 8,99–13,99, load5 5,37–7,51 (tải cao nhất đợt sau #18); RAM 1.180–2.036 MB; blockers 1–2; lock=khong; gate0=T5.
- Poll #75–#82 (15:41:09Z–15:46:41Z): **lock=co:thread=t56-round271** (pid 49515, port 5560) — T56 giữ vite lock; blockers 2–6; load1 1,32–8,73, load5 3,90–7,01; RAM 964–1.580 MB (#79: 964 MB).
- Poll #83–#99 (15:47:27Z–15:59:44Z): **lock=co:thread=t8-round271** (pid 51558, port 5390/5490 luân phiên) — T8 harness giữ vite lock; blockers 2–6; load1 0,78–7,61, load5 2,89–5,86; RAM 549–1.428 MB. Poll #94 (15:55:55Z): lock=khong (khe ngắn — T8 nhả lock 1 poll rồi giữ lại); RAM 869 MB, blockers=2.
- Poll #100–#107 (16:00:30Z–16:05:48Z): lock=khong; blockers 0–1; load1 0,86–2,93, load5 1,97–2,97; RAM 450–1.619 MB; **poll #103 (16:02:45Z): tree=c536bac8 (lần đổi thứ 3)**; **poll #104 (16:03:31Z): tree=30fe95fd (lần đổi thứ 4, mtime file 16:02:46Z)**; poll #106 (16:05:02Z): load5 1,97 < 2 nhưng RAM 715 MB + blockers=1 + tree=30fe95fd — vẫn 3 chặn.
- Poll #108 (16:06:34Z): **lock=co:thread=t8-round271 trở lại với pid MỚI 77399, port 5560, ticket 1-179691875423** (T8 giữ lock lại sau khe #100–#107); load1 2,56 / load5 2,30; RAM 1.182 MB; blockers=7; gate0=T5; tree=30fe95fd.
- Poll #109–#117 (16:07:19Z–16:13:27Z): lock=co:thread=t8-round271 (pid 77399) tiếp tục; load1 0,31–2,93, load5 1,29–2,97; RAM 318–1.619 MB; blockers 1–7; load5 < 2 ở cả 5 poll #109–#113 nhưng RAM < 1.024 MB ở #109–#112 + blockers > 0 + tree=30fe95fd — vẫn 3 chặn.
- Poll #118–#144 (16:14:12Z–16:34:23Z): lock=khong trở lại; load1 0,86–15,67, load5 1,29–7,77; RAM 318–2.974 MB (max đợt mới 2.974 MB ở #118, 16:14:39Z); blockers 0–7 (comm-based > 0 ở #122–#124, #128, #129, #133, #134); RAM < 1.024 MB ở #129, #133, #134, #140, #141; **RAM min toàn đợt mới: 318 MB ở poll #141 (16:32:06Z)**; check-only mỗi 4 poll (pb_age=0 ở #121, #125, #129, #133, #137, #141); gate0=T5 suốt; tree=30fe95fd suốt; decode-flag=0 suốt.
- **Thống kê poll #109–#144:** 36 poll liên tục; load1 0,31–15,67; load5 1,29–7,77; load5 < 2 ở #109–#113 (5 poll); RAM 318–2.974 MB; RAM < 1.024 MB ở 9 poll (#109–#112, #129, #133, #134, #140, #141); blockers comm-based > 0 ở 16 poll; lock T8 ở #109–#117.
- Poll #145–#148 (16:36:31Z–16:38:46Z, boot #254 mới): load1 2,23–2,26 (> 2), load5 1,18–1,35 (< 2); RAM 1.342–1.609 MB; blockers=0; lock=khong; gate0=khong-dat (postboot_exit=1 ở #145 — apt replay; check-only chạy lại ở #149); tree=30fe95fd; decode-flag=0.
- **Poll #149 (16:39:32Z): check-only chạy lại trên #254 — postboot_exit=0 (pb_age=0), gate0=T4-check-only** (log postboot-t4-271-gate0wait-i2-149.log); load1 0,57 / load5 0,97; RAM 1.241 MB; blockers=0; lock=khong; tree=30fe95fd — **mọi điều kiện xanh TRỪ TREE (poll tree-only #1/3, xem §2.5).**
- **Poll #150 (16:40:17Z): tree-only #2/3** — load1 0,51 / load5 0,90; RAM 1.191 MB; blockers=0; lock=khong; gate0=T4-check-only (pb_age=1); tree=30fe95fd.
- Poll #151–#167 (16:41:03Z–16:53:05Z): load1 0,01–0,78, load5 0,21–0,78 (máy gần như đứng yên); RAM 445–994 MB — **RAM < 1.024 MB ở CẢ 17 poll**; blockers=0 suốt; lock=khong; gate0=T4-check-only (pb_age 0–3, check-only mỗi 4 poll #153, #157, #161, #165); tree=30fe95fd.
- **Poll #168 (16:53:50Z): tree-only #3/3** — load1 0,50 / load5 0,39; **RAM 1.064 MB (vừa đủ ≥ 1.024)**; blockers=0; lock=khong; gate0=T4-check-only (pb_age=3); tree=30fe95fd — **chỉ tree chặn, biên RAM chỉ +40 MB**.
- Poll #169–#176 (16:54:35Z–16:59:52Z): load1 0,12–0,38, load5 0,24–0,37; RAM 496–917 MB (< 1.024 suốt); blockers=0; lock=khong; gate0=T4-check-only (pb_age 0–3); tree=30fe95fd. **Poll cuối #176 (16:59:52Z): load1 0,19 / load5 0,24; RAM 496 MB; gate0=T4-check-only (pb_age=3).**
- **Thống kê poll #145–#176 (boot #254):** 32 poll liên tục; load1 0,01–2,26; load5 0,21–1,35 (load5 < 2 ở CẢ 32 poll); load1 < 2 ở 30/32 poll (trừ #145/#146); RAM 445–1.609 MB; RAM ≥ 1.024 MB chỉ ở 7 poll (#145, #146, #147, #148, #149, #150, #168); blockers=0 ở CẢ 32 poll; lock=khong ở CẢ 32 poll; gate0=T4-check-only từ #149 (t5flag=chua-co suốt #254 — T56 chưa viết cờ cho #254 lúc poller thoát); check-only chạy mỗi 4 poll (#145, #149, #153, #157, #161, #165, #169, #173).
- **Thống kê TOÀN ĐỢT (poll #1–#176, 2 boot):** 176 poll liên tục, không trùng/khuyết (trừ khoảng trống reboot #73 ~2 phút ≈ 2–3 poll không đo được giữa #144 và #145); load1 min 0,01 / max 15,67; load5 min 0,21 / max 7,77; load5 < 2 ở 44 poll; RAM min 318 (#141) / max 2.974 MB (#118); RAM < 1.024 MB ở 72 poll; blockers comm-based > 0 ở 58 poll (max 8, legacy max 14); lock=khong ở đa số poll, T56 giữ lock #75–#82, T8 giữ lock #83–#99 + #108–#117; gate0=T5 ở #69–#144 (76 poll), T4-check-only ở #3–#12, #65–#68, #149–#176 (44 poll), khong-dat còn lại; decode-flag=1 ở 52 poll (2 cửa DECODE: S1+D1a); pb_age max 55 (poll #64); check-only chạy 31 lần (pb_age=0 ở #3, #5, #9, #65, #69, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125, #129, #133, #137, #141, #145, #149, #153, #157, #161, #165, #169, #173).
- **Thống kê poll #71–#108:** 38 poll liên tục; load1 0,78–13,99; load5 1,97–7,51; load5 < 2 chỉ ở #106; RAM 450–2.036 MB; RAM < 1.024 MB ở 16 poll (#79, #86–#88, #93–#100, #103, #104, #106, #107); blockers comm-based > 0 ở 37/38 poll (trừ #105); blockers max 7, legacy max 14; gate0=T5 suốt (từ #69); check-only chạy mỗi 4 poll (pb_age=0 ở #73, #77, #81, #85, #89, #93, #97, #101, #105) — cả trong lúc T8/T56 giữ vite lock.
- **Thống kê poll #1–#70 (tính 15:37Z):** 70 poll liên tục; load5 min 1,63 / max 6,05; load5 < 2 ở poll #30, #31, #37, #38, #48, #58; RAM min 395 (#5) / max 2.845 MB; RAM < 1.024 MB ở 22 poll (#5, #6, #10, #11, #12, #32–#35, #39–#42, #49–#52, #60–#62, #66, #68); blockers legacy=1 ở #5, #12, #16, #17 (comm-based=0); blockers comm-based > 0 ở #18 (không snapshot), #67–#70; gate0=T4-check-only ở #3–#12 (pb_age 0–3) rồi khong-dat #13–#64, T4-check-only #65–#68, T5 từ #69; decode-flag=1 ở 44/55 poll đầu, D1 dài 14:56:19Z–15:32:38Z; pb_age max 55 (poll #64).

### §2.3. Gate 0 — postboot / T5 / dpkg (tới poll #176 — poller đã thoát)

- **#253:** t5flag=chua-co từ poll #1 tới #68; **t5flag=PASS từ poll #69 (15:36:26Z)** — T56 viết cờ `round271-t56/POSTBOOT_PASS-ce8080be` (1.379 B, mtime 15:35Z; T4 đọc trực tiếp 15:37Z). Nội dung cờ: "POSTBOOT #253 PASS; boot 2026-12-10 14:31:46Z (btime 1796913106, boot_id ce8080be-2d4a-4c26-98f1-917a37bf4c2a; #252 chết 14:31:46Z theo #72, sống 14.514 s); poll0 PASS: t5-postboot-poll0-ce8080be.log 816 B md5 5eb27311 14:50:38Z exit 0 (boot+18m52s; replay ĐÃ XONG trước poll0: dpkg 1.569 dòng, GST 269, cache 180, lists 37); poll2: t56-postboot-poll2-ce8080be.log (byte-identical poll0, cùng md5) mtime 15:34:08Z exit 0 (chạy sau poll0 43m30s — cả hai sau khi replay xong 14:42:28Z; poll2 chạy sau GO vì cửa DECODE mở lúc thử đầu 14:51:18Z); selfcheck: smoke/selfcheck-postboot-271t56-bootce8080be.txt 929 B md5 0bb43eb4 15:34:34Z (6/6 lib, GST 1624/269, libgst* 79, dpkg 1.569, cache 180, lists 37, MemAvailable 746 MB, Balloon 4.903.192 kB); watcher: gen 22 (pid 23264, spawn 14:50:37Z trên #253) — REPLAY_DONE 14:50:37Z + check-only t5-postboot-poll0-ce8080be.log (byte-identical poll0, cùng md5) + OBSERVE-ONLY 14:50:38Z; 6 dòng poll bị nuốt trong cửa smoke + 73 dòng trong cửa driver (W1-SKIP-SUMMARY 14:54:40Z + 15:32:57Z); KẾT LUẬN: DU DIEU KIEN chay WebKit; replay: dpkg 14:35:48Z (boot+4m02s) → 1.569 dòng 14:42:28Z (boot+10m42s, 6m40s); gọi cuối libc-bin 2.39-0ubuntu8.13; cache 180; lists 37; gst 269 (THƯ MỤC THẬT từ apt, không symlink); KHÔNG repair, KHÔNG dính trễ; written by T56-271 2026-12-10T15:35Z (chưa FINAL — #253 còn sống lúc viết)". **POSTBOOT #253 = PASS theo cờ T5 (chưa FINAL — #253 còn sống; T56-271/T5-271 phán FINAL khi #253 chết).** Ghi chú watcher: cờ T56 ghi "gen 22" — parent (g)-270 từng phán số chuẩn là gen 21 của T56 (T01 gọi "gen 22" không có bằng chứng đĩa); nay T56-271 tự ghi gen 22 trong cờ POSTBOOT — T56-271 xác nhận trong LIMITS của mình.
- **Check-only của T4:** postboot_exit=0 từ poll #3 (14:46:26Z — check-only ĐẦU TIÊN, PASS "DU DIEU KIEN chay WebKit"; log postboot-t4-271-gate0wait-i1-3.log, 816 B). Check-only chạy ở poll i ≡ 1 (mod 4): #5, #9 (pb_age về 0 ở #9) — poll #3 chạy nhờ luật PB=chua-chay (chưa từng chạy), poll #7 KHÔNG chạy (pb_age=2 ở #7); rồi BỎ QUA khi DECODE bật (#10–#13, #16–#63) theo thiết kế (no F-227-T4-2); chạy lại ngay sau GO ở #65 (15:33:23Z, pb_age=0, log postboot-t4-271-gate0wait-i1-65.log), rồi mỗi 4 poll #69, #73, #77, #81, #85, #89, #93, #97, #101, #105 (pb_age=0 ở mỗi lần chạy — cả trong lúc T8/T56 giữ vite lock). **Ngưỡng gate0: PB=0 + pb_age ≤ 3 → T4-check-only; pb_age ≥ 4 → khong-dat** (poll #13 pb_age=4 = khong-dat; #11/#12 pb_age=2/3 = T4-check-only; pb_age max 55 ở poll #64).
- **dpkg.log:** 1.569 dòng từ poll #1 (replay xong trước poller; apt=0 suốt). Theo cờ T56: replay #253 chạy 14:35:48Z → 14:42:28Z (6m40s).
- **POSTBOOT #252 = PASS theo check-only T4 (poll #145, 270)** — T56-271/T5-271 phán FINAL khi #252 chết (đã chết theo #72). **T56-271 đã viết `POSTBOOT_FINAL-0a46ad2b-T56-271.txt` + `POSTBOOT_FINAL-39eb89b3-T56-271.txt` (#251) — T4 thấy lúc 16:36:24Z; T5-271 ĐỒNG THUẬN TUYỆT ĐỐI (POSTBOOT #251/#252 PASS FINAL).**
- **Trên #254 (kiểm cuối 17:01:42Z):** t5flag=chua-co suốt 32 poll #145–#176 (chưa có cờ T5 cho #254 lúc poller thoát 17:00Z — T56-271 không viết cờ cho #254 trong đợt; T56-272 phán POSTBOOT #254); check-only PASS lại từ #149 (poll đầu tiên postboot_exit=0 trên #254 — poll #145 exit=1 do apt replay; #146–#148 khong-dat, pb_age 1–3); check-only chạy mỗi 4 poll #149/#153/#157/#161/#165/#169/#173 (pb_age=0), gate0=T4-check-only ở #149–#176 (28 poll). Trên #254: 0 attempt, 0 CUA YEN MO — cùng lý do tree (xem §2.5). **Ghi chú watcher gen:** T5-271 §1 xác nhận "Đánh số gen watcher: dùng số của T56 làm chuẩn (gen 21 pid 70420 trên #251, chết theo #71; gen 22 pid 23264 spawn ~14:47Z, REPLAY-WATCH-271-START 14:50:37Z trên #253)" và T56-271 phán gen 22 là "gen 22 THẬT ĐẦU TIÊN" (T01-270 gọi watcher #251 là "gen 22" là SAI — parent (p)(11)-270) — **tranh cãi gen 22 trong (g)-270 đã được giải quyết: gen 22 thật, spawn trên #253, pid 23264.**

### §2.4. F-264-T4-1 — KIỂM CHECKPOINT SỐNG QUA REBOOT #72

- **Checkpoint 269 còn nguyên sau reboot #72:** `~/.cache/vcut-t4-checkpoints/round269-t4-log-checkpoint.log` — 170.318 B, md5 `e17c562a01d83414e31f2a9a95c94e2c`, **225 dòng "poll #"** — kiểm trực tiếp 14:40:53Z, SAU reboot #72 (14:31:46Z). Số poll trước/sau reboot #72: 111/111 — 0 mất, 0 trùng, size/md5 không đổi so với lúc T4-269 đóng và T4-270 kiểm sau #70/#71.
- **Checkpoint 270 còn nguyên sau reboot #72:** `~/.cache/vcut-t4-checkpoints/round270-t4-log-checkpoint.log` — 76.874 B, md5 `4d4346c1dbc4bf588fc816c8ffbbd68c`, **281 dòng "poll #"** — kiểm trực tiếp 14:40:53Z. Số poll trước/sau reboot #72: 162/162 — 0 mất, 0 trùng, size/md5 không đổi so với lúc T4-270 đóng (11:00:37Z).
- **Vị trí bền:** `df -T ~/.cache` = `/dev/mapper/rv` btrfs (disk, không phải tmpfs) — đã xác minh ở 270.
- **Đây là reboot thật THỨ BA liên tiếp checkpoint sống qua** (#70 với checkpoint 269, #71 với checkpoint 270, #72 với CẢ HAI checkpoint 269 + 270). F-264-T4-1 ĐÃ ĐÓNG ở (l)-270 — T4-271 chỉ ghi nhận bằng chứng bổ sung, không đề xuất lại.
- **Checkpoint 271:** file mới `round271-t4-log-checkpoint.log` trong cùng thư mục persistent, poll #1 ghi 14:44:55Z (ngay từ đầu — không qua /var/tmp). **Checkpoint 271 SỐNG QUA reboot #73:** kiểm trực tiếp sau #73 (16:36:24Z): 71.275 B, md5 `7dc6c7288fd7f0a6cc4216be14b1bc5a`, 260 dòng "poll #", poll #1–#144 đầy đủ, 0 mất/trùng — bằng chứng thứ tư liên tiếp (xem §2.7).

### §2.5. Gate A BỊ CHẶN VĨNH VIỄN BỞI TREE — yên #135 không thể mở chừng nào preview.tsx chưa về lại fde1482c

- **Điều kiện GATE_ALL trong poll-wait-t4-271.sh (dòng ~385):** GATE0OK=1 + PB=0 + APTN=0 + **TREEOK=1** + load1<2 + load5<2 + RAM≥1024 + LOCKOK + blockers=0 + DECODEF=0. TREEOK=1 chỉ khi `tree=YES` (preview.tsx md5 == tree-md5.txt = fde1482c).
- **tree=MD5-KHAC từ poll #10 (14:51:45Z) tới poll cuối #176:** defbdef2 → e7075341 → c536bac8 → 30fe95fd, không về lại fde1482c lần nào. Do đó **TREEOK=0 ở mọi poll từ #10 tới #176** — gate A không thể mở dù các điều kiện khác có xanh hết.
- **Bằng chứng chặn là tree, không phải tải/RAM — 3 poll tree-only (đếm độc lập bằng script /tmp/tree-only-271.py trên checkpoint cuối, 17:01:42Z): #149 (16:39:32Z, load1 0,57/load5 0,97, RAM 1.241 MB, blockers=0, lock=khong, gate0=T4-check-only, decode-flag=0), #150 (16:40:17Z, 0,51/0,90, 1.191 MB), #168 (16:53:50Z, 0,50/0,39, 1.064 MB — biên RAM chỉ +40 MB).** Ở cả 3 poll, mọi điều kiện GATE_ALL đều xanh TRỪ TREEOK — nếu preview.tsx đã là fde1482c, gate A đã mở và yên #135 đã có attempt. Không có poll nào khác trong đợt thỏa mọi điều kiện trừ tree (kiểm toàn bộ 176 poll: mọi poll khác đều có ≥ 1 chặn phụ thêm).
- Đây là chặn CỨNG, khác với chặn mềm (load/RAM/gate0 dao động theo thời gian): chỉ một lần revert preview.tsx về fde1482c mới gỡ được. T4 KHÔNG tự revert file của lane khác (không can thiệp vào công việc lane khác); nếu lane nào revert, poller sẽ thấy tree=YES ở poll kế và gate A có thể mở trở lại.
- **Hệ quả FINAL: yên #135 = 0 lượt hợp lệ, 0/3 attempt — đợt thứ 3 liên tiếp 0-valid sau #133/#134 (chuỗi 0-valid 4 → 5); P3' GIỮ 82; sổ GIỮ.** T4 KHÔNG phán (m) — bài học (d)-270: T4-270 phán "(m) #243 = 0" là SAI (dùng neo stale, tự nhận KHÔNG ĐO (m)); (m) #250 do T2-271 phán (neo (d)-270: triple #250 đã quan sát, FINAL-eligible; nếu chấp nhận, n → 135/161 — T2-271 đã phán #250 = 1 FINAL, xem §11). Parent phán FINAL ở §14.2-271 sau khi poller thoát 17:00Z.

### §2.6. tree-md5 — preview.tsx ĐỔI 2 LẦN trong cửa DECODE

- tree=YES (md5 `fde1482c` — preview.tsx == tree-md5.txt) ở poll #1–#9 (14:44:55Z–14:51:00Z).
- Poll #10 (14:51:45Z): **tree=MD5-KHAC:defbdef2** — lần đổi thứ nhất, giữa poll #9 (14:51:00Z) và poll #10 (14:51:45Z), đúng lúc marker DECODE lên (MO giữa #9 và #10).
- Poll #11 (14:52:31Z): **tree=MD5-KHAC:e7075341** — lần đổi thứ hai, giữa poll #10 và #11; mtime file hiện tại 14:51:55Z, md5 `e70753417b4b8a3aa00958f67267b528`.
- tree=e7075341 ở MỌI poll từ #11 tới #102. **Lần đổi thứ 3:** poll #103 (16:02:45Z) tree=c536bac8 — viết giữa poll #102 và #103. **Lần đổi thứ 4:** poll #104 (16:03:31Z) tree=30fe95fd; mtime file 16:02:46Z, md5 `30fe95fd98e6b68e289245945d1c19c5`. tree=30fe95fd ở mọi poll từ #104 tới poll cuối #176 (sống qua reboot #73 — cùng md5 trên #254).
- Tổng cộng preview.tsx đổi **4 lần** trong đợt (defbdef2 → e7075341 → c536bac8 → 30fe95fd), KHÔNG lần nào về lại fde1482c. Khác 269 (đổi 2 lần trong D1a) và 270 (KHÔNG đổi cả đợt). Phân loại cửa DECODE: lần đổi e7075341 (mtime 14:51:55Z) rơi trong S1 [14:51:12Z, 14:53:28Z]; hai lần đổi sau GO (c536bac8, 30fe95fd, ~16:02Z) nằm NGOÀI mọi cửa DECODE. **Lane viết — ĐÃ XÁC ĐỊNH: P1-271 rect-fix (a).** Bằng chứng: T8-271 §8 — "preview.tsx e7075341 (mtime 14:51:55Z — P1-271 rect-fix (a), thêm PREVIEW_FIXED_BACKING_W = 1280, sửa TRONG cửa smoke S1)" và "30fe95fd (mtime 16:02:46Z — P1 sửa tiếp SAU khi harness xong 15:59:54Z)"; P1-271 LIMITS §... (rect-fix (a) — khóa rect trong app, fixed backing store; LIMITS + apps/web/src/preview.tsx). T8 chỉ ghi nhận 2 lần đổi (14:51:55Z + 16:02:46Z) vì 2 lần trung gian (defbdef2, c536bac8) bị ghi đè trước lần kiểm src của T8 — poller T4 là nguồn duy nhất thấy đủ 4 md5.
- **Đính chính ghi chú P3-271 §13:** P3 ghi preview.tsx "md5 hiện tại e7075341, 547.440 B, mtime 14:51:55 (không đổi sau đó)" — SAI sau 16:02:45Z: file đổi tiếp 2 lần (c536bac8 → 30fe95fd, mtime cuối 16:02:46Z). P3 kiểm trước 16:02Z nên ghi chú này stale; không ảnh hưởng số DECODE (chỉ 1 lần đổi rơi trong cửa S1).
- `~/workspace/repo-1/.git` KHÔNG TỒN TẠI (kiểm 14:58Z) — repo-1 ở đây là cây làm việc không có .git; kiểm tree chỉ bằng md5 preview.tsx (như mọi đợt).

### §2.7. Reboot #73 — poller chết theo boot, resume i2 (bổ sung sau khi đóng nháp §2)

- **Reboot #73 (#253 → #254, ~16:34:2x–16:34:5xZ giờ thật):** btime **1796920434** = 16:33:54Z (theo đồng hồ #254 — đồng hồ VM lag ~30–40 s so với đồng hồ #253, như tiền lệ 269/270; poll cuối trên #253 là #144 ghi 16:34:23Z theo đồng hồ #253), boot_id `563108a1-e929-4e3e-a4d8-e218566caf9d` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 16:36:24Z). #253 sống 14:31:46Z → 16:33:54Z (7.328 s theo btime 2 boot). Kernel 7.0.0-56-generic trên #254 (kiểm trực tiếp). **/tmp BỊ WIPE theo #73** (ls /tmp lúc 16:36:24Z = 0 mục — T9-271 đếm chính thức; trước #73 /tmp có 4 mục).
- **Poller i1 CHẾT theo reboot:** poll cuối trên #253 là **#144 (16:34:23Z theo đồng hồ #253)** với load1 2,28/load5 2,46, lock=khong, blockers=0, RAM 1.180 MB, tree=MD5-KHAC:30fe95fd, gate0=T5. **0 attempt đã dùng lúc reboot** (gate chưa từng mở) — không attempt nào bị giết. Session làm việc của T4 cũng bị gián đoạn (runtime restart cùng lúc với reboot — lệnh sleep-540 kiểm tra định kỳ mất kết quả xác nhận; chỉ là lệnh đọc, không có tác vụ nào bị lặp).
- **Checkpoint persistent SỐNG QUA #73:** `round271-t4-log-checkpoint.log` 71.275 B, md5 `7dc6c7288fd7f0a6cc4216be14b1bc5a`, 260 dòng "poll #" — poll #1–#144 đầy đủ, 0 mất (kiểm trực tiếp sau reboot). Đây là bằng chứng thứ tư liên tiếp checkpoint sống qua reboot thật (#70, #71, #72, #73). **preview.tsx SỐNG QUA #73 vẫn là 30fe95fd** (md5 kiểm 16:34:51Z + poll #145/#146) — tree vẫn KHAC, gate A vẫn chặn.
- **Resume i2 (T4 làm tay, 16:36:31Z):** `POLL_RESUME=144 POLL_INST=i2` từ bản copy persistent (`~/.cache/vcut-t4-checkpoints/poll-wait-t4-271.sh`); monitor-271.sh khởi động lại cùng lúc (pid 6097). Poller ghi dòng `BOOT-DOI RESUME poll #144 2026-12-10T16:36:31Z boot-hien-tai=563108a1 btime=2026-12-10T16:33:54Z boot-trong-log-cuoi=ce8080be (doi boot: ce8080be -> 563108a1)` rồi tiếp tục poll #145 (16:36:31Z) trên #254 — chuỗi poll liên tục #1–#144 (#253) → #145+ (#254), không trùng/khuyết (chỉ thiếu ~2–3 poll trong khoảng trống reboot).
- **Gate0 trên #254 (mới):** t5flag=chua-co (T56-271 chưa viết cờ cho #254 — cờ POSTBOOT_PASS-ce8080be của #253 không áp cho boot mới); postboot_exit=1 ở poll #145 (check-only FAIL — apt replay đang chạy trên #254: apt=2, dpkg_lines=1.379 lúc poll #145); gate0=khong-dat. Poll #146 (16:37:16Z): dpkg_lines=1.569 (replay XONG trong 45 s — nhanh hơn nhiều so với #252 14 phút và #253 ~6m40s theo cờ T56), apt=0, nhưng postboot_exit vẫn 1 (pb_age=1 — check-only chỉ chạy ở poll i ≡ 1 mod 4; lần chạy kế ở #149, 16:39:31Z). Poll #145/#146: load1 2,26/2,23 (> 2), load5 1,18/1,35 (< 2), RAM 1.342/1.609 MB, tree=30fe95fd — gate A vẫn chặn bởi load1 + gate0 + tree.
- **Reboot #73 THẬT/KHÔNG:** parent quyết ở §14.2-271 (T4 chỉ báo cáo sự kiện + btime/boot_id kiểm trực tiếp). Lưu ý: reboot xảy ra SAU FREEZE (16:35:51Z) nhưng TRƯỚC hạn cứng (17:35:51Z) — poller resume kịp trước deadline 17:00Z.
- **Poller thoát theo deadline (17:00:37Z):** dòng cuối `HET HAN CHO 17:00Z 10/12 — GATE DO LUC HET HAN (poll cuoi #176): gateA-RAM(496MB<1024) cay(MD5-KHAC:30fe95fd(kyd=fde1482c))` + `HET HAN CHO 17:00Z 10/12 — 0 attempt — dong theo brief dot 271 (han co ~16:35Z)`. Monitor thoát cùng lúc. Checkpoint cuối: `~/.cache/vcut-t4-checkpoints/round271-t4-log-checkpoint.log` **82.362 B, md5 `0f0f827115c786c14ce00a81a1f77880`, 293 dòng "poll #"** (kiểm 17:01:42Z) — 176 poll đầy đủ + dòng BOOT-DOI + dòng thoát. Kit logs: poll-t4.log 81.768 B, chain-t4.log 1.617 B, phase-gate-271.log 20.587 B, decode-windows-271.txt 674 B.

## §3. Attempt — 0/3 đã dùng

- **0 attempt, 0 CUA YEN MO, 0 lượt hợp lệ.** Gate A không mở ở bất kỳ poll nào trong 176 poll (xem §2.2/§2.5). Ngân sách 3 attempt còn nguyên. Không có attempt nào bị giết bởi reboot #73 (0 attempt đã dùng lúc reboot — xem §2.7).
- Khác 270 (cũng 0 attempt) nhưng nguyên nhân khác: 270 chặn bởi load/RAM/gate0 luân phiên + tree KHÔNG đổi; 271 chặn CỨNG bởi tree từ poll #10 (dù load/RAM đã xanh ở 3 poll #149/#150/#168).

## §4. Class B — (trống — không có attempt nên không có class B)

- Không có lượt đo nào để phân loại. Không chạy build-median-chain (không có lượt hợp lệ mới).

## §5. Số đo yên — (trống — 0 lượt hợp lệ)

- Không có lượt hợp lệ → không có số đo yên nào (không có P3' mới, không có chuỗi lượt hợp lệ mới).

## §6. Sổ P3' — GIỮ (0 lượt hợp lệ)

- **P3' GIỮ 82. Sổ GIỮ: distinct 220/223, occ 349/368, valid_rounds_p3 79.** Không chạy build-median-chain / distinct-seq (không có lượt hợp lệ mới — theo đúng mẫu 270).
- Chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 4 → 5 (yên #135 là đợt 0-valid thứ 3 liên tiếp sau #133/#134).

## §7. Labellag — GIỮ

- **labellag (b) GIỮ 10; lag5 (b) GIỮ 0.** Không có lượt hợp lệ mới nên không đo lại.
- seq 307 vẫn MỚI HOÀN TOÀN (không có lượt nào để kiểm).

## §8. W1 — 0 CỬA, 0 VI PHẠM (T4 phán FINAL cho toàn đợt)

- **W1-271: 0 cửa, 0 vi phạm.** Gate A không mở lần nào → không có cửa W1 nào để kiểm (cửa W1 chỉ tồn tại khi gate A mở). Poller chạy tới deadline 17:00Z (poll cuối #176) — cửa sổ quan sát đầy đủ 14:44:55Z–17:00:37Z, 2 boot.
- **Chuỗi 0-vi-phạm GIỮ 0** theo tiền lệ mới (o)-270: 0 cửa nghĩa là gate chưa bao giờ được kiểm chứng — chuỗi chỉ tính lại từ 1 ở đợt đầu tiên CÓ cửa W1 và 0 vi phạm sau khi đứt. Đợt 271 là đợt thứ 2 liên tiếp 0 cửa (270: 0 cửa; 271: 0 cửa).
- Đối chiếu: T9-271 §... ghi "W1-271: 0 cửa tới 15:34:51Z; 0 attempt tới 15:34:51Z; 0 vi phạm b2watch tới 15:34:51Z" — KHỚP với T4 tới thời điểm đó; T4 phán FINAL cho toàn đợt (tới 17:00Z) vì poller chạy tới deadline và gate không mở sau 15:34:51Z (poll #66–#176, xem §2.2).
- Không có vi phạm nào để liệt kê; không có (c2) mới (xem §10 — (c2) GIỮ 14 theo (c2)-270).

## §9. DECODE — quét ĐỘC LẬP của T4 (dùng đúng cửa P3-271)

### §9.1. Cửa (theo P3 decode-scan271-out.txt, quét 15:33:13Z, 262.541 file; P3-271 LIMITS chưa nộp lúc T4 quét — T4 dùng file quét của P3, không dùng mốc dự kiến)

- **S1 [14:51:12Z, 14:53:28Z]** (1796914272, 1796914408) — smoke trên #253; marker đặt 14:51:12Z (T56 ghi "cửa DECODE mở lúc thử đầu 14:51:18Z" trong cờ POSTBOOT — lệch 6 s so với mốc P3; cửa quét của P3 là chuẩn); smoke JSON 14:53:28Z.
- **G1 [14:53:28Z, 14:55:44Z]** (1796914408, 1796914544) — khe giữa smoke và driver D1 (136 s; chứa lần gỡ marker sau smoke + driver start 14:55:44Z).
- **D1a [14:55:44Z, 15:32:33Z]** (1796914544, 1796916753) — driver-271 trên #253: long OK 15:01:03Z, a OK 15:11:46Z, b OK 15:17:15Z, c OK 15:25:02Z, d OK 15:32:33Z; **kết thúc ở trap-GO ~15:32:33Z** (poller thấy flag=0 ở poll #64, 15:32:38Z).

### §9.2. Quét độc lập của T4 (scan-windows-271-run.py — bản copy của scan-windows-271.py với WINS = cửa P3, thay bằng regex `^WINS=\{.*$` — đúng bài học lỗi quét 270; chạy 15:51–15:53Z)

- Quét 285.783 file (mtime) / 285.785 (birth), rc=0, stderr trống (xem scan-windows-271-out.err.txt); output `scan-windows-271-out.txt` (78 dòng). Số file khác P3 (262.541) vì P3 loại `node_modules` + `.git` ở repo-1, T4 quét toàn bộ.
- **S1:** mtime repo-1 = 1 (preview.tsx); hidden (trừ T4) = 17 (P4 14 + T56 3); birth = 19 (T1 LIMITS + smoke log + P4 14 + T56 3). **G1:** mtime repo-1 = 1 (P1 LIMITS); hidden (trừ T4) = 2 (smoke log + smoke JSON); birth = 2 (P1 LIMITS + smoke JSON). **D1a:** mtime repo-1 = 0; hidden (trừ T4) = 15; birth = 17.
- **T4 trong mọi cửa: 0 file** (khác 270: 28 S1 + 1 G1). T4 không copy/sửa kit trong cửa (copy kit 14:41:18Z, trước marker lên 14:51:12Z).

### §9.3. Đối chiếu với quét chính thức của P3 (decode-scan271-out.txt, 15:33:13Z)

- **Cửa dùng CHUNG:** S1/G1/D1a giống hệt (cùng epoch). **Hợp các cửa: P3 42 file unique (tính từ 21+6+20 mục, trừ 5 file trùng biên) vs T4 thấy trực tiếp 39 + 3 file giải thích được (2 append-live + conc271-d.log ở biên đóng phải) = 42 — KHỚP NHAU về tập file** (xem chi tiết dưới).
- **Khác biệt do biên nửa-mở [a,b) (T4) vs đóng [a,b] (P3):** smoke JSON (birth+mtime 14:53:28Z): P3 đếm S1 + G1, T4 chỉ G1; long log + driver-271.log + driver-271-nohup.out (birth 14:55:44Z): P3 đếm G1 + D1a, T4 chỉ D1a; driver-271.log + probe-271-longA-normal-d.log + conc271-d.log (mtime/birth 15:32:33Z): P3 đếm D1a, T4 loại (nằm ở biên đóng phải). **Hợp các cửa thì 2 lần quét KHỚP NHAU về tập file** (trừ 2 file append-live dưới).
- **2 file append-live (cùng mẫu 270):** `round265-t9/b2-spikes.log` (mtime 15:32:14Z lúc P3 quét → trôi khỏi D1a lúc T4 quét 15:51Z vì append liên tục) + `round271-t10-poll.log` (mtime 15:31:00Z lúc P3 quét → trôi khỏi D1a lúc T4 quét). Cả hai đều là log live đang append, không phải file mới — T4 không cộng thêm.
- **Caveat daemon-append đứng:** `b2-spikes.log` (T9) + `early-rate271.log` (P3, birth 14:55:44Z trong D1a, mtime 15:20:54Z) + `poll-t4.log`/`chain-t4.log`/`phase-gate-271.log` (T4, chỉ flush sau GO) ghi liên tục qua các cửa nhưng thoát quét mtime — ghi nhận bỏ sót, KHÔNG cộng F.
- **ĐỐI CHIẾU VỚI ĐỀ XUẤT P3 (P3-271 LIMITS nộp 16:06:52Z, 22.592 B): P3 đề xuất DECODE 270 → 291 (21 F = S1 19 + G1 1 + D1a 1) — KHỚP TUYỆT ĐỐI với đếm độc lập của T4 (§9.5: 21 F ứng viên, cùng phân bổ S1 19/G1 1/D1a 1, cùng 42 unique, cùng 2 caveat daemon b2-spikes.log + round271-t10-poll.log, cùng P3 19 file driver 0 F).** P3 kiểm độc lập bằng Python heredoc đọc lại decode-scan271-out.txt: S1 21 dòng/21 unique, G1 6/6, D1a 20/20; tổng unique 42; P3 19; lane khác 23; 23 − 2 caveat = 21 F. P4-271 quét độc lập 15:36–15:39Z cũng đề xuất **270 → 291 (21 F)** — 3 lần quét độc lập (P3, T4, P4) đồng thuận. **T4 CHẤP NHẬN đề xuất P3: DECODE 270 → 291 (21 F).** Parent phán FINAL ở §14.2-271.
- **Lưu ý nhỏ (không đổi số):** P3 §13 ghi preview.tsx "không đổi sau đó" — stale sau 16:02:45Z (xem §2.6); và P3 liệt kê S1 21 dòng (gồm 2 file driver smoke) trong khi T4 đếm S1 19 F ứng viên (trừ 2 driver) — cùng tập file, khác cách trình bày.

### §9.4. File các lane trong các cửa (tự báo đầy đủ cho T4; các lane khác theo P3)

- **S1 — 21 file (P3):** P3 ×2 driver (smoke log + smoke JSON, 0 F); T56 ×3 (gate-check-271t56.sh + marker-gate-271t56.sh + selfcheck-postboot-271t56.sh, birth 14:51:18Z); P4 ×14 (kit copy loạt 14:51:29–14:51:30Z + run271-p4.sh 14:52:09Z + scratch 14:51:45Z/14:52:14Z — cùng mẫu F-270-T4-1, nay là P4); T1 ×1 (PHASE9_ROUND271_T1_LIMITS.md, birth 14:52:36Z, mtime 14:52:45Z — viết LIMITS trong cửa); preview.tsx ×1 (MTIME 14:51:55Z — lần đổi thứ hai e7075341; lane chưa xác định, xem §9.5). **T4 ×0.**
- **G1 — 6 file (P3):** P3 ×3 driver (long log + driver-271.log + driver-271-nohup.out, birth 14:55:44Z, 0 F) + smoke log (MTIME 14:54:26Z) + smoke JSON (14:53:28Z, biên); P1 ×1 (PHASE9_ROUND271_P1_LIMITS.md, birth+mtime 14:55:27Z — viết LIMITS trong khe G1). **T4 ×0.**
- **D1a — 20 file (P3):** P3 ×17 driver (0 F); T9 ×1 (t9-271-live271.out, birth 15:25:32Z, mtime 15:25:33Z — ghi một lần, không append sau đó; theo tiền lệ P3-270 (wait-threads-270.log = 1 F) thì đây là ứng viên 1 F — T10/parent phán); b2-spikes.log ×1 daemon-append 0 F; round271-t10-poll.log ×1 live log (mtime trôi). **T4 ×0.**
- **Repo-1 trong S1/G1/D1a: 3 file** (preview.tsx S1 + T1 LIMITS S1 + P1 LIMITS G1; D1a = 0). Khác 270 (repo-1 = 0 file mọi cửa).

### §9.5. Ứng viên F (để T10/parent phán — T4 chỉ liệt kê, KHÔNG tự cộng số)

- **preview.tsx trong S1 (1 file, MTIME 14:51:55Z):** lần đổi thứ hai fde1482c → e7075341 (lần đổi thứ nhất defbdef2, giữa poll #9 14:51:00Z và #10 14:51:45Z, đã bị ghi đè mtime nên không còn dấu vết quét riêng). **Lane viết: P1-271 rect-fix (a) — ĐÃ XÁC ĐỊNH (T8-271 §8: thêm PREVIEW_FIXED_BACKING_W = 1280; P1-271 LIMITS).** Hệ quả vượt DECODE: lần đổi này chặn vĩnh viễn gate A của yên #135 (xem §2.5) — 3 poll tree-only #149/#150/#168 là bằng chứng trực tiếp.
- **P4 ×14 file S1:** copy kit + script trong cửa smoke (birth 14:51:29–14:52:14Z) — cùng mẫu F-270-T4-1 (28 file → 28 F theo tiền lệ, hoặc gộp 1 sự kiện theo phương án P3-270). P4 tự báo trong LIMITS P4-271.
- **T56 ×3 file S1:** gate-check/marker-gate/selfcheck scripts (birth 14:51:18Z) — cùng mẫu F-270-T56-1. T56 tự báo.
- **T1 ×1 file S1 + P1 ×1 file G1:** viết LIMITS trong cửa (T1 14:52:36–14:52:45Z; P1 14:55:27Z). Tiền lệ: T10-270 viết nháp aggregate trong cửa? (không — T10 viết sau GO). T1/P1 tự báo; T10/parent phán (LIMITS là file docs, không phải kit — có thể tính khác kit).
- **T9 ×1 file D1a:** t9-271-live271.out (ghi một lần 15:25:32–15:25:33Z). Tiền lệ P3-270: wait-threads-270.log (T10, mtime trong D1a) = 1 F.
- **Tổng ứng viên (chưa trừ driver/daemon, theo cách đếm P3-270):** S1 19 (P4 14 + T56 3 + T1 1 + preview.tsx 1) + G1 1 (P1) + D1a 1 (T9) = **21 F ứng viên**; P3 driver 2+3+17 = 22 file 0 F; daemon/live 0 F: b2-spikes.log + round271-t10-poll.log + 3 log poller T4 (birth G1 nhưng append tới sau GO — xem F-270-T4-2). **KHỚP TUYỆT ĐỐI với đề xuất P3 (270 → 291, 21 F) và quét độc lập P4 — xem §9.3. Parent phán FINAL ở §14.2-271.**

## §10. Đối chiếu các lane (đọc trực tiếp LIMITS đã nộp, 17:02–17:08Z — T10 chưa nộp lúc T4 chốt)

- **P1-271 (23.299 B, 16:39:38Z): Arm M BÁC** — pooled OLD stab10 17,01 (sd 2,88, n=6, 13,66–20,83) vs bar ≤15, vs K 16,69 (+0,32), vs J 16,93 (+0,08); stab9v 16,58. Rect-fix (a) khóa rect trong app (fixed backing store) — **chính là lane viết preview.tsx (xem §2.6/§9.5)**. P1 nộp muộn (sau FREEZE 16:35:51Z).
- **P2-271 (34.883 B, 16:23:08Z): Tone ĐẠT** — max 0,047333 dB, 0/56 VƯỢT (ngưỡng 0,055 dB); chuỗi 24 → 25 đề xuất; biên tới ngưỡng 0,007667 dB — trở lại dưới ngưỡng cảnh báo 0,053 dB (lần vượt 0,054786 dB của 270 không lặp lại). **Đồng hồ KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (tệ nhất kể từ 266; 270: 1/44; 269: 12/44); warmup 1/11 pass ≥300 nhưng vẫn 0,76–0,86× — warmup ≥300 KHÔNG khôi phục đồng hồ; chuẩn (ii) GIỮ NGUYÊN theo (i)-270. Tone trên bundle mới (rect-fix (a)) KHÔNG đo được đợt này (P1 xong muộn lúc P2 đóng 16:19Z) — mọi phép đo P2 trên DSS_eF7i.
- **P3-271 (22.592 B, 16:06:52Z): (A) ĐẠT** — 0 RMS=0 sau tiếng đầu ở mọi pass; chuỗi 0 → 1. J live 33/33, 0 trượt. Re-decode [270,300]: 2/5 nhanh hơn → tích lũy 194/255 → 196/260. **DECODE đề xuất 270 → 291 (21 F)** — KHỚP T4 tuyệt đối (xem §9.3).
- **P4-271 (23.862 B, 16:27:24Z): N2a #72 HOLD UNMET 55/56** (cả 3 run, chỉ pitch-artifact-440 fail). Headed-parity riêng chạy được 16:05–16:13Z (stab10 17,50 / stab9v 17,02). DECODE quét độc lập 15:36–15:39Z đề xuất 270 → 291 (21 F) — đồng thuận 3 lần quét.
- **T01-271 (16.626 B, 14:47:56Z): Boot #253 survey 12/12 ĐẦY ĐỦ** (14:41:19–14:42:00Z; btime/boot_id/kernel KHỚP brief). **GAP §197 ĐÃ APPEND 14:46:13Z** (TRƯỚC S1, gate CLEAR; GAP 2.483.802 B / 6b59f869 → 2.511.919 B / 9c1b884d; 3.651 → 3.674 dòng; trích CHỈ từ §14.2-270 bản parent thật). Reboot #72: chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG.
- **T1-271 (31.067 B, 15:36:19Z): Backfill đọc #19 — KHÔNG CÒN KIỂM CHỨNG ĐƯỢC** (trio 0/3: 99f456df ĐÃ BỊ PRUNE — **F-271-T1-1**, lần prune thứ 3 chạm tới trio; chuỗi 15 lần NULL liên tiếp sau REVERT #2 kết thúc ở dạng quan sát được). **Phantom 5 → 3** (prune 99f456df + 54b0e78e; còn 9b388b86, 7fc40a80, e0a643e7). **Sub-60 W271 = 44 run / tổng cf 529** (mới: 8b061543 cf 12 SUCCEEDED — ứng viên CA #106). **Đính chính (h)-270: sub-60 W270 = 42/509 SAI → đúng 43/517 (F-271-T1-2)** — bỏ sót a683f8d1 cf 8 (run 269); 487 + 8 + 9 + 13 = 517; 40 + 3 = 43.
- **T2-271 (12.233 B, 14:47:15Z): (m) #250 = 1 FINAL** — triple eids 14685/14686/14687 @04:53:17Z, legs 40.098/40.177/40.284 s (khớp T1-270 + T2-270 từng số), run a683f8d1 (run 269, CA #103, SUCCEEDED cf 8); triple thứ hai của cùng run (sau triple #249). **n (m) 134/160 → 135/161.** ENOSPC #250 = NO DATA (0/3 điểm — xác nhận (e)-270).
- **T5-271 (49.123 B, 15:35:58Z): Pin #251 KHÔNG GHIM (FINAL); Replay #251 FULL FINAL (chuỗi 14 → 15); POSTBOOT #251 PASS FINAL + #252 PASS FINAL (theo check-only T4); E-247 +2 → 23 (đề xuất); RAM-min 270 ĐẦY ĐỦ 341.796 main / 394.392 live (166/166); B2 #80 ĐẦY ĐỦ = 598; live #88 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 9.710); birefnet 270 0 WOULD-FIRE; pin #250 KHÔNG CÓ DỮ LIỆU.** Pin #252: hồ sơ only (đuôi mù 8.973 s, lan 270b chết giữa đời #252) — T5-272 phán FINAL.
- **T56-271 (35.155 B, 16:15:25Z): POSTBOOT #251 PASS FINAL + #252 PASS FINAL; #250 KHÔNG PASS ĐÃ ĐÓNG; #253 PASS (chưa FINAL); watcher gen 22 (pid 23264, spawn 14:50:37Z) ĐANG CHẠY — "gen 22 THẬT ĐẦU TIÊN".** Khoảng không-watcher ~4h20m (10:29:52Z → 14:50:37Z). **F-271-T56-1** (mới — xem LIMITS T56).
- **T7-271 (52.487 B, 15:45:15Z): CA #106 = run trung gian 8b061543, ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 12 s); run 271 = CA #107 CHƯA PHÁN (đang chạy); worker đổi muộn 17 → 18; backfill đọc #19; sub-60 W271 44/529; T7 = 0 file trong cửa DECODE.**
- **T8-271 (31.726 B, 16:22:09Z): Harness run 1 HOÀN CHỈNH 5/5 exit=0 (webkit 84l10 E4 PASS — hết FAIL đợt 270); O8 2/3 run pass, KHÔNG FULL PASS** (webkit att1 + att2 21/21 SẠCH; chromium KHÔNG CHẠY — display :197 đã có X server khác, 0 bước). Đề xuất: O8 GIỮ 14; 84l10-clean 0 → 1; 86n2-clean 14 → 15; stall 85m4 sạch đợt thứ 16. F-270-T8-2 ĐÃ SỬA; **F-271-T8-1 mới** (kit build sót đổi tên 14 file — bắt được bằng grep trước khi chạy, 0 ghi sai). Harness đo trên preview.tsx e7075341, O8 đo trên 30fe95fd — 2 phiên bản src (xem §2.6).
- **T9-271 (51.340 B, 15:42:53Z): ENOSPC #252 = 0 FINAL (3/3); ENOSPC #253 = 0 (3/3, mid DEFERRED 23× vì DECODE, close 15:33:01Z); ENOSPC #250 = NO DATA. W1-271: 0 cửa tới 15:34:51Z (KHỚP T4; T4 phán FINAL tới 17:00Z — xem §8). /tmp WIPE #19 sau #72 (đếm trực tiếp). F-271-T9-1 tự báo** (t9-271-live271.out trong D1a — 1 trong 21 F, xem §9.5).
- **T10-271: CHƯA NỘP lúc T4 chốt (17:1xZ).** Aggregate 271 do T10 tổng hợp sau.

## §11. Chuỗi / neo tổng hợp (để parent phán ở §14.2-271)

- **Yên #135 = 0 valid** → P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 4 → 5; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0.
- **W1-271: 0 cửa, 0 vi phạm** → chuỗi 0-vi-phạm GIỮ 0 (tiền lệ (o)-270).
- **(m) #250 = 1 FINAL (T2-271)** → n 134/160 → 135/161. (m) #251+ thuộc T2-272 (chưa có triple mới trong đợt 271 — T2-271 không báo triple #251).
- **POSTBOOT: #251 PASS FINAL + #252 PASS FINAL (T56-271/T5-271 đồng thuận); #253 PASS (chưa FINAL — #253 chết theo #73, T56-272/T5-272 phán FINAL); #254 chưa phán (T56-272).**
- **Replay #251 FULL FINAL (chuỗi 14 → 15); pin #251 KHÔNG GHIM (FINAL).** E-247 +2 → 23 (đề xuất T5-271).
- **CA #106 đề xuất KHÔNG TÍNH (T7-271); CA #107 CHƯA PHÁN (run 271 đang chạy).**
- **Tone ĐẠT (chuỗi 24 → 25 đề xuất); đồng hồ KHÔNG ĐẠT (ii) 0/44; (A) ĐẠT (chuỗi 0 → 1); O8 2/3 KHÔNG FULL PASS (GIỮ 14 đề xuất); 84l10-clean 0 → 1; 86n2-clean 14 → 15.**
- **DECODE 270 → 291 (21 F) — 3 lần quét độc lập đồng thuận (P3, T4, P4).**
- **Arm M BÁC (P1-271); H1 VẪN MỞ.** N2a #72 HOLD UNMET 55/56 (P4-271).
- **Reboot #72/#73: T4 chỉ báo cáo sự kiện; parent phán THẬT/KHÔNG ở §14.2-271.** #73 xảy ra sau FREEZE, trước hạn cứng; 0 attempt bị giết.
- **(c2): GIỮ 14** (không có (c2) mới trong đợt 271 — T4 không quan sát thêm; T2-271 không báo (c2) mới). **F-218: parent phán (T4 không cộng).** **STALE: GIỮ 29** (T4 không quan sát thay đổi; T56-271 xem LIMITS T56).

## §12. F mới + F cũ liên quan

- **F-271-T4-1 (MỚI — T4 TỰ BÁO): chuỗi thời gian/md5 đợt 270 còn sót trong kit 271 (comment + log-string, KHÔNG ảnh hưởng chức năng).** `poll-wait-t4-271.sh`: dòng 25 "(0e) cay md5 preview.tsx == tree-md5.txt (7de56451 — cap nhat dot 244...)" — md5 7de56451 đã cũ (tree-md5.txt hiện tại fde1482c); dòng 43 "Han cat 11:00Z 10/12/2026 (han co ~16:35Z, han cung 11:35:51Z 10/12" + dòng 47 "han cung 11:35:51Z van giu" — hạn đúng của 271 là 17:00Z / 17:35:51Z; dòng 88/351/385/393 "02:45:51Z" — mốc tách-pha đúng là 14:45:51Z (PHASE_SPLIT_END_S đã sửa đúng; chỉ text trong comment/log-string là sai — 2 dòng log "check-only BO QUA (khe tach-pha P2 — truoc 02:45:51Z...)" ở poll #1/#2 đã ghi text sai này vào checkpoint); dòng 490/526 "HET HAN CHO GATE MO LAI 11:00Z" — phải là 17:00Z. `monitor-271.sh` dòng 18: "poller da het han 11:00Z" — phải là 17:00Z. **Không ảnh hưởng chức năng:** DEADLINE_S=17:00:00Z, PHASE_SPLIT_END_S=14:45:51Z, monitor END_S=17:25:00Z đều đúng — chứng minh bằng hành vi: check-only BỎ QUA ở poll #1/#2 (trước 14:45:51Z) và chạy ở poll #3 (sau 14:45:51Z); poller vẫn chạy sau 15:00Z. T4 KHÔNG sửa khi poller đang chạy (bash đọc script theo dòng — sửa file đang chạy có thể làm lệch offset; và sửa kit trong lúc DECODE bật sẽ ghi vào cây quét). Sửa ở setup đợt 272. Cùng họ với F-269-T4-2/F-269-T4-3 (đường dẫn stale) — đã sửa gốc ở 270; đây là sót mới cùng mẫu (sed đổi số đợt nhưng không đổi hết mốc thời gian trong comment).
- **F-264-T4-1 (mất log poll): ĐÃ ĐÓNG ở (l)-270.** Bằng chứng bổ sung đợt 271: checkpoint 269 + 270 sống qua reboot #72 (xem §2.4).
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-271 kiểm lại A/B/C trên #253 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (14:44:22–23Z, boot ce8080be).
- **F-269-T4-2 + F-269-T4-3: ĐÃ SỬA (270)** — 0 đường dẫn stale trong kit 271 (grep kiểm lúc setup: chỉ còn comment lịch sử nhắc "dot 269").
- **F-270-T4-1 (28 file kit T4 trong S1-270) + F-270-T4-2 (1 file G1-270 + 3 log daemon):** parent phán ở §14.2-270 — xem aggregate. Đợt 271: T4 KHÔNG copy/sửa kit trong cửa (copy kit 14:41:18Z sau gate CLEAR 6/6, TRƯỚC khi marker DECODE lên lần đầu 14:51:45Z; trap test + check-files chạy 14:44:15–23Z, cũng trước marker).

## §13. Gate-check trước mỗi lần ghi — NHẬT KÝ ĐẦY ĐỦ

- **Quy tắc:** mọi lần ghi của T4-271 đều qua `gate271.sh` + `&&` (điều kiện hóa bằng `&&`/exit tường minh, KHÔNG BAO GIỜ nối bằng `;` — bài học mở rộng F-269-P2-1 từ F-270-T8-1). Script gate kiểm 6 marker: `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round271-t4/W1-ACTIVE`, `hidden_files/round271-t4/DECODE-MEASURING`.
- **Các lần gate-check (ghi rõ từng lần):**
  1. 14:41:18Z — gate CLEAR 6/6 → copy kit round270-t4 → round271-t4.
  2. 14:41:xxZ — gate CLEAR → sed 270→271 trong kit.
  3. 14:44:15Z — gate CLEAR → check-files setup (đủ file, md5 đúng, preview.tsx fde1482c == tree-md5.txt lúc đó).
  4. 14:44:22Z — gate CLEAR → trap-fix-test A/B/C (PASS cả 3).
  5. 14:44:42Z — gate CLEAR → copy kit sang bản persistent `~/.cache/vcut-t4-checkpoints/` (diff với kit = trống).
  6. 14:44:55Z — poller i1 + monitor khởi động (từ bản persistent; poll #1).
  7. 15:26:58Z — **gate BLOCKED đúng thiết kế:** marker DECODE-MEASURING hiện trong hidden_files (cửa D1) — lệnh ghi nháp LIMITS bị chặn bởi `&&`, KHÔNG GHI GÌ. T4 đợi marker tắt (15:32:38Z) + gate CLEAR lại 15:36:25Z mới ghi tiếp.
  8. 15:36:25Z — gate CLEAR lại → ghi tiếp nháp LIMITS (§9 DECODE + F-271-T4-1 + §12/§15).
  9. 15:51–15:53Z — quét độc lập DECODE (chỉ đọc, không ghi vào cây quét; script + output ghi trong kit T4 — kit T4 không nằm trong phạm vi quét của P3 vì P3 loại hidden_files/round271-t4? — xem §9.2: T4 quét 285.783 file bao gồm cả kit T4; T4 trong mọi cửa = 0 file vì không ghi gì trong cửa).
  10. 16:36:24Z — sau reboot #73, kiểm checkpoint + boot_id (chỉ đọc).
  11. 16:36:31Z — resume poller i2 (khởi động lại từ bản persistent — không ghi file mới vào repo-1).
  12. 17:01:42Z — thống kê cuối (chỉ đọc checkpoint + tính toán /tmp).
  13. 17:04:49Z — gate CLEAR 6/6 → copy nháp LIMITS sang `repo-1/docs/PHASE9_ROUND271_T4_LIMITS.md` (37.182 B).
  14. 17:0x–17:1xZ — các lần sửa LIMITS cuối (muse.edit) — gate đã CLEAR từ 17:04:49Z, không có marker DECODE/W1 nào bật trong khoảng này (DECODE đã tắt 15:32:38Z; W1 không mở cả đợt).
  15. (sau lần sửa LIMITS cuối) — gate CLEAR → tạo paths-loop + `.done` 0 byte (xem §14).
- **Không có lần ghi nào của T4 rơi trong cửa DECODE** (khác 270: 28 S1 + 1 G1) — T4 trong mọi cửa = 0 file (xem §9.4). Lần ghi duy nhất bị chặn (15:26:58Z) chứng minh gate hoạt động đúng.

## §14. Bàn giao cho T4-272 + file paths-loop

- **Neo cho T4-272 (parent phán ở §14.2-271):** yên #135 = 0 valid (chuỗi 0-valid 4 → 5); P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN; W1-271 0 cửa 0 vi phạm, chuỗi 0-vi-phạm GIỮ 0; tree-md5 hiện tại **30fe95fd** (mtime 16:02:46Z) — T4-272 phải cập nhật tree-md5.txt HOẶC chờ P1 revert preview.tsx về fde1482c (nếu không, gate A vẫn chặn cứng từ poll đầu); boot hiện tại **#254** (btime 1796920434 = 16:33:54Z, boot_id 563108a1-e929-4e3e-a4d8-e218566caf9d) — POSTBOOT #254 chưa phán (T56-272); reboot #73 THẬT/KHÔNG do parent phán; **F-271-T4-1 cần sửa ở setup 272** (grep "11:00", "10:35", "02:45", "7de56451" trong kit sau khi sed — xem §15).
- **File paths-loop:** `~/workspace/repo-1-push/paths-loop/phase9-round271-t4.txt` (NUL-delimited, chỉ file text; KHÔNG binary) — liệt kê: LIMITS này + kit round271-t4 (script poller/monitor/gate/check-files/trap test/scan) + checkpoint 271 + log poller/monitor + log gate0 + scan output. Tạo SAU lần sửa LIMITS cuối, cùng lúc với `.done`.
- **`.done`:** `~/workspace/repo-1/docs/PHASE9_ROUND271_T4_LIMITS.md.done` — 0 byte, tên CHÍNH XÁC (kiểm tên 2 lần — bài học P3-270 sai tên). Tạo SAU lần sửa LIMITS cuối.

## §15. Vận hành / bài học

- **Gate-check trước mỗi lần ghi (quy tắc mới):** mọi lần ghi của T4-271 đều qua `gate271.sh` + `&&` (copy kit 14:41:18Z; sed sửa kit; check-files 14:44:15Z; trap test 14:44:22Z; copy persistent 14:44:42Z; draft LIMITS). **1 lần gate BLOCKED đúng thiết kế:** 15:26:58Z, marker DECODE-MEASURING hiện trong hidden_files (cửa D1) — lệnh ghi nháp đã bị chặn bởi `&&` (không ghi gì). T4 đợi marker tắt (15:32:38Z) + gate CLEAR lại 15:36:25Z rồi mới ghi tiếp.
- **Brief tới đúng lúc:** brief 271 tới cùng lúc đợt mở (khắc phục bài học 270) — T4 sửa kit + chạy check-files + trap test TRƯỚC khi marker DECODE lên (14:51:45Z). Không còn F dạng F-270-T4-1 (sửa kit trong cửa) do brief tới muộn.
- **Heredoc qua exec không ghi được file:** lệnh `cat > LIMITS-DRAFT-271.md <<'EOF'` qua exec thất bại im lặng (file không tạo ra) — T4 chuyển sang `muse.write` và thành công. Ghi nhớ cho đợt sau: không dùng heredoc dài qua exec để ghi file.
- **Đồng hồ lệch giữa các boot (GẶP LẠI ở #73):** poll #144 ghi 16:34:23Z theo đồng hồ #253 trong khi boot #254 btime 16:33:54Z — lệch ~30–40 s (tiền lệ 269/270). Đừng suy diễn thứ tự sự kiện chỉ từ timestamp tuyệt đối khi đổi boot.
- **Stale comment trong kit (F-271-T4-1):** sed đổi số đợt không đổi hết mốc thời gian trong comment/log-string — setup đợt sau cần grep cả "11:00", "10:35", "02:45", "7de56451" trong kit sau khi sed.
- **Reboot #73 — bài học vận hành:** reboot giết poller + monitor + session T4 cùng lúc; resume i2 làm tay trong ~2 phút (16:36:31Z) từ bản persistent, checkpoint nguyên vẹn 0 mất. Poller i2 chạy tiếp 32 poll tới deadline. **Bài học đứng: poller phải resume từ bản persistent + POLL_RESUME — không chạy lại từ đầu (tránh trùng poll); và checkpoint phải nằm ngoài /tmp (đã chứng minh qua 4 reboot liên tiếp #70–#73).**
- **Tree chặn cứng — bài học cho T10/parent:** khi một lane sửa preview.tsx giữa đợt (P1 rect-fix (a) trong S1), gate A của T4 bị chặn vĩnh viễn cho cả đợt — không phải lỗi T4, nhưng T4 không thể đo yên. **Đề xuất cho đợt sau (parent quyết):** hoặc P1 báo trước khi sửa src giữa đợt đo nhạy (như T8-271 §8 đề xuất), hoặc tree-md5.txt được cập nhật theo md5 mới ngay khi lane sửa xong (nếu tree mới là "đúng"), hoặc chấp nhận yên 0-valid khi src đổi giữa đợt. T4 không tự quyết việc này.
- **Nộp sau FREEZE (lần 2):** như 270, T4-271 nộp sau FREEZE 16:35:51Z nhưng trước hạn cứng 17:35:51Z — không thể nộp trước FREEZE mà vẫn đủ số poll tới deadline 17:00Z. Đây là hành vi đúng theo brief, không phải trễ hạn.
