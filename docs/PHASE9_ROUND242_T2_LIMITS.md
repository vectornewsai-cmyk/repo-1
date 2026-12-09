# [2026-12-06T04:02:43.211Z] GATE242 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND242_T2_LIMITS.md (t2-242-limits-reboot) (waits=0, final re-check clean)
# T2-242 — (m) / ENOSPC / blind / EPERM / hole / evidence

**Đợt:** 242 = đợt thứ 50 thực chạy theo hướng mới, Editing Core — nested clips phase 3 + playFalse fix hướng (A) + P2 đo lại baseline audio. Mở lượt cron 09:35 +07 06/12/2026 (02:35:51Z) trên boot #194 (reboot #193→#194 lúc 01:37:48Z, lần thứ 13 liên tiếp); hạn cờ ~05:00Z, hạn cứng 05:35:51Z 06/12 (12:35:51 +07).
**Boot:** mở trên #194 (btime 1796521068 = 01:37:48Z 06/12/2026, boot_id `de6cc120-d853-483f-a8d5-50a5f5f49377`); **reboot #194→#195 lúc 03:36:19Z, GIỮA ĐỢT 242, KHÔNG lên kế hoạch, lần thứ 14 liên tiếp** — #194 sống 7.111 s; boot #195 btime 1796528179 = 03:36:19Z, boot_id `9356c9d6-e889-43c5-960d-18417592343e` (xác minh trực tiếp /proc + journalctl; journal CHỈ CÓ #195 — journal #194 ĐÃ MẤT). Reboot giết m56-242 + hole-recheck242 đang chạy và dọn sạch /tmp (xem §13) — cả hai đã chạy lại trên #195 và xong trước khi nộp cờ.
**Nguồn quyết (parent, §14.2-241 — ĐỌC TRỰC TIẾP):** aggregate-241 73.372 B / `30bba8a5` (parent đóng 09:25 +07 06/12, ĐỢT SẠCH #25, 17 bullet (a)–(q), (q) parent-241 = 17). (m) n sau (d)-241: 94/111. ENOSPC #192 FINAL = UNDETERMINED (chuỗi 95→96, tập 40→41, liên tiếp 30→31). DECODE chuỗi 44→46 sau 241 (2 vi phạm F-241-P1-1, F-241-T56-9 LIGHT). **KHÔNG dùng MEMORY.md / AGENTS.md làm nguồn quyết.**
**KHÔNG PUSH. KHÔNG ghi file repo trong cửa DECODE-MEASURING** (kiểm 6 marker trước mỗi lần ghi — xem §12).

## §0. Verdict — TẤT CẢ LÀ ĐỀ XUẤT, parent quyết FINAL

- **(m) #193 FINAL = 1 — ĐỀ XUẤT.** 3 legs 41.430/41.484/41.517 ms, eids 13576/13577/13578, run 7b70952e SUCCEEDED; cửa sổ [btime #193, btime #194] chỉ có đúng 1 event requeue (eid 13576). n 94/111 → **95/112** nếu chấp nhận.
- **(m) #194 FINAL = 1 — ĐỀ XUẤT (T7-242 bàn giao — KHÔNG có trong brief gốc, xem §2).** 3 legs 50.565/50.637/50.691 ms, eids 13597/13598/13599; cửa sổ [btime #194, btime #195] nay ĐÃ ĐÓNG vì reboot #195 — kiểm lại toàn cửa sổ: chỉ có đúng 1 event requeue (eid 13597). n → **96/113** nếu chấp nhận cả hai.
- **ENOSPC #193 FINAL = UNDETERMINED — ĐỀ XUẤT** (đuôi mù 1.368 s > tiền lệ #187 1.212 s; journal #193 đã mất). Chuỗi 96→97, tập 41→42, liên tiếp 31→32 nếu chấp nhận.
- **ENOSPC #194 FINAL = UNDETERMINED — ĐỀ XUẤT** (đuôi mù 639 s; quan sát cuối 93 @03:25:40Z (T56-242); ~+9 sự kiện chưa quan sát được; journal #194 đã mất cùng reboot). Chuỗi 97→98, tập 42→43, liên tiếp 32→33 nếu chấp nhận cả hai.
- **Blind #81 ĐỨNG** — không có jump witness thật (R max 1.344 s MỞ, S max 3.235 s MỞ, T max 627 s ĐÓNG, U max 43.248 s MỞ; #64–#86 = 0; #87–#106-B = 0; #107-B→#170 = 1 toàn từ log false-witness đã biết của T8-235).
- **EPERM #157: sóng TẮT, lần thứ 21 liên tiếp** (probe ok=2 fail=0; sweep 193 file, 8 hit, 0 "sóng EPERM vẫn bật").
- **Hole #37: KHÔNG CÓ LỖ MỚI** (chỉ H-U26 NEW=74 — debroot gstreamer đã biết, giống hệt đợt 241).
- **(m) #56 attempt 81: +0 (lần thứ 20 liên tiếp, đợt 62–81), TOTAL GIỮ 222, STILL CONDITIONAL.**
- **Evidence #104: 0/6** (41-list 0/41, 349-list 0/349, NEW missing từ 227: 0).
- **Reboot #194→#195 03:36:19Z, lần thứ 14 liên tiếp** — giết m56/hole đang chạy, dọn /tmp; ENOSPC #194 nay chốt được FINAL (cửa sổ đã đóng) và (m) #194 FINAL cũng chốt được.
- **Gate T2-242: 0 vi phạm.** 2 cửa DECODE trong đợt (P3 smoke ≈02:49:30–02:53:04Z; P3 driver longA 02:54:30–03:26:06Z); mọi lần ghi của T2 đều gate-check; 2 lần chạy ABORT đúng luật (merged, m56) thay vì ghi trong cửa. T56-242 tự báo 1 vi phạm nhẹ F-242-T56-9 (poll1 trong cửa DECODE — xem §11). T2 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (theo lệ T7-242).

## §1. (m) #193 FINAL = 1 — ĐỀ XUẤT (xác minh độc lập qua muse.db, 02:38–02:45Z 06/12)

- 3 legs: **41.430 / 41.484 / 41.517 ms**, eids **13576** (`requeued_after_restart` @23:37:15.429877Z) / **13577** (`dispatched` @23:37:15.484Z) / **13578** (`reattached_after_restart` @23:37:15.517Z). Cùng cấu trúc triple với #187/#189/#192 (13472/13473/13474; 13552/13553/13554).
- Run `7b70952e-4908-458b-8f04-61dc7f44c295`: sched 1796513751 (23:35:51Z); dispatched eid 13575 @23:35:51.091Z = **43 s TRƯỚC btime #193** (1796513794 = 23:36:34Z — mốc đã đính chính ở (q)-241, T01-241 đúng); status **SUCCEEDED**, finished 1796523956 = **02:25:56Z 06/12**; boot_gen nay `cron_boot_7cca352e…` (viết lại sau requeue #194). Event-based: dispatched trước btime + requeue triple sau btime + finished sau btime — đủ 3 chân.
- Chỉ có **đúng 1** event `requeued_after_restart` trong [btime #193, btime #194] là eid 13576 (kiểm toàn cửa sổ qua muse.db).
- **n 94/111 → 95/112 nếu parent chấp nhận.**

## §2. (m) #194 FINAL = 1 — ĐỀ XUẤT (T7-242 bàn giao) + (m) #195 thô → T2-243

- **(m) #194 — T7-242 §8 bàn giao rõ:** "T2-242 có thể chốt FINAL cả #193 lẫn #194", "T2 QUYẾT". Tiền lệ: T2-241 đã chốt #192 FINAL theo bàn giao của T7-241 dù brief không liệt kê. Xác minh độc lập qua muse.db:
  - 3 legs: **50.565 / 50.637 / 50.691 ms**, eids **13597** (`requeued_after_restart` @01:38:38.565Z) / **13598** (`dispatched`) / **13599** (`reattached_after_restart`); requeue = btime #194 +50 s. Chỉ có đúng 1 event requeue trong [btime #194, btime #195] là eid 13597 — **kiểm lại toàn cửa sổ SAU KHI reboot #195 đóng cửa sổ** (03:41Z): row_count = 1, chính eid 13597.
  - Cùng run 7b70952e (lần requeue thứ 2 sau reboot #194), finished SUCCEEDED sau btime #194. Envelope giống hệt #187/#189/#192/#193.
  - Caveat đã hết: #194 nay ĐÃ CHẾT (reboot 03:36:19Z) nên cửa sổ đóng hoàn toàn — không còn "mở đầu" như lúc kiểm lần đầu 02:45Z.
  - **n → 96/113 nếu parent chấp nhận cả #193 + #194.**
- **(m) #195 thô (→ T2-243 chốt FINAL):** run `e3573788` (CA #74, T7-242) requeue trên #195: legs **50.466 / 50.530 / 50.583 ms**, eids **13621** (`requeued_after_restart` @03:37:09.464079Z, "daemon startup recovery") / **13622** (`dispatched` @03:37:09.530846Z) / **13623** (`reattached_after_restart` @03:37:09.583256Z, "execute turn already complete (model-output evidence)"); dispatched gốc eid 13611 @02:35:51.090548Z. Requeue = btime #195 +50 s. Run chưa kết thúc lúc T2-242 kiểm — T2-243 xác minh finished/SUCCEEDED trước khi chốt FINAL.

## §3. ENOSPC #193/#194 FINAL = UNDETERMINED (cả hai) — ĐỀ XUẤT + #195 thô

- **#193:** quan sát cuối — T2-241 journal live 65 @00:51:33Z; T9-241 driver.out 72/72/73 @01:00:08/28/48Z; T56-241 85 @01:15:00Z (entry mới nhất 01:14:35Z; không tìm thấy raw count log trên đĩa — nohup.log của T56-241 rỗng — nhưng tốc độ ~0,85–0,89/phút đồng thuận cả 3 luồng). Đuôi mù: **1.368 s** theo T56 (01:15:00Z → btime #194 01:37:48Z) hoặc 2.220 s theo T9. Cả hai đều vượt tiền lệ #187 (1.212 s → UNDETERMINED). Journal #193 đã mất cùng reboot (`journalctl --list-boots` chỉ còn #194 rồi #195). **FINAL = UNDETERMINED. Chuỗi 96→97, tập 41→42, liên tiếp 31→32.**
- **#194:** quan sát chéo — T9-241 1 @01:40:29Z → 19 @02:00:10Z; T9-242 driver open-242 54 @02:40:41Z; T56-242 57 @02:44:32Z → **93 @03:25:40Z** (poll1, log byte-identical poll0); T2-242 live 53 @02:39:18Z, 54 @02:40:21Z, **77 @03:07:29Z**. Tốc độ ~0,85–0,91/phút, đồng thuận; đầu 01:39:50Z = btime +2m02s; toàn `home-assistant-ensure.service`, lỗi inotify watch cgroup "No space left on device"; headroom 0. **Quan sát cuối chéo-luồng: 93 @03:25:40Z (T56-242 — muộn hơn quan sát của T2 18 phút).** Đuôi mù 03:25:40Z → btime #195 03:36:19Z = **639 s**; tốc độ 0,88/phút → ~+9 sự kiện chưa quan sát được, P(0 sự kiện) ≈ e^(−9,4) ≈ 8×10⁻⁵ — số 93 chắc chắn thiếu, KHÔNG thể chốt số tuyệt đối. T56-242 tự ghi rõ "93 là số cuối quan sát được, không tự cộng thêm. Số thô, không tự cộng vào chuỗi" — đồng thuận fail-closed. Journal #194 đã mất cùng reboot. **FINAL = UNDETERMINED. Chuỗi 97→98, tập 42→43, liên tiếp 32→33.**
- **#195 thô (→ T2-243 chốt FINAL):** 1 @03:38:11Z (btime +112 s, entry đầu journal mới) → 4 @03:41:41Z → 9 @03:48:13Z → 14 @03:52:55Z → **20 @03:59:39Z** (đếm lại lúc nộp cờ). Tốc độ ~0,8–0,9/phút, cùng pattern home-assistant-ensure.service.

## §4. Blind #81 — gen (B1 = 2026-12-06T02:47:50Z = 1796525270, cửa sổ 1.265.552 s)

- Counts: repo-1 **15.068** (+42 so với 15.026); hidden_files **42.839** (+725 so với 42.114); outside **43.413** (−20 so với 43.433); tmp **88** (−571 so với 659 — reboot dọn /tmp); fifthscope 30 (was 33). Find stderr 1 dòng (`.stagged-uploads` Permission denied, lành tính).
- Merged second-marks **29.224** (+291 so với 28.933). Gaps **KHÔNG ĐỔI**: R max **1.344 s MỞ**; S max **3.235 s MỞ**; T max **627 s ĐÓNG**; U max **43.248 s MỞ**. U: 28.812 marks, head +9 s, tail mark cuối 02:47:49Z (1 s trước B1).
- Gen chạy ngoài cửa DECODE #1 (ghi outside.txt chờ 1×60 s, sạch 02:53:54Z).

## §5. Blind #81 — content (UNION-A / UNION-B)

- R UNION-A 12, S 647, T 356, **U UNION-A 49.119** (+544 so với 48.575); R UNION-B 13, S UNION-B 648, **U UNION-B 49.205** (+544 so với 48.661).
- replay-watch: 230:272, 232:70, 233:142, 234:159, 235:45, 236:37, 237:93, **238/239 MISSING**, 240:16 (live), 241:6 (live), **242:12 (live)**; ram-sampler: 230:125, 232:82, 233:67, 234:65, 235:79, 236:111, 237:137, **238/239 MISSING**, 240:171 (live), 241:43 (live), **242:8 (live)**. SYS vẫn dừng ở #103.
- Content chạy sau khi cửa DECODE #2 gỡ (~03:28Z) — lần chạy đầu ABORT exit 2 sau 15 waits (0 byte), chạy lại rc=0.

## §6. Blind #81 — sessions + re-walk B1-241

- **Live B1-242: 402 exec-logs** trong cửa sổ (was 460, −58), **19 skipped** (was 23, −4). Jump witness **#64–#86 tất cả = 0**. R/S/T exec-logs 0/0/0; U 402. U-tail outside 40 trong 19 phút cuối (was 921 đợt 241 — burst đã qua). 0 exec-log có content ts trong R union max gap / U file max gap.
- **Re-walk B1-241 (chạy lại logic sessions.py với B1-241, 03:32Z): 359/13** so với live của T2-241 là 460/23 (**−101/−10**). Lớn hơn drift các đợt trước (T2-241: −4/−2) — nguyên nhân: B1-241 cố định giữa đợt (00:28:08Z) trong khi đợt 241 chạy nặng tới 02:24Z; các exec nền dài (render/harness/sampler) có proc-log mtime chốt sau khi cửa sổ đóng nên rời khỏi cửa sổ; cộng thêm script 242 loại trừ đúng dir T2-241 (7c1305cb, 4 log — §13) mà script 241 bỏ sót do bug MY_AGENT_DIR. Kiểm chéo raw bằng find trực tiếp: 394 log mtime trong [B0, B1-241] (359 + 13 skipped + 22 loại trừ dir = 394, khớp). **Re-walk jump witness #64–#86 tất cả = 0** (23/23 dòng = 0) — verdict không đổi.
- File re-walk: `sessions-rewalk241.log` (2.362 B stdout + 217 B gate header). File live: `sessions-242.txt` (402/19, tái tạo sau re-walk để tránh ghi đè).

## §7. Blind #81 — witness

- **#87–#106-B tất cả = 0**; #106-B/#107-A = 0; **#107-B/#108-A → #170 tất cả = 1, TOÀN BỘ từ cùng một log false-witness đã biết** `proc_83c1437384d2.log` (T8-235, agent `081ebd4a-9dea-457f-a727-b488d27b25fa`, 3.226 B, mtime 07:27:05Z 05/12). B-list vẫn dừng ở B170 (boot #172–#194 ngoài phủ — giới hạn đứng).
- **Blind #81 ĐỨNG** — không có jump witness thật.

## §8. EPERM #157 — sóng TẮT, lần thứ 21 liên tiếp

- Probe #157 chạy 02:47:04Z, boot de6cc120, **ok=2 fail=0** (log `eperm-probe-v2.log`, heartbeat n=157).
- Sweep #157: cửa sổ [2026-12-06T00:27:59Z, 2026-12-06T02:47:04Z], epochs [1796516879, 1796525224]; 193 file `*.log` trong cửa sổ; 4 file có hit, 8 occurrence, **0 "sóng EPERM vẫn bật"** (toàn hit là "sóng EPERM đã tắt" hoặc "Operation not permitted" trích trong log sweep đợt trước). Sweep log ghi sau 1 lần chờ gate (DECODE #1 mở).
- **Sóng TẮT, lần thứ 21 liên tiếp** (#136–#146 + #148–#157; #147 skip, sweep-covered).

## §9. Hole #37 — KHÔNG CÓ LỖ MỚI (chỉ H-U26 đã biết, giống hệt đợt 241)

- Whole-tree find: **123.500 file** mtime trong union range (find stderr 1 dòng: `.stagged-uploads` Permission denied, lành tính). Known merged marks 21.111 s (lists đợt 222); known #88? base 557 s (lists T2-157 + holerecheck).
- Tất cả các lỗ **NEW=0**, trừ **H-U26 NEW=74** — toàn bộ 74 là file `tmp-q6r3-debroot/.../gstreamer-1.0/libgst*.so` mtime đồng loạt 2026-11-27T18:55:00.000Z (giải nén debroot hàng loạt đã biết — **giống hệt H-U26 đợt 241**: inside=74 float-trap=0 NEW=74, cùng 74 file). KHÔNG phải lỗ mù mới.
- Các trap còn lại đều là float-trap đã biết (H-S3 1, H-U2 1, H-U3 10, H-U9 1, H-U11 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3, H-U23 1, H-E1-88 323 — toàn file đã có trong merged lists).
- Chạy lại sau reboot: lần chạy 03:43Z ghi nhầm stdout đè lên file list /tmp (bug launch — gate-write `--out` trỏ đúng đường dẫn script tự ghi; xem §13) → chạy lại đúng cách 03:54Z (stdout → `hole-recheck37.log` 9.879 B; list → `/tmp/holerecheck242-all.txt` **18.014.568 B, md5 `39b211bb…`**, 123.489 dòng) → copy byte-identical vào `round242-t2/holerecheck242-all.txt` (md5 khớp, gate-check trước khi copy).
- **Hole #37: KHÔNG CÓ LỖ MỚI.**

## §10. (m) #56 attempt 81 — +0 (lần thứ 20 liên tiếp, đợt 62–81), TOTAL GIỮ 222, STILL CONDITIONAL

- Kiểm DB qua muse.db (~02:44Z 06/12), kiểu cột xác minh lại từ table docs trước (khớp bản ghi ADDENDUM 79/80). **18 W-counts TẤT CẢ = 0** (15 UNION ALL + 3 resume_projection; W = [1795203200, 1795203217] = 19:33:20–19:33:37Z 20/11/2026).
- Totals (so với T2-241): thread_actions 11.079 → **11.141** (+62); message_threads 1.023 → **981** (−42 purge/compaction); spaces.user_state 4 (=); embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox 4.531 → **4.628** (+97); **token_usage 0 rows, min/max NULL** (wipe #2 vẫn đứng — check #16, KHÔNG có bằng chứng wipe #3); agent_message_token_usage 2.547 → **2.579** (+32); resume_projection 78.563 → **79.308** (+745); shell.user_state 5 (=).
- **Attempt 81: +0 (lần thứ 20 liên tiếp, đợt 62–81), TOTAL GIỮ 222, STILL CONDITIONAL.** ADDENDUM 81 đã append vào m56-242.py 03:59Z (gate-check, AST OK sau append).

## §11. Evidence #104 — 0/6

- **0/6**: 41-list present 0 / MISSING 41; 349-list present 0 / MISSING 349; NEW missing từ 227: 0; #100 survivor `proc_34889a901a7e` vẫn missing. File output `evidence-check242-{349,missing,newmissing,41missing}.txt` (md5 khớp file đợt 241 cho 349/missing).

## §12. Đối chiếu chéo (T01 / T5 / T7 / T56 — đọc LIMITS trên đĩa)

- **T01-242 đã nộp:** boot #194 survey 12/12; **cell KHỎE (lần đầu kể từ #189)** — provisioning 200 package 01:38–01:45Z (libgstreamer, plugins, libwebkitgtk); marker đề xuất 130 → 131; GAP §169 append 02:44Z (1.722.760 B / `09cc6649` → 1.745.240 B / `8e0c1d64`); chưa có reboot mới trong 242 lúc ~02:45Z (nay đã có #195 — xem §13).
- **T7-242 đã nộp (đọc toàn bộ LIMITS):** **CA #73 KHÔNG TÍNH** (SUCCEEDED, cf-cuối 9 s < 60; sensitive — cf chưa viết lại 10.205/10.121/2.838 s, đều ≥60; sensitive chain 6 → 7, dài nhất từ trước; SUCCEEDED chain 3 → 4; họ CA giữ 53 = 29S/16T/8F; **F-218 total 23 → 24, chain 3 → 4**; (c2) giữ 4 — 7b70952e claimed = finished − 9 s, ngoài khoảng 5..8 s, parent quyết có mở rộng không); **CA #74 = run e3573788 → T7-243**; **OUTAGE: không mới cả hai cửa sổ, tổng GIỮ 19** (cửa sổ 241 gap max 1.799.939 s; 242 sơ bộ gap max 362.956 s); (m) thô #194 50.565/50.637/50.691 ms; #193 FINAL-eligible; ledger chỉ 4 event requeue trong [1796469992, 1796524551]; a0227141 pruned; run 268 vẫn không có row; DR vẫn TẮT. Appendix242: 155 check, 0 FAIL. T7 quan sát DECODE #1 02:49:36Z → đóng 02:51:29–02:53:31Z; lần ghi LIMITS đầu ~02:50Z bị gate chặn đúng luật. **T7-242 §8 bàn giao (m) #194 FINAL cho T2-242** (xem §2).
- **T5-242 đã nộp:** Replay #194 = **ĐẦY ĐỦ (172/172 EXACT, tập == #167, khe trong-lúc-cài max 33 s) — ĐỀ XUẤT**; Replay #193 = **KHÔNG CHẠY (0/172, không repair) — ĐỀ XUẤT** (146 poll watcher-241, tất cả 2 dòng; poll cuối boot+121m27s, muộn hơn kỷ lục trigger 74 phút). Caveat: T5 đóng cờ TRƯỚC reboot #195 (#194 "VẪN SỐNG lúc T5 đóng cờ") — verdict bao phủ tới 02:45:34Z; replay #194 xong 01:45:36Z nên reboot không đổi verdict.
- **T56-242 đã nộp (đọc toàn bộ LIMITS):** POSTBOOT #194 = **PASS (2/3 poll chính thức, byte-identical — poll thứ 3 không thể chạy do reboot; parent có thể hạ xuống UNDETERMINED nếu yêu cầu đủ 3 poll)**; POSTBOOT #193 = FAIL (nền); watcher-242 2 kiếp (pid 213801 trên #194, START 02:42:03Z, chết cùng reboot 03:36:19Z; pid 3062 trên #195, START 03:40:33Z, đang chạy); **ENOSPC #194 thô 93 @03:25:40Z** — quan sát cuối chéo-luồng, T2 dùng làm mốc đuôi (§3); ENOSPC #195 thô 2 @03:39Z; prune 111: xóa 1 file, queue 59 → 58, tồn đọng GIỮ 32; STALE GIỮ 15; **F-242-T56-9 LIGHT VIOLATION tự báo** (poll1 03:25:40Z trong cửa DECODE longA, 26 s trước GO; log bằng chứng trong thư mục riêng; poll0/poll1 byte-identical nên verdict không ảnh hưởng); DR vẫn tắt (F-233-T56-5 giữ mở); marker đề xuất 130 → 131. **Reboot #194→#195 03:36:19Z lần thứ 14** — T56 xác minh độc lập (boot_id + btime + journal chỉ #195; #194 sống 7.111 s; F-242-T56-2).
- **P1/P2/P3/P4-242 đã nộp** (P2: file LIMITS có, CHƯA có `.done` lúc 04:01Z — xem §13.1). T4/T8/T9-242 chưa nộp lúc T2 kiểm lần cuối 04:01Z (xem §15).

## §13. Gate W1/DECODE + reboot #195 + provenance/adapt

- **DECODE đợt 242 — 2 cửa (theo T56-242 §1 + driver-242.log, chính xác hơn quan sát của T2):** cửa 1 (P3 smoke) ≈02:49:30–02:53:04Z; cửa 2 (P3 driver longA) **02:54:30–03:26:06Z** (31m36s; driver-242.log: "02:54:30 MARKER DECODE-MEASURING DAT" → "03:26:06 MARKER DECODE-MEASURING GO" — cả dòng thường + trap). T2 quan sát cửa 2 gỡ ~03:28Z (gate-check xác nhận VẮNG — phân biệt giờ gỡ file với giờ parent xác nhận VẮNG, lệ (o)-240/(q)-241).
- **Gate T2-242: 0 vi phạm.** Mọi lần ghi đều kiểm đủ 6 marker ngay trước `open()` (W1 ×3 + DECODE ×3). ABORT đúng luật: merged attempt-1 ABORT exit 2 sau 15 waits × 60 s (0 byte); m56 attempt-1 ABORT 03:15:57Z sau 15 waits (0 byte); hole attempt-1 fail nhanh (blind242-b1.txt chưa có — gen chưa xong) + gate-write ghi log header-only 204 B (ghi đè khi chạy lại). Gen outside.txt chờ 1×60 s (cửa 1); sweep EPERM chờ 1×60 s (cửa 1). T2 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **W1: 0 vi phạm, chuỗi 0.** Không quan sát cửa W1 nào trong đợt.
- **Reboot #194→#195 03:36:19Z (lần thứ 14 liên tiếp, GIỮA đợt 242):** phát hiện 03:41:41Z — uptime -s = 03:36:19, boot_id mới `9356c9d6-…`, journal chỉ #195. Giết: m56-242.py (find đang chạy, chưa ghi log), hole-recheck242.py (chưa ghi /tmp), shell launcher đầu (pid 224133), nohup log /tmp (m56-nohup3, hole37-nohup3, fix242.py, b1-242.bak — /tmp dọn sạch). KHÔNG mất: mọi file trong round242-t2 (hidden_files, trên đĩa) — blind242-b1.txt md5 `6c014c5c` xác minh khớp backup; blind242-*.txt, sessions-242.txt, evidence, sweep đều nguyên. m56 + hole chạy lại 03:43Z (pid 6666/6667, đúng thư mục sau khi sửa bug launch — xem dưới); hole phải chạy lại lần 2 lúc ~03:55Z do bug (e) dưới, xong 03:54Z — cả hai xong trước nộp cờ. T9-242 cũng relaunch daemon trên #195 (nohup2 03:38–03:39Z); T56-242 watcher kiếp 2 pid 3062 (START 03:40:33Z).
- **Bug adapt đợt này (đã sửa, ghi để T2-243 khỏi lặp lại):**
  - (a) **MY_AGENT_DIR (bug T2-241 §13):** script 241 ghi `_240 = 3e23bd2e-…` (nhầm nhãn `_241`) và THIẾU `_241 = 7c1305cb-…` (dir thật của T2-241, 4 exec-log) trong exclusion. Script 242 sửa: `_240 = 3e23bd2e-692c-49b6-b533-eb5b9f484eef`, `_241 = 7c1305cb-3e23-46d3-a5f7-bca1eee838be`, `_242 = 4a2fd43c-e839-4459-b4c6-1b27afc8d514` (session này); thêm exclusion-loop check cho _240 và _242. Marker tuple tích lũy cả `round241-t2`/`m-check241` và `round242-t2`/`m-check242`.
  - (b) **Bug launch `cd DIR && nohup … &`:** background cả chuỗi `cd &&`, nên các nohup sau chạy ở /home/hatch và fail (`can't open file '/home/hatch/gate-write-242.py'`). Sửa: đặt `cd` TRONG mỗi `sh -c`. Lần chạy lại sau reboot dùng đúng dạng này (pid 6661/6662 → 6666/6667).
  - (c) **Tên file witness:** script là `witness242.py`, KHÔNG phải `blind242-witness.py` (lần chạy vòng đầu fail file-not-found).
  - (d) **Re-walk B1-241 drift −101/−10** (xem §6) — không phải lỗi đếm; B1 cố định giữa đợt + exec nền dài chốt mtime muộn.
  - (e) **Bug launch hole: gate-write `--out` trỏ đúng đường dẫn script tự ghi.** Lần chạy lại 03:43Z dùng `--out /tmp/holerecheck242-all.txt` — trùng đường dẫn hole-recheck242.py tự ghi list (dòng 229) — gate-write ghi stdout (summary 9.809 B) ĐÈ lên list 123.500 file. Sửa: chạy lại với `--out round242-t2/hole-recheck37.log`, list giữ nguyên ở /tmp; copy byte-identical bằng gate-check + `cp` (KHÔNG dùng gate-write --stdin — nó prepend 213 B gate header, làm lệch md5; đã gặp và sửa 03:59Z).
- **Provenance:** mọi số (m)/ENOSPC trong LIMITS này do T2-242 xác minh độc lập qua muse.db / journalctl / log trên đĩa trong chính lượt này; §12.3/§14.2 aggregate KHÔNG thuộc phạm vi T2. Không có pre-fill nào liên quan tới LIMITS T2 (T2 tự viết toàn bộ).

## §13.1. Ảnh hưởng reboot #194→#195 — kiểm trực tiếp (T2-242, 04:01:56Z, theo thông báo reboot của parent)

- **Xác minh trực tiếp lúc 04:01:56Z:** boot vẫn #195 (uptime -s 03:36:19, boot_id `9356c9d6-…`), journal CHỈ CÓ #195 (first entry 03:36:36Z), cả 6 marker W1/DECODE VẮNG, LIMITS T2 md5 `cf367762…` KHÔNG ĐỔI, mọi bằng chứng T2 trong `round242-t2/` md5 khớp §14 (d168e90a / 9778184a / 78631567 / 1da5d599 / 1871f744 / aa1f28ed / 39b211bb / 1c4c627b / 23316c52 / 72bc2a2e / 6b4bfa0e). **Bằng chứng đã flush của T2 còn nguyên.**
- **T2 (tự kiểm):** gián đoạn — m56 find + hole find đang chạy (chưa ghi output); /tmp dọn sạch (fix242.py, b1-242.bak, nohup log). Còn nguyên — mọi file `round242-t2/` (md5 xác minh 2 lần: 03:59Z + 04:01:56Z). Khôi phục — m56 + hole chạy lại, xong 03:54Z; LIMITS nộp 04:00–04:01Z.
- **T56 (LIMITS T56-242 + kiểm trực tiếp):** gián đoạn — watcher pid 213801 chết cùng reboot; sleep chờ poll2 bị SIGTERM; khoảng không-watcher 4m14s (03:36:19–03:40:33Z). Còn nguyên — watcher restart pid 3062 (xác minh đang chạy 04:01Z); POSTBOOT #194 PASS trên 2/3 poll (poll2 không thể chạy — parent có thể hạ UNDETERMINED).
- **T9 (nhật ký ngày + kiểm trực tiếp):** gián đoạn — cả 4 daemon chết (sampler 212660, live 212760, b2watch 212762, driver 212971); khe mẫu main 139 s / live 146 s; **journal #194 MẤT** → đuôi ENOSPC #194 không quan sát được sau 03:25:40Z (xem §3). Còn nguyên — log sampler/driver trong hidden_files; daemon relaunch 03:38:44–03:39:02Z (sampler 1985, live 2077, b2watch 2079, driver 2146 — xác minh đang chạy 04:01Z; driver.out + ram-sampler.log cập nhật tới 04:00–04:01Z, ENOSPC #195 = 20); pin #194 tính từ log HỢP NHẤT 2 daemon (117 mẫu/sampler).
- **P4 (LIMITS P4-242 + phụ lục §17):** gián đoạn — vite attempt1 bị reboot giết; /tmp draft LIMITS mất (viết lại từ đĩa). Còn nguyên — playFalse/J/N11b xong trước 03:25:07Z (không bị gián đoạn); batch DONE 03:40:18Z (attempt2 OK); marker DECODE đã gỡ 03:26:06Z, kiểm 03:57Z cả 6 đường absent.
- **P3 (LIMITS P3-242):** gián đoạn — chỉ khâu viết LIMITS (đo + analysis xong trước reboot). Còn nguyên — toàn bộ số đo; DECODE marker không bị ảnh hưởng.
- **P2 (LIMITS P2-242, đọc trực tiếp):** gián đoạn — kfvol run-2 lần thử 1 thất bại (vite không lên, JSON rỗng 03:36:33–03:36:51Z, đúng cửa tắt máy reboot); /tmp bị xóa (watcher log volkey run 1 mất file — nội dung đã ghi trong output exec, §7). Còn nguyên — không mất số đo nào trong hidden_files; run 2 phán xét là lần chạy lại sau reboot (ĐẠT); số đo chia hai boot (#194: pan/render/volkey/kfvol-run1; #195: kfvol-run2/postfix/test). Lưu ý: P2-242 LIMITS có file nhưng CHƯA có `.done` lúc 04:01Z (T2 chỉ ghi nhận, không phán).
- **T8 (kiểm trực tiếp, chưa nộp cờ):** đang chạy lại trên #195 — run-webkit-242t8.sh pid 7401, vite pid 18678, l10-scratch cập nhật 03:48/03:56Z. Mức gián đoạn với O8/harness chờ báo cáo của T8 — T2 không phán thay.
- **T4 (chưa nộp cờ):** T2 không phán về ảnh hưởng — chờ LIMITS T4.
- **P1/T5/T7/T01 (nộp trước reboot):** không ảnh hưởng tới cờ đã nộp (T5: Replay #194 xong 01:45:36Z, verdict bao phủ tới 02:45:34Z — reboot không đổi).
- **(m)/ENOSPC (xem §2–§3):** reboot ĐÓNG cửa sổ #194 → (m) #194 FINAL và ENOSPC #194 FINAL mới chốt được; đồng thời làm mất journal #194 (volatile) → đuôi ENOSPC 639 s không quan sát được. CA #74 (run e3573788) requeue trên #195 — legs ghi ở §2.

## §14. Self-check — files + baseline

- Baseline kiểm lại trước khi nộp cờ (03:59Z): agg-241 `30bba8a5` (73.372 B) KHỚP (parent đóng); GAP `8e0c1d64` (1.745.240 B) — đổi do T01-242 append §169 lúc 02:44Z (§12), KHÔNG phải sửa trái phép. Không có file aggregate/GAP/MEMORY.md/build-loop-log nào bị T2-242 sửa.
- (m) #193/#194/#195: số legs/eids/run ID/giờ giấc kiểm trực tiếp từ muse.db (scheduler.events) — không qua trung gian; cửa sổ #194 kiểm lại toàn bộ SAU reboot #195 (chỉ 1 requeue).
- Blind/EPERM/hole/m56/evidence: mọi script chạy qua gate wrapper (trừ 2 lần copy byte-identical có gate-check riêng — xem §13(e)); mọi output có md5/size dưới đây; m56 file-based diff vs m56-241.log: 0 dòng file-list.
- ENOSPC #195 đếm lại lúc đóng cờ: 20 @03:59:39Z (tăng đều ~0,8–0,9/phút, khớp chuỗi trước đó). Boot hiện tại vẫn #195 (9356c9d6) lúc nộp cờ — chưa có reboot #196.
- Files trong `round242-t2/`: blind242-b1.txt (B1 02:47:50Z), blind242-{repo-1,hidden_files,outside,tmp,fifthscope,gen-out}.txt, blind242-merged.log (md5 `d168e90a`, 13.049 B), blind242-content.log (md5 `9778184a`, 32.384 B), blind242-sessions.log (md5 `78631567`, 2.573 B), sessions-242.txt (md5 `1c4c627b`, 580 B), sessions-rewalk241.log (md5 `c4ee5dfa`, 2.579 B), blind242-witness.log (md5 `1da5d599`, 15.463 B), eperm-sweep157.log (md5 `23316c52`, 1.233 B), hole-recheck37.log (md5 `aa1f28ed`, 9.879 B), holerecheck242-all.txt (md5 `39b211bb`, 18.014.568 B), evidence-check242-{349,missing}.txt (md5 `72bc2a2e`, 34.202 B), evidence-check242-newmissing.txt (md5 `68b329da`, 1 B), evidence-check242-41missing.txt (md5 `6b4bfa0e`, 4.018 B), m56-242.log (md5 `1871f744`, 51.622 B), m56-242.py (56.050 B, ADDENDUM 81, AST OK).
- LIMITS này: size/md5 ghi trong báo cáo nộp cờ cho parent (sau khi ghi xong).

## §15. Handoff → T2-243

- **(m) #195 FINAL** (thô §2: e3573788, legs 50.466/50.530/50.583 ms, eids 13621/13622/13623) — xác minh finished/SUCCEEDED + toàn cửa sổ [btime #195, btime #196] trước khi chốt. Nếu parent chấp nhận #193 + #194 ở đợt này, n vào đợt 243 là 96/113.
- **ENOSPC #195 FINAL** (thô §3 — đếm lại lúc nộp cờ 243; journal #195 còn nguyên nếu chưa reboot; fail-closed nếu đuôi mù).
- **Blind #82 / EPERM #158 / hole #38 / (m) #56 attempt 82 / evidence #105** — theo đúng phương pháp các đợt trước; adapt script 242 → 243 (fix (a)–(c) §13 đã có sẵn trong script 242; nhớ: B1-242 = 2026-12-06T02:47:50Z, blind242-*.txt làm baseline so sánh).
- **Chéo:** POSTBOOT #195 → T56-243 (poll0 sơ bộ FAIL @boot+4m18s, replay đang chạy — T56-242); CA #74 = run e3573788 → T7-243; Replay #193/#194 + pin FINAL → T5-242/T9-242 (đã nộp — parent quyết ở agg-242); marker 130 → 131 → parent quyết.
- **Cẩn thận reboot:** 14 reboot liên tiếp, 2 đợt liên tiếp reboot giữa đợt (#193→#194 giữa 241, #194→#195 giữa 242) — mọi lần chạy dài (m56/hole) nên nohup + kiểm tra lại sau khi chạy; /tmp KHÔNG tin được qua reboot (draft + nohup log để trong hidden_files, không để /tmp).
