# PHASE9_ROUND278_T9_LIMITS.md — T9-278 (sampler / daemon / ENOSPC / FULL 277 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-278)

- **FULL 277: RAM-min ĐẦY ĐỦ-trên-quan-sát = 408.660 main / 402.764 live (121/121) — KHỚP T5-278 TUYỆT ĐỐI; B2 #87 ĐẦY ĐỦ = 363; live #95 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.516; birefnet 277 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.** Cửa W277 = [14:35:51Z, 17:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 3.290/3.294 s (~30,5% cửa) vì lan 277 dừng ghi 16:41Z trên #266 (không phải reboot — #266 sống tới 17:32:23Z).
- **Sampler v2 278: CHẠY, chuỗi ON 11 → 12 — MỘT watcher duy nhất (T9 sở hữu; P3-278 không chạy watcher riêng — không có `round278-p3/early-rate278.log`).** Early-rate 7/18 = 38,9% (long 6/12, a 1/6); `SAMPLER278-ON` tạo 17:56:56Z.
- **Daemon lan 278 relaunch append-only trên boot sống #267 (e5d35a51, btime 17:32:23Z) lúc 17:38:10Z, gate CLEAR; ĐANG CHẠY, không reboot trong đợt tính tới snapshot 19:16Z.**
- **ENOSPC boot #267 = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @17:38:12Z, mid 0 @18:16:15Z sau defer DECODE, close 0 @18:18:22Z, driver done 18:18:22Z). Neo giữ: #266 = 0 (3/3) ĐÃ ĐÓNG, #265 = 1/3 UNDETERMINED.**
- **Gate b2watch 278: W1-278 0 cửa thật (T4-278: yên #142 0 attempt, gate0 không đạt); 0 poll suppressed mới, tổng suppressed GIỮ 143.**
- **DECODE-278: T9 0 file ghi tay trong cửa** (mọi file kit tạo 17:37–17:38Z trước marker S1 17:44:08Z; trong cửa chỉ daemon-append + cờ SAMPLER278-ON thiết bị đo + early-rate log của watcher; driver mid defer trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa. Lỗi adapt `gate_clear` hai đối số (mẫu §9-275/276/277) lại xuất hiện khi chèn đường round277-t4 vào driver và bị bắt bằng test hàm thật (`gate_clear=FALSE` + binary operator expected) TRƯỚC launch, sửa xong test lại TRUE mới launch — 0 probe chạy trên bản lỗi.**
- **BẢN NỘP SAU GO (18:15:29Z) + SAU W1 chốt 0 cửa (T4 nộp, poller thoát 19:12:36Z), TRƯỚC FREEZE (~19:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi ON 11 → 12, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-278** (launch 17:38:10Z cùng lan 278, pid 7346; script `round278-t9/early-rate-watcher278.sh`, log ở kit T9, cờ ở `round278-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-278 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round278-p3/early-rate278.log` ở mọi lần kiểm (17:48Z, 18:02Z, sau GO); chỉ một log watcher (kit T9) và một lần tạo cờ.
- **Early-rate 7/18 = 38,9% > 15% → CHẠY.** Pass a OK 17:56:54Z (driver-278.log); watcher bắt và chạy `early-rate278.py`: files 2 (long + a, trừ smoke), long 6/12 flush ≥ 6 s, a 1/6 → 7/18 = 38,9% (neo 277: 14/17 = 82,4%). Cờ `SAMPLER278-ON` mtime 17:56:56.744Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-278 không mở lần nào cả đợt).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 17:52:04Z, a OK 17:56:54Z, c OK 18:10:38Z, d OK 18:15:29Z (b trong khoảng); `conc278-{b,c,d}.log` tồn tại (47/48/47 dòng lúc kiểm 19:16Z). Số conc thuộc P3-278 phán — T9 không tính thay.
- **DECODE-278:** S1 [17:44:08Z, 17:46:04Z], G1 [17:46:04Z, 17:47:07Z], D1a [17:47:07Z, 18:15:29Z], **GO 18:15:29Z**, không reboot (mốc P3-278 §13 / T4-278). Marker-watch T9: PRESENT đầu poll 17:44:10Z, CLEAR sau GO.
- **Chuỗi ON:** 277 là 11 → 278 là **12**. **(A) 278 thuộc P3-278.**

## §2. b2watch gate — tổng suppressed GIỮ 143 tại snapshot

- Gate trên lan 278 (`round278-t9/b2watch-gated-278.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-278: 0 cửa thật** (marker-watch T9: 0 poll PRESENT W1-ACTIVE cả đợt tính tới 19:16Z; T4-278 xác nhận yên #142 0 attempt vì gate0 không đạt, poller thoát 19:12:36Z).
- **Tổng suppressed toàn thời gian: 143** (57+19+5+22+14+18+6+2 trên 8 dòng GATE-SUPPRESSED trong log, cuối là 2 dòng của W1-275 count=6+2; 0 poll suppressed mới đợt 278).
- **B2 278 LIVE (snapshot 19:16Z): 293 spike** từ 17:38:10Z (cuối 19:08:30Z). Số ĐẦY ĐỦ thuộc T9-279.

## §3. Daemon — lan 277 dừng 16:41Z trên #266; lan 278 trên boot sống #267

### §3a. Lan 277 dừng ghi 16:41Z, không relaunch trong đuôi W277
- Mẫu cuối main 16:41:01Z / live 16:40:57Z / marker-watch cuối 16:41:41Z (boot #266 79f32260); boot #266 sống tiếp tới 17:32:23Z (reboot #86 theo T2-278) — lan dừng ~51 phút trước khi boot chết, nguyên nhân chưa xác minh được từ phía T9 (không phải reboot). **0 mẫu sau 16:41:01Z trong cả hai sampler tới khi lan 278 relaunch 17:38:10Z**; hệ quả FULL 277 đuôi mù 3.290/3.294 s (§4). Bài học: lan có thể dừng giữa đời boot mà không có reboot — đợt 278 T9 kiểm ps trực tiếp lúc mở đợt (0 daemon) và relaunch ngay 17:38:10Z.

### §3b. Lan 278 trên boot #267 (relaunch append-only 17:38:10Z, gate CLEAR)
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-278/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 278 | e5d35a51 (#267) | 17:38:10Z | 7348 / 7340 / 7342 / 7343 / 7344 / 7345 / 7346 | 17:38:10Z: main avail 1.340.180 / bal 5.151.280 / load1 2,80; live 17:38:10Z avail 1.335.916 |
- Boot lúc mở đợt: btime 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`, kernel 7.0.0-56-generic (#267 theo T2-278; reboot #86 #266→#267, 208 s trước đợt mở, parent phán FINAL). #266 sống 8.487 s (15:10:56Z → 17:32:23Z, T2-278).
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 17:37–17:38Z, launch 17:38:10Z). DECODE-278 S1 marker 17:44:08Z, sau relaunch ~6 phút. Launch redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 277.
- Khe mù đầu W278: 17:35:51Z–17:38:10Z = 139 s main/live.
- **RAM-min 278 LIVE (snapshot 19:16Z): main min 349.080 @18:07:12Z (bal 5.080.548, n=98) / live min 347.080 @18:07:10Z (bal 5.080.548, n=98); maxavail main 2.495.772 / live 2.471.588.** Số đóng băng thuộc T10-278/T9-279. 5 daemon (sampler/b2watch/marker-cũ/marker-278/autotrigger) còn chạy lúc kiểm 18:20Z; driver-267 done 18:18:22Z, watcher xong 17:56:56Z.

## §4. FULL 277 — RAM-min / B2 #87 / live #95 / birefnet (KHỚP T5-278 TUYỆT ĐỐI)

Script `t9-278-full277.py` (END = 17:35:51Z cuối cửa W277, không phải FREEZE — bài học F-271-T9-2), output `t9-278-full277.out` ghi 17:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail cả main+live, B2 count); **T5-278 khớp T9 từng số headline (main/live/B2/live95/birefnet) — T5 đọc trực tiếp output T9 và đối chiếu FULL-vs-FULL (§4 T5-278).**
- **RAM-min 277 ĐẦY ĐỦ-trên-quan-sát = 408.660 main @15:10:56Z / 402.764 live @15:10:54Z (121/121 mẫu, 14:38:53Z–16:41:01Z/16:40:57Z; boot #265 n=33 + #266 n=88)** — bằng đúng snapshot LIVE 16:25Z của T9-277 (16 mẫu sau snapshot không phá min; lan dừng 16:41Z). Main: mean 1.349.574,7, gateA 80/121, <512k 8, <300k 0, maxavail 3.005.652 @16:23:01Z (47,77% GUARD), maxbal 6.349.128 (98,53%), CEILbal 0, load1max 11,84, maxgap 180 s (khe reboot #85). Live: mean 1.345.911,8, gateA 78/121, <512k 8, <300k 0, maxavail 3.077.588 @16:22:57Z (48,92% GUARD), maxbal 6.349.128 (98,53%), CEILbal 0, maxgap 182 s.
- **KHÔNG KỶ LỤC** (live 402.764 cách kỷ lục live 156.960 đúng 245.804 kB). **CEILbal 0/0 cả #265 lẫn #266 trên mẫu quan sát** — hệ quả cho E-247/pin thuộc T5-278 phán (pin #265/#266 đều KĐDK FINAL).
- **Khoảng mù W277:** đầu mù 182 s main / 183 s live (14:35:51Z–14:38:53Z/54Z); khe reboot #85 180 s main / 182 s live (15:10:56Z/54Z → 15:13:56Z); đuôi mù 3.290 s main / 3.294 s live (16:41:01Z/16:40:57Z → 17:35:51Z, lan dừng trên #266, không relaunch). Tổng mù ~3.652 s/10.800 s (~33,8%) — min chỉ trên mẫu quan sát được.
- **B2 #87 ĐẦY ĐỦ = 363 spike** (đầu 14:38:53Z, cuối 16:07:47Z, load1max 11,92; theo boot #265: 89 / #266: 274; theo giờ 14:89/15:234/16:40; top chrome 184, MainThread 48, hatch 36, ffmpeg 35, WebKitWebProces 35, python3 14, apt-get 6, dpkg 4, ffprobe 1, sum 363, ps-top 0). Theo cửa DECODE-277: S1 23, G1 12 (apt-get 6/dpkg 4/hatch 2), D1a 131; W1-277: attempt1 0, attempt2 0. GATE-SUPPRESSED đợt 277: 0 poll (tổng 143).
- **Live #95 ĐẦY ĐỦ = KHÔNG ĐẠT** (121 mẫu, maxavail 3.077.588 = 48,92% GUARD, 0 chạm GUARD; **tổng 10.395 + 121 = 10.516**). **Birefnet 277 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot #267 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 17:38:10Z gate CLEAR (trước DECODE), relaunch **0 @17:38:12Z**, mid **0 @18:16:15Z** (epoch mid 18:03:10Z rơi trong DECODE-278 nên wait_gate defer 13×, first-blocked 18:03:13Z, gate-clear 18:16:13Z sau GO 18:15:29Z — 0 probe ghi trong cửa), close **0 @18:18:22Z** (headroom 30.000 cả ba, ceiling 64.256; driver done 18:18:22Z, trước FREEZE ~19:35:51Z).
- Neo giữ nguyên: **#266 = 0 (3/3) ĐÃ ĐÓNG**, **#265 = 1/3 UNDETERMINED**, #263 = 0 (3/3) ĐÃ ĐÓNG. Set 0 (3/3) thêm #267 (parent xác nhận).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275/276/277 — lần này lại bắt được lỗi adapt trước khi launch, xem §9).

## §6. DECODE-278 — T9 0 file ghi tay trong cửa
- Cửa theo P3-278/T4-278: S1 [17:44:08Z, 17:46:04Z], G1 [17:46:04Z, 17:47:07Z], D1a [17:47:07Z, 18:15:29Z], **GO 18:15:29Z**, không reboot. Marker-watch T9: PRESENT đầu poll 17:44:10Z, CLEAR sau GO.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 17:37–17:38Z, START-278.txt + full277.out 17:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng, T4-278 xếp early-rate278.log là caveat daemon), cờ SAMPLER278-ON 17:56:56Z (thiết bị đo, như SAMPLER277-ON caveat 0 F ở (n)-277). Driver-267 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL277 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-278 — 0 cửa, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE không mở lần nào (marker-watch T9 0 poll PRESENT W1; T4-278: yên #142 0 attempt, gate0 không đạt suốt đợt, poller thoát 19:12:36Z).
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 143; T9 0 lần ghi tay trong W1 (không có cửa; LIMITS viết sau khi T4 chốt). Chuỗi 0-vi-phạm thuộc parent/T4 phán (T4 đề xuất GIỮ 1 vì 0 cửa).

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 17:32:23Z | #266 79f32260 → #267 e5d35a51 | #266: 8.487 s (15:10:56Z → 17:32:23Z) | 208 s trước đợt mở; lan 277 đã dừng từ 16:41Z nên không mất mẫu do reboot này trong W278 |
- Kernel giữ 7.0.0-56-generic xuyên suốt. Số thứ tự reboot/boot theo T2-278 (#86, #267), parent phán THẬT/KHÔNG. Không reboot trong đợt tính tới snapshot 19:16Z (boot_id kiểm trực tiếp không đổi). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt `gate_clear` hai đối số bị bắt TRƯỚC launch (không phải F):** chèn đường round277-t4 vào driver bằng python replace tạo dòng `[ ! -e "$H/round277-t4/W1-ACTIVE" "$H/round276-t4/W1-ACTIVE" ]` đúng mẫu lỗi §9-275/276/277, đồng thời blocking_marker thiếu round277-t4; T9 chạy thử hàm thật sau adapt, `gate_clear=FALSE` + `binary operator expected` lộ lỗi, sửa cả hai chỗ, test lại `gate_clear=TRUE` mới launch. 0 probe chạy trên bản lỗi, 0 file ghi sai.
- **(2) Lan 277 dừng 16:41Z trên #266 không rõ nguyên nhân** — không phải việc T9-277 (lane đã nộp trước FREEZE 277, lan dừng sau khi nộp) nhưng hệ quả FULL 277 mù ~33,8% ghi rõ ở §4; đợt 278 T9 kiểm ps lúc mở và relaunch ngay. Đề xuất parent cân nhắc cơ chế canh lan (watchdog) nếu lan dừng giữa đời boot tái diễn.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-279
- **FULL 278** với cửa W278 = [17:35:51Z, 20:35:51Z): RAM-min/B2 #88/live #96 (base live 10.516); đầu mù 139 s; snapshot LIVE 19:16Z: RAM-min main 349.080/live 347.080 (n=98/98), B2 293; W1-278 0 cửa 0 suppressed mới.
- **ENOSPC boot #267 = 0 (3/3) ĐÃ ĐÓNG; #266 = 0 (3/3) ĐÃ ĐÓNG; #265 = 1/3 UNDETERMINED.** Boot mới ở 279 cần driver mới khi gate CLEAR.
- **Daemon lan 278 đang chạy trên boot #267** (5 daemon; driver-267 đã done, watcher đã xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt (bài học lan dừng 16:41Z đợt 277).
- **Sampler v2 279: MỘT watcher duy nhất** (T9 sở hữu như 275/276/277/278; P3 không chạy watcher riêng — phối hợp giữ nguyên).
- CEILbal 277 0/0 trên mẫu quan sát; bal #265 chạm 98,53% tại giây reboot #85 — E-247/pin thuộc T5 phán (T5-278: pin #265/#266 KĐDK FINAL, E-247 GIỮ 24).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND278_T9_LIMITS.md` — viết sau GO + sau W1 chốt 0 cửa, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round278-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-278 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
