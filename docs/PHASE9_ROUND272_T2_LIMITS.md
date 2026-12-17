# PHASE9_ROUND272_T2_LIMITS.md — T2 đợt 272: (m) #251/#252/#253/#254/#255 / ENOSPC #253/#254/#255 / OUTAGE cửa 271 + liên-đợt

Đợt 272 mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); hạn cứng 23:35:51Z (06:35:51 +07 11/12); FREEZE ~22:35:51Z. Boot lúc mở đợt: #255 (btime 1796934908 = 20:35:08Z, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`; reboot #74 #254→#255 ~43 giây TRƯỚC khi đợt mở — kiểm trực tiếp `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` lúc 20:40:52Z). Reboot #75 (#255→#256, btime 1796936743 = 21:05:43Z, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad`) TRONG đợt — xem §2/§3/§6. /tmp WIPE #22 sau #75 (đếm trực tiếp 21:08:39Z: 0 item tiền-boot). Nộp 21:40Z, TRƯỚC FREEZE. Neo: aggregate 271 97.514 B / md5 `42193142cb236f03e5805747df0d6cda`, parent §14.2-271 (d)/(e)/(q). (q) parent-271 = 75. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây đều kiểm trực tiếp (`muse.db` + file kit trên đĩa), không phán theo lời lane khác.

## §1. (m) #252 = 1 FINAL + (m) #254 = 1 FINAL (hai triple đã quan sát)

- **(m) #252 = 1 FINAL — triple TỒN TẠI trong `scheduler.events`, kiểm trực tiếp bằng `muse.db`:**
  - eid **14726** `requeued_after_restart`, run `3c285ee6-504b-4a71-a3c5-1cb56877cd2a`, @ **10:30:43.003244Z**, detail `daemon startup recovery`.
  - eid **14727** `dispatched`, cùng run, @ **10:30:43.065491Z**, detail `scheduled`.
  - eid **14728** `reattached_after_restart`, cùng run, @ **10:30:43.102389Z**, detail `execute turn already complete (model-output evidence)`.
  - **Legs (giây kể từ btime #252 = 1796898592 = 10:29:52Z): 51.003 / 51.065 / 51.102** — btime xác minh bằng `date -d @1796898592` (nhãn "10:30:32Z" trong bảng §14.1-271 là lệch đồng hồ — đã đính chính ở (p)(15)-271).
  - **Run:** `3c285ee6-504b-4a71-a3c5-1cb56877cd2a` = run 270 (round-270 worker): sched 1796891751 (08:35:51Z), started 1796898643 (viết lại = btime #252 + 51 s — KHỚP ghi chú T7-271), finished 1796902210 (11:30:10Z), status SUCCEEDED, cf-final 13 s, attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` 99f0747d-f7eb-40d9-9a11-e5ca5cba3df3 NON-NULL (kiểm trực tiếp `scheduler.job_runs`). Triple DUY NHẤT của run 270 (reboot #72 14:31:46Z xảy ra sau khi run xong).
  - **PHÁT HIỆN MỚI: triple này CHƯA ĐƯỢC QUAN SÁT trong đợt 271** (parent (d)-271 chỉ nêu triple #254) — T2-272 tìm ra bằng truy vấn trực tiếp toàn bộ restart-event trong ngày.
- **(m) #254 = 1 FINAL — triple TỒN TẠI, kiểm trực tiếp bằng `muse.db`:**
  - eid **14770** `requeued_after_restart`, run `c96e34e4-6bde-4121-906d-bb2a2d72f9c9`, @ **16:34:36.822763Z**, detail `daemon startup recovery`.
  - eid **14771** `dispatched`, cùng run, @ **16:34:36.895510Z**, detail `scheduled`.
  - eid **14772** `reattached_after_restart`, cùng run, @ **16:34:36.935754Z**, detail `execute turn already complete (model-output evidence)`.
  - **Legs (giây kể từ btime #254 = 1796920434 = 16:33:54Z): 42.823 / 42.896 / 42.936** — **KHỚP TỪNG SỐ với parent (d)-271** (16:34:36.823/36.896/36.936Z, legs ~42,823/42,896/42,936).
  - **Run:** `c96e34e4-6bde-4121-906d-bb2a2d72f9c9` = run 271: sched 1796913351 (14:35:51Z), started 1796920476 (= btime #254 + 42 s, viết lại), finished 1796924031 (17:33:51Z), SUCCEEDED, cf-final 14 s, attempt 1, `timed_out=false`, hist 1042c0e9-17bf-48cb-a83a-049e77fce5b5 NON-NULL (kiểm trực tiếp `scheduler.job_runs`; khớp (h)-271 từng số). Triple DUY NHẤT của run 271.
- **Phán: (m) #252 = 1 FINAL; (m) #254 = 1 FINAL.** Đủ điều kiện FINAL: triple tồn tại, 3 legs, cùng run, terminal SUCCEEDED.

## §2. (m) #251 = 0 FINAL + (m) #253 = 0 FINAL + (m) #255 = 0 FINAL; (m) #256 = 1 QUAN SÁT (CHƯA FINAL)

- **(m) #251 = 0 FINAL — KHÔNG có triple.** Truy vấn toàn bộ `requeued_after_restart` / `reattached_after_restart` trong ngày (00:00–21:00Z) chỉ trả 8 hàng — triple #249/#250/#252/#254, KHÔNG có gì cho #251. Daemon đã im lặng từ trước reboot #70: OUTAGE #27 (heartbeat `succeeded` eid 14700 @05:45:34.105252Z → `reconciled` eid 14701 @08:35:40.144499Z, gap 10.206,039 s — T2-272 tính lại trực tiếp, KHỚP TỪNG SỐ với gap max toàn cục đã ghi); reboot #70 (08:28:21Z) nằm GIỮA khoảng im lặng. Daemon restart 08:35:40Z (`reconciled` 14701 → heartbeat dispatched 14703 @08:35:40.310Z → `succeeded` 14704 @08:35:40.350Z) KHÔNG requeue run nào; eids 14700 → 14701 LIÊN TIẾP (không prune — vắng là thật). Không run nào đang chạy lúc reboot (a683f8d1 `succeeded` 05:16:51Z; cron run 3f94e90c FAILED 05:39:09Z; run 270 dispatched 08:35:51Z — sau restart).
- **(m) #253 = 0 FINAL — KHÔNG có triple** (cùng truy vấn toàn-bộ trên). Daemon im lặng (OUTAGE #29: 12:27:37.815241Z → 14:35:39.979578Z); reboot #72 (14:31:46Z) nằm giữa khoảng im lặng; daemon restart 14:35:39Z (`reconciled` eid 14753 → heartbeat 14754/14755 @14:35:40Z) KHÔNG requeue; eids 14752 → 14753 liên tiếp (đã xác lập ở T2-271/parent). Không run nào đang chạy (8b061543 finished 11:37:08Z; run 271 dispatched 14:35:51Z — sau restart).
- **(m) #255 = 0 FINAL — KHÔNG có triple trong TOÀN BỘ đời #255** (20:35:08Z → 21:05:43Z). Truy vấn restart-event [20:41Z, 21:09Z] chỉ trả triple #256 (sau khi #255 chết); truy vấn [00:00Z, 21:00Z] không có gì sau 16:34:36Z. Daemon restart sau boot #255 lúc 20:35:37Z (`reconciled` eid 14786 → heartbeat dispatched 14789 @20:35:37.465Z → `succeeded` 14790 @20:35:37.503Z) KHÔNG requeue; eids 14785 → 14786 liên tiếp. Không run nào đang chạy lúc reboot #74 (run 271 finished 17:33:51Z; run 272 dispatched 20:35:51Z — sau reboot). Boot #255 ĐÃ CHẾT theo reboot #75 (21:05:43Z) nên bằng chứng đã đầy đủ, không còn thay đổi.
- **(m) #256 = 1 — QUAN SÁT, CHƯA FINAL.** Triple TỒN TẠI: eids **14804/14805/14806**, run `3cd3efbc-2879-4c26-bed7-694bfabc3b35` (run 272), @ **21:06:29.214577 / 21:06:29.320296 / 21:06:29.378562Z**; legs từ btime #256 = 1796936743 = 21:05:43Z: **46.215 / 46.320 / 46.379 s**. Run 272 đang chạy lúc reboot #75 (dispatched 20:35:51Z) → requeue đúng mẫu. CHƯA FINAL vì run 272 chưa terminal (đang chạy) — tiền lệ #254 (quan sát đợt 271, phán đợt 272): T2-273 phán FINAL khi run 272 xong. KHÔNG tính vào n đợt này.
- **n (m): 135/161 → 137/166 (đề xuất).** ĐÍNH CHÍNH projection (d)-271 "n → 136/162": parent giả định chỉ phán #254 (+1/+1); thực tế T2-272 phán 5 case: thêm triple #252 (trước đây chưa quan sát, +1/+1) và 3 số 0 #251/#253/#255 (+0/+3). Parent quyết FINAL ở §14.2-272.
- (m) #243: không mở lại (đã giải quyết ở 270).

## §3. ENOSPC #253 = 0 (3/3) / #254 = NO DATA (0/3) / #255 = 1/3 KHÔNG HOÀN THÀNH

- **ENOSPC #253 = 0 (3/3 điểm — xác nhận parent (e)-271, đọc trực tiếp `hidden_files/round271-t9/driver-253.out` + `headroom-253-log.txt`):**
  - relaunch-271-253 @ **14:44:33Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256.
  - mid-271-253 @ **15:32:38Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256 (DEFERRED 23× vì DECODE gate, first-blocked 15:09:35Z, gate-clear 15:32:35Z).
  - close-271-253 @ **15:33:01Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256.
  - Cả 3 điểm đều `boot=ce8080be` (= boot_id #253). KHỚP T9-271 từng số + từng timestamp.
- **ENOSPC #254 = NO DATA (0/3 điểm — FINAL, boot đã chết).** Bằng chứng 4 hướng:
  1. Không driver nào chạy trên #254: `round271-t9/` chỉ có driver-253 (driver-253 thoát 15:33:01Z, trước reboot #73); không file driver-254 nào tồn tại.
  2. 0 mẫu sampler trên #254 (T9-272 START-272 ghi trực tiếp; lan 271 chết THEO reboot #73, không lan nào trên #254; khe mù 16:33:42Z → 20:45:15Z = 15.093 s).
  3. 0 lần nhắc boot_id `563108a1` trong `round271-t9/` + `round271-t5/` + `round272-t9/` (grep đích danh); các lần nhắc trong toàn cây chỉ là boot_id trong log poll T4 / script T56 / draft T4 / build-gap T01 — KHÔNG file nào chứa "enospc".
  4. `journalctl --list-boots` chỉ có #255 (journal volatile theo boot — không còn journal #254 để đọc hồi tố; `journalctl -b -1` trả 0/0/0 vì không có boot đó, không phải số đo).
  - Đồng thuận độc lập: T9-272 START-272 "ENOSPC #254: KHÔNG CÓ DỮ LIỆU (0/3 điểm — không driver nào chạy trên #254, 0 mẫu sampler trên #254)". Theo đúng tiền lệ #250 (0/3 → NO DATA, không vào set).
- **ENOSPC #255 = 1/3 điểm — KHÔNG HOÀN THÀNH (không phán FINAL).** `round272-t9/driver-255.out` đọc trực tiếp: start 20:45:15Z; relaunch-272-255 @ **20:45:17Z** `boot=a8df2a27 enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256; mid_epoch 1796937015 (~21:10:15Z), close_epoch 1796937915 (~21:25:15Z). Driver BỊ KILL bởi reboot #75 (21:05:43Z) TRƯỚC mid — mid/close không bao giờ chạy trên #255; boot #255 đã chết nên không thể đủ 3/3. Cross-check live `journalctl -b 0` (#255 lúc còn sống, đo 20:4xZ): 0/0/0 cả 3 mẫu. Ghi nhận điểm relaunch = 0; verdict: KHÔNG ĐỦ ĐIỂM (1/3) — không FINAL, không vào set (parent quyết nhãn: NO DATA hay INCOMPLETE). T9-272 chưa có driver-256 (lúc 21:08Z `round272-t9/` chỉ có driver-255.out + script + START-272.txt) — ENOSPC #256 thuộc T9-273 (hoặc T9-272 nếu khởi driver mới).

## §4. OUTAGE — cửa 271 KHÔNG outage; cửa liên-đợt có MỘT outage mới (#30, đề xuất)

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp), cửa quét [14:30:00Z, 20:42:00Z) 10/12 — bao cửa 271 [14:35:51Z, 17:35:51Z) + cửa liên-đợt [17:35:51Z, 20:35:51Z). Ngưỡng gap **1.900 s** (neo (e)-271); liệt kê ngưỡng 1.790 s để thấy nhịp heartbeat. Chứng minh không-prune bằng eid LIÊN TIẾP.
- **Cửa 3h chính của 271: KHÔNG outage.** Gap lớn nhất = **1.799,968 s** (14:45:34.191750Z → 15:15:34.159321Z, eids 14760→14761) < 1.900 s. Các gap >1.790 s khác: 1.799,903 s (16:45:34→17:15:34), 1.799,898 s (15:15:34→15:45:34), 1.799,585 s (15:45:34→16:15:34) — đều là nhịp heartbeat 30 phút bình thường. Xác nhận parent (e)-271 (gap max 1.800 s).
- **Cửa liên-đợt [17:35:51Z, 20:35:51Z): MỘT gap > 1.900 s — OUTAGE #30 (đề xuất, parent đánh số FINAL).**
  - **Gap 10.203,261 s, eids 14785→14786 LIÊN TIẾP.** Từ heartbeat `succeeded` eid 14785 (run `0beaf90e-3a4d-4dec-96fb-c0f5f418d58c`, @17:45:34.128544Z) tới `reconciled` eid 14786 (@20:35:37.389476Z, detail `jobs=27 changed_jobs=4 removed_jobs=0 new_runs=3 released_source_paths=0`).
  - **5 slot heartbeat VẮNG:** 18:15:34, 18:45:34, 19:15:34, 19:45:34, 20:15:34.
  - **Wake-up ở cuối gap:** `reconciled` 20:35:37.389 → heartbeat dispatched eid 14789 @20:35:37.465 (+76 ms) → `succeeded` eid 14790 @20:35:37.503 (+114 ms). Cùng chữ ký wake-up như #28/#29.
  - **Trước gap:** cron run `02af67d7-19d7-4e3e-bf3e-906bdf0800cb` dispatched 17:35:51.066Z, `succeeded` 17:37:54.875Z (lượt 00:35:51 +07 bị bỏ qua, ~124 s — daemon còn sống); heartbeat 17:45:34Z bình thường; rồi im lặng.
  - **Reboot #74 (20:35:08Z) nằm ở CUỐI gap** — chỉ giải thích ~29 s; im lặng bắt đầu 17:45:34Z, ~2h50m TRƯỚC reboot (cùng mẫu #72 trong #29, #70 trong #27).
  - **KHÔNG đếm lại #28/#29** (nằm trong cửa liên-đợt trước [11:35:51Z, 14:35:51Z); `reconciled` kết thúc #29 — eid 14753 @14:35:39.979Z — nằm trước mốc 14:35:51Z nên bị loại bởi bộ lọc `ts >= 14:35:51Z` của truy vấn quét).
  - **Tổng OUTAGE đề xuất: 29 → 30. Gap max toàn cục GIỮ 10.206,039 s (#27)** — gap #30 (10.203,261 s) NGẮN HƠN 2,778 s. T2-272 kiểm chứng lại gap #27 bằng tính trực tiếp (05:45:34.105252Z → 08:35:40.144499Z = 10.206,039 s — khớp từng số với kỷ lục đã ghi; phương pháp quét được cross-validate).
  - **#27 và #30 là cặp song sinh:** cùng ~2h50m, cùng 5 slot heartbeat vắng, cùng kết thúc bằng reboot + `reconciled` wake-up ~11–14 s trước lượt cron tiếp theo. Đây là lần thứ 2 mẫu im lặng ~2h50m xuất hiện (#27 rồi #30; #29 dài 7.682 s là mẫu khác — 4 slot).
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-273):** khoảng im lặng quanh reboot #75: event cuối trước reboot là feed-pulse `succeeded` eid 14803 @20:52:37.469Z; event đầu sau reboot là triple #256 (eid 14804 @21:06:29.214Z); gap 831,745 s (< 1.900 s — không phải outage theo ngưỡng, nhưng là dữ liệu đầu vào cho quét cửa 272). Sau triple #256, tới 21:12:00Z chưa có `reconciled`/heartbeat nào (truy vấn [20:42Z, 21:12Z] chỉ trả 9 hàng).

## §5. Chuỗi / set — đề xuất cho parent (§14.2-272)

- **(m): n 135/161 → 137/166** (đề xuất; #252=1, #254=1, #251=0, #253=0, #255=0; #256 quan sát chưa FINAL, không tính). Đính chính projection (d)-271 (136/162 — giả định chỉ #254).
- **ENOSPC:** #253 = 0 (3/3); #254 = NO DATA (0/3, không vào set); #255 = 1/3 không hoàn thành (không FINAL, không vào set). Nhóm 0 hiện: #249/#251/#252/#253 (+ điểm relaunch #255 = 0 ghi nhận ngoài set); #248 UNDETERMINED; #250/#254 NO DATA ngoài set. Tổng set parent quyết.
- **OUTAGE: tổng 29 → 30** (đề xuất); gap max toàn cục GIỮ 10.206,039 s (#27).
- **(m) #243:** không mở lại.

## §6. F mới + kỷ luật ghi file + reboot #75

- **F-272-T2-n: 0 F mới từ T2-272.**
- **Gate DECODE — T2-272 KHÔNG ghi file nào trong bất kỳ cửa DECODE nào.** Diễn biến gate trong lúc làm việc (ghi rõ để parent kiểm):
  - 20:51:19Z gate CLEAR (chỉ còn leftover round 269).
  - 20:52:22Z cửa DECODE-272 #1 mở (P3-272 driver-272 đặt marker) — T2 phát hiện 20:54:00Z (2 marker mới mtime 20:52:22Z) và DỪNG ghi, chờ bằng vòng chờ chia chunk ≤7 phút (bài học: exec nền dài >~10 phút bị SIGTERM — vòng chờ 50 phút đầu bị kill ở ~10,8 phút).
  - 21:05:43Z reboot #75 (#255→#256) KILL cửa #1 giữa chừng (driver-272 chết lúc "long att1 xong 21:00:51Z", chưa xong toàn bộ; marker mtime 20:55Z thành stale) — vòng chờ của T2 cũng bị SIGTERM theo reboot. /tmp WIPE #22.
  - 21:09:34Z P3-272 restart driver-272 trên boot #256, đặt lại marker (cửa DECODE-272 #2 mở — T2 phát hiện 21:10:12Z, tiếp tục chờ 4 chunk × 7 phút; driver chạy long att1 21:14:39Z → normal-a 21:23:18Z → normal-b 21:28:58Z → normal-c 21:35:20Z).
  - 21:40:09Z driver-272 kết thúc, trap gỡ marker ("MARKER DECODE-MEASURING GO (trap, driver-272 ket thuc/bi kill)") — T2 kiểm CLEAR 21:40:19Z; file LIMITS ghi 21:43:50Z (soạn nội dung ~3,5 phút sau khi kiểm CLEAR); kiểm lại sau khi ghi 21:44:06Z: marker vẫn vắng + driver-272.log không có lần "bat dau" mới — gate giữ CLEAR suốt lúc ghi, không có cửa nào mở xen giữa (bài học F-271-T1-3: kiểm ngay trước khi ghi + kiểm lại sau khi ghi).
  - Leftover duy nhất còn lại: `round269-t4/ckpt-test-269/kit/DECODE-MEASURING` (0 B, mtime 03:32:54Z 10/12 — theo tiền lệ (e)-271 bài học (8): kiểm mtime + tiến trình sống, không hoảng vì tên file).
  - T2 không chạy driver nào, không kill tiến trình nào, không chạy fail-loud (bài học F-270-T8-2: không chạy test chồng driver live — driver-255 của T9-272 và driver-272 của P3-272 đang chạy trong lúc T2 làm việc).
- **Reboot #75 (#255→#256, 21:05:43Z, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad` — kiểm trực tiếp `/proc/stat` + boot_id 21:08:39Z): chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG (parent quyết).** /tmp WIPE #22 (đếm trực tiếp 21:08:39Z: 0 item tiền-boot; /tmp chỉ còn socket 21:06 + node-compile-cache + round272-p1 + tone272, đều tạo sau boot). Reboot #75 kill: vòng chờ T2, driver-255 (trước mid), driver-272 cửa #1, lan 272 mới relaunch 20:45:10–20:45:15Z.
- **Đính chính nhỏ (không phải F):** (1) Bảng §14.1-271 ghi #253 sống "7.668 s" là SAI — đúng 7.328 s (đã đính chính ở (p)(15)-271; T2-272 tính lại: 1796920434−1796913106 = 7.328). (2) Nhãn btime #252 "10:30:32Z" trong bảng là lệch đồng hồ — đúng 10:29:52Z (đã đính chính ở (p)(15)-271; T2-272 xác minh bằng `date -d @1796898592`). (3) Projection (d)-271 "n → 136/162" giả định chỉ #254 — đề xuất thực tế 137/166 (xem §2). (4) Header script `t9-271-driver-253.sh` có copy-paste stale ("Started ~10:32Z", "reboot #71 (#251→#253)" — thực tế start 14:44:29Z, reboot #72 #252→#253); file .out là căn cứ, header không ảnh hưởng số. (5) Nhãn "ms" cho legs trong aggregate là giây kể từ btime (quy ước cũ — giá trị khớp từng số).

## §7. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db`: truy vấn restart-event toàn ngày (00:00–21:00Z); cửa sổ quanh từng btime (#251 [07:40Z, 08:36Z), #252 [10:30Z, 10:31:30Z), #253 [14:31Z, 14:33:30Z), #254 [16:34Z, 16:35:30Z), #255 [20:34Z, 20:45Z), #256 [21:05Z, 21:09Z)); quét gap CTE + `lag()` [14:30Z, 20:42Z); `job_runs` cho 3c285ee6 + c96e34e4; truy vấn quanh reboot #75 [20:42Z, 21:12Z]. Truy vấn 20:41–21:10Z 10/12/2026.
- Đĩa: `round271-t9/driver-253.out` + `headroom-253-log.txt` + `t9-271-driver-253.sh` + `START-271.txt`; `round272-t9/driver-255.out` + `headroom-255-log.txt` + `START-272.txt` (đọc 20:51Z; driver-255.out đọc lại 21:08Z — chỉ có relaunch); `round272-p3/driver-272.log` (đọc 21:08Z + 21:10Z + các chunk chờ).
- Neo: `docs/PHASE9_ROUND271_LIMITS.md` (97.514 B / md5 `42193142cb236f03e5805747df0d6cda`, §14.2 (d)/(e)/(q)); T2-271 LIMITS (12.233 B / `d3ca8e34`).
- Boot kiểm trực tiếp: #255 btime 1796934908, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3` (20:40:52Z); #256 btime 1796936743, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad` (21:08:39Z).
- `journalctl --list-boots` (20:4xZ): chỉ có #255; `-b -1`: không có journal (0/0/0 — không có dữ liệu, không phải số đo); `-b 0` (#255): 0/0/0.
- Tính toán legs/gap bằng python (`datetime`, làm tròn 3 chữ số); btime epoch→UTC xác minh bằng `date -d @...` cho cả 6 boot #250–#256 (#250 04:52:37Z, #251 08:28:21Z, #252 10:29:52Z, #253 14:31:46Z, #254 16:33:54Z, #255 20:35:08Z, #256 21:05:43Z).

Batch stage / Tổng batch: T2-272 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
