# [2026-12-06T00:55:25.339Z] GATE241 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND241_T2_LIMITS.md (t2-241-limits) (waits=0, final re-check clean)
# PHASE9_ROUND241_T2_LIMITS.md — T2-241 ((m) / ENOSPC / blind / EPERM / hole / evidence)

T2-241. Đợt 241 (đợt thứ 49 thực chạy theo hướng mới). Mở lượt cron 06:35 +07 06/12/2026.
Hạn cờ ~02:00Z, hạn cứng 02:35:51Z 06/12/2026. Cờ nộp ~00:56Z 06/12 — TRƯỚC hạn cờ.
Boot #193 (btime 1796513794 = 23:36:34Z 05/12, boot_id 08813499-8b50-4d93-9c66-53719ca7cbf2).
Reboot #192→#193 KHÔNG lên kế hoạch, lần thứ 12 liên tiếp. #192 sống 7.321 s; #191 sống 4.134 s.

Nền lúc T2-241 làm việc: agg-240 bản parent ĐÓNG trong main chat lượt 06:37 +07 06/12 —
85.735 B / `f22e49f2`, 325 dòng, 17 bullet (a)–(q); ĐỢT SẠCH #24; tổng điền sẵn GIỮ 38;
chuỗi khớp parent-240 = 15. GAP lúc đầu lượt 1.707.830 B / `74420718`; T01-241 append §168
lúc 00:48Z 06/12 (gate CLEAR) → GAP nay 1.722.760 B / `09cc6649` (xem §11).

## §0. Verdict

- **(m) #189 FINAL = 1** (§1 — envelope §3.3 agg-240, 3 legs, run duy nhất).
- **(m) #190 FINAL = RỖNG; (m) #191 FINAL = RỖNG** (§2 — 0 requeue-class trong toàn cửa sổ).
- **(m) #192 FINAL = 1** (§3 — T7-241 §8 giao cho T2-241 chốt; T2-241 xác minh độc lập
  cùng 3 legs; brief không liệt kê nhưng (m)-thô owner giao rõ — parent quyết).
- **(m) #193 THÔ 41,430 / 41,484 / 41,517 ms** (§3 — run 7b70952e còn chạy; T2-242 chốt FINAL).
- **ENOSPC #192 FINAL = UNDETERMINED (đề xuất)** (§4 — đuôi mù 2.192 s, journal mất theo reboot).
- **Blind #80 ĐỨNG** (§5–§6 — không có witness nhảy thật; #107-B→#170 = 1 đều là false witness
  đã biết). **EPERM #156: sóng TẮT, lần thứ 20 liên tiếp** (§7). **Hole #36: 0 lỗ mới thật** (§8).
- **(m) #56 attempt 80: +0 (lần thứ 19 liên tiếp), TỔNG GIỮ 222, STILL CONDITIONAL** (§9).
- **Evidence #103 = 0/6** (§10 — 41-list 0/41, 349-list 0/349, NEW missing 0, #100 survivor vẫn mất).
- **Gate round 241: 0 vi phạm** (§12 — 2 lần abort attempt-1 là abort sạch 0 byte, KHÔNG phải vi phạm).
- **(q) chain:** parent-240 = 15; T10-241 = 16; parent-241 = 17 (dự kiến).

## §1. (m) #189 FINAL = 1

Chốt theo envelope §3.3 agg-240 (T10-240 ghi "(m) #189 FINAL (= 1 theo envelope §3.3 —
T2-241 chốt)"). T2-241 đọc muse.db trực tiếp (scheduler.events + scheduler.job_runs).

- 3 legs requeue: **43,046 / 43,108 / 43,171 ms**, eids **13472 / 13473 / 13474**,
  @13:26:25.046/.108/.171Z (btime #189 13:25:42Z + 43,046/43,108/43,171 ms). Spread 125 ms.
- Run duy nhất: **8bdc2bf4-4576-4476-899f-70087e82053e** — sched 1796470551 (11:35:51Z,
  dispatched 6.591 s TRƯỚC btime #189); started_at_utc 1796477185 (VIẾT LẠI về giây
  requeue — tiền lệ T7-241 §8: cột started/finished KHÔNG dùng được để phán "nằm ngang");
  finished 1796481368 (15:36:08Z, 10.714 s TRƯỚC btime #190); status **timeout**;
  claimed 1796481351; boot_gen `cron_boot_ae60ed9e23e140a68688262274c7a163`.
- Toàn cửa sổ [btime #189 13:25:42Z, btime #190 17:34:42Z] có đúng **17 rows** (2 requeue-class
  + 15 dispatched); chỉ 3 legs trên thuộc 8bdc2bf4. Không run nào khác requeue trong cửa sổ.
- Envelope giống hệt #187 FINAL = 1 (legs +47 s, 1 run duy nhất, dispatched trước btime,
  finished trước btime kế): **(m) #189 FINAL = 1**.
- Hệ quả n (nếu parent chấp nhận): n 92/109 (sau #187=1 ở (d)-240) → **93/110**.
  #190/#191 RỖNG không làm đổi n; #192=1 (§3) → 94/111.

## §2. (m) #190 FINAL = RỖNG; (m) #191 FINAL = RỖNG

Xác minh lại TOÀN cửa sổ (không chỉ +600 s) qua muse.db trực tiếp — khớp độc lập với T7-240
(sơ bộ) và T7-241 §8 (xác nhận lại).

- **#190:** 0 event requeued_after_restart trong [btime #190 17:34:42Z, btime #191 20:25:39Z].
  Run 4b8f96db finished 15:23:46Z TRƯỚC btime #190; run 7d25f2d2 sched 17:35:51Z
  SAU btime #190. Không run nào nằm ngang #190. **FINAL = RỖNG.**
- **#191:** 0 event requeued_after_restart trong [btime #191 20:25:39Z, btime #192 21:34:33Z].
  Run 7d25f2d2 finished 17:43:24Z TRƯỚC btime #191; run fd0e55a1 sched 20:35:51Z
  SAU btime #191. Không run nào nằm ngang #191. **FINAL = RỖNG.**
- T7-241 §8 xác nhận độc lập cả hai (cùng giờ giấc, cùng kết luận). (m) #188 RỖNG FINAL
  cũng được T7-241 xác nhận lần 3 — đã chốt ở (d)-240, không nhắc lại ở đây.

## §3. (m) #192 FINAL = 1 (T7-241 giao); (m) #193 THÔ

### (m) #192 FINAL = 1

- 3 legs requeue: **51,405 / 51,455 / 51,496 ms**, eids **13552 / 13553 / 13554**,
  @21:35:24.404746/.454976/.49562Z (btime #192 21:34:33Z + 51,405/51,455/51,496 ms).
  Spread 91 ms. **CHẬM NHẤT đợt gần đây** (so #186: +46,728 s; #187: +47,496 s; #189: +43,046 s).
- Run duy nhất: **fd0e55a1-38cc-420c-8f63-7d4b3b00a075** — sched 1796502951 (20:35:51Z,
  dispatched 3.522 s TRƯỚC btime #192); started_at_utc 1796506524 (viết lại về giây requeue);
  finished 1796513125 (23:25:25Z, 669 s TRƯỚC btime #193); status **succeeded**;
  claimed 1796513119; boot_gen `cron_boot_4a7d9a7f309d4079a9b9cb2e43390e0b`.
- Chỉ run fd0e55a1 requeue trong [btime #192, btime #193]. T7-241 kiểm ledger toàn cục
  [1796469992, 1796514400]: chỉ có 3 event requeued_after_restart (eid 13472 #189,
  13552 #192, 13576 #193) — leg #192 duy nhất, không nhầm run. T2-241 xác minh độc lập
  cùng 3 legs (eids + giờ giấc khớp từng ms).
- Căn cứ giao: T7-241 §8 ghi rõ "→ T2-241 chốt FINAL #192" + phương pháp event
  (dispatched trước btime + requeue sau btime + finished sau btime — fd0e55a1 NẰM NGANG
  reboot #192 theo EVENT). Brief T2-241 không liệt kê (m) #192 FINAL (chỉ ghi ENOSPC #192
  thô) — T2-241 chốt vì envelope đã đầy đủ và (m)-thô owner giao rõ; **parent quyết**,
  nếu parent muốn giữ cho T2-242 thì đây là đề xuất đã xác minh xong.
- Hệ quả n (nếu parent chấp nhận cả #189 + #192): n 92/109 → 93/110 → **94/111**.

### (m) #193 THÔ — T2-242 chốt FINAL

- 3 legs requeue (T7-241 §8, T2-241 ghi lại — chưa xác minh độc lập từng eid):
  **41,430 / 41,484 / 41,517 ms**, eids **13576 / 13577 / 13578**,
  @23:37:15.430/.484/.517Z (btime #193 23:36:34Z + 41,430/41,484/41,517 ms).
  **NHANH NHẤT từ trước đến nay** (phá kỷ lục cũ #189: +43,046 s).
- Run **7b70952e-4908-458b-8f04-61dc7f44c295** — sched 1796513751 (23:35:51Z, dispatched
  43 s TRƯỚC btime #193); started_at_utc 1796513835 (viết lại về giây requeue);
  finished NULL, status **running** (T2-241 kiểm muse.db 00:55Z); claimed 1796513751;
  boot_gen `cron_boot_9e0c9ae4008849b581e877b4e18bd84c`. Run còn chạy → T2-242 chốt FINAL
  khi run kết thúc. CA #73 = run này (T7-241 §3) — T7-242 phán.

## §4. ENOSPC

### #193 thô live (boot hiện tại)

- Đếm journal (`journalctl -b 0`, chỉ còn #193, idx 0 — journal các boot trước ĐÃ XOAY MẤT):
  **8 @23:46:43Z → 25 @00:06:53Z → 33 @00:15:48Z → 37 @00:20:02Z → 44 @00:27:53Z
  → 61 @00:47:47Z → 65 @00:51:33Z.** Tất cả `home-assistant-ensure.service`,
  cadence ~70 s, dòng đầu 23:38:27Z = btime +113 s, tốc độ ~0,89/phút.
- Headroom **0** (probe /tmp riêng của T2 dừng ở 0, errno 28), trần 63.737.
  Journal entry đầu 23:36:51Z (btime +17 s).
- Phạm vi journal còn đọc được: CHỈ boot #193 (23:36:51Z–nay). Journal #192 trở về trước
  đã mất theo reboot — ENOSPC #192 chỉ còn nguồn driver.out của T9-240 (xem dưới).

### #192 thô (từ T9-240 driver.out — journal đã mất)

- **1 @21:38:59Z → 9 @22:00:20Z → 9 @23:00:02Z** (0 tăng trưởng trong 60 phút cuối).
- Đuôi mù 23:00:02Z → 23:36:34Z = **2.192 s** không có quan sát ENOSPC nào trên #192.
- Đề xuất: **ENOSPC #192 FINAL = UNDETERMINED** (parent quyết) — chuỗi 95 → 96,
  tập 40 → 41, liên tiếp 30 → 31 (nếu parent chấp nhận). Không đủ bằng chứng để chốt
  FINAL theo hướng nào (tiền lệ #187: đuôi mù 1.212 s đã đủ để parent hạ xuống
  UNDETERMINED; đuôi #192 dài gấp 1,8 lần).

### #190/#191 FINAL — theo parent §14.2-240(e)

- Parent đã phán: **ENOSPC #188–#191 = UNDETERMINED** (chuỗi 91 → 95, tập 36 → 40,
  liên tiếp 26 → 30, #162–#191). T2-241 ghi theo parent, không đề xuất lại.

## §5. Blind #80

- Scripts thích ứng round240-t2 → round241-t2 (sed 240→241 + sửa đích danh qua /tmp/fix241.py;
  AST OK cả 12; gate selftest A/B/C PASS).
- **Attempt 1 ABORT SẠCH:** gen (bắt đầu 23:48:00Z) ABORT exit 2 — DECODE còn tồn tại sau
  15 lần chờ; probe #156 attempt 1 ABORT exit 2 lúc 00:06:09Z sau 15 lần chờ (DECODE tồn tại
  từ 23:50:48Z). 0 byte ghi cả hai — hành vi gate ĐÚNG, KHÔNG phải vi phạm (§12).
- DECODE gỡ (vòng chờ của T2 ghi nhận): **00:27:39Z** (chờ 22 phút). Xem §13 về chênh lệch
  với mốc 00:36:40Z trong ghi chú của parent.
- Gen chạy lại DONE: **B1 = 2026-12-06T00:28:08Z (1796516888)**, cửa sổ 1.257.170 s.
  repo-1 **15.026** (+31 so 14.995); hidden_files **42.114** (+502); outside **43.433** (+2.768);
  tmp **659** (−46, reboot dọn /tmp); fifthscope 33. Find stderr 1 dòng
  (`.stagged-uploads` Permission denied, lành tính). Mọi gate check waits=0.
- Merged: second-marks **28.933** (+389 so 28.544). Gaps KHÔNG ĐỔI:
  R max **1.344 s OPEN**; S max **3.235 s OPEN**; T max **627 s CLOSED**; U max **43.248 s OPEN**.
  U: 28.521 marks, head +9 s, tail mark cuối 00:28:07Z (1 s trước B1).
  `blind241-merged.log` md5 `056ba22e`, 12.971 B.
- Content: R UNION-A 12, S 647, T 356, **U UNION-A 48.575** (+560 so 48.015);
  R UNION-B 13, S UNION-B 648, **U UNION-B 48.661** (+560).
  replay-watch: 230:272, 232:70, 233:142, 234:159, 235:45, 236:37, 237:93,
  **238/239 MISSING**, 240:16 (live), 241:6 (live).
  ram-sampler: 230:125, 232:82, 233:67, 234:65, 235:79, 236:111, 237:137,
  **238/239 MISSING**, 240:171 (live), 241:43 (live). SYS vẫn dừng ở #103.
  `blind241-content.log` md5 `05e9c787`, 32.199 B.
  (Lưu ý kỹ thuật: fix script chạy 3 lần làm double-insert 2 entry 240 trong content.py;
  đã dedup và chạy lại — số UNION giống hệt, xác nhận ngữ nghĩa tập.)

## §6. Sessions + witness — Blind #80 ĐỨNG

- Sessions: **460 exec-logs** trong cửa sổ (was 393, +67), **23 skipped** marker logs
  (was 19, +4). Jump witness **#64–#86 đều = 0**. R/S/T exec-logs 0/0/0; U 460.
  U-tail outside 921 trong 19 phút cuối (burst đợt 241).
  `blind241-sessions.log` md5 `a3ab1ce5`, 2.493 B.
- Re-walk (logic sessions.py chính xác, sửa sau 2 lần thử lỗi — lần 1 đọc `fh.read()` trong
  generator nên chỉ kiểm marker đầu; lần 2 thiếu filter `"exec-logs" in dp`):
  B1-240: **389/19** (sessions-240 ghi 393/19; skipped khớp chính xác; count −4 = drift
  mtime live-log, hiện tượng đã biết); B1-241: **458/23** (sessions.py 460/23; skipped
  khớp chính xác; count −2, cùng drift).
- Witness: **#87–#106-B đều = 0** (20 mục); **#107-B/#108-A → #170 đều = 1** (64 mục),
  TẤT CẢ từ cùng một log FALSE WITNESS đã biết `proc_83c1437384d2.log` (T8-235,
  agent `081ebd4a-9dea-457f-a727-b488d27b25fa`, 3.226 B, mtime 07:27:05Z 05/12).
  **Blind #80 ĐỨNG** — không có witness nhảy thật.
  `blind241-witness.log` md5 `7a88e9e8`, 15.384 B. B-list vẫn kết ở B170
  (boot #172–#193 ngoài phủ sóng — giới hạn đứng).

## §7. EPERM #156 — sóng TẮT, lần thứ 20 liên tiếp

- Probe chạy **00:27:59Z**, boot 08813499 (#193), **ok=2 fail=0**, gate clear waits=0.
  Heartbeat n=156.
- Sweep #156: cửa sổ [2026-12-05T21:29:46Z, 2026-12-06T00:27:59Z],
  epochs [1796506186, 1796516879]; 263 file `*.log`; 2 file có hit, 9 occurrence,
  **0 "sóng EPERM vẫn bật"**: `round240-t2/eperm-sweep155.log` (3× OpNotPerm +
  3× "sóng EPERM đã tắt" — trích kết quả sweep trước) và `round240-t8/o8-240t8.log`
  (3× "sóng tắt"). Không có file dmesg-hit mới (log dmesg của T8-237 có mtime ngoài cửa sổ).
  **Sóng TẮT, lần thứ 20 liên tiếp** (#136–#146 + #148–#156; #147 skipped, sweep-covered).
  `eperm-sweep156.log` 478 B stdout + 124 B header.

## §8. Hole #36 — 0 lỗ mới thật

- Toàn cây **122.946** file trong union range (was 119.183, +3.763). NEW=0 mọi nơi
  trừ H-U26 NEW=74. Find stderr 2 dòng: `vite.lock` missing (MỚI — file đã bị xóa) +
  `.stagged-uploads` permission denied (đứng).
- `holerecheck241-all.txt` copy từ /tmp sau gate check mới 00:43:12Z,
  md5 `e6633c736cadaf145a7bff838734dd92` cả hai bản, 17.926.862 B.
- **74 file NEW đều là libgst** (mtime 2026-11-27T18:55:00.000Z,
  `workspace/tmp-q6r3-debroot` — artefact giải nén deb, giống các đợt 235–240).
- Kiểm lại độc lập (path-diff vs base đợt 157) cho **75, không phải 74** — file thừa 1 là
  `/home/hatch/workspace/memory/reconciliation_attempts/2026-11-27/0ebaa51f15f673e12cad539e293d8bae6860669627d81d57643389b3cf4340ba.json`,
  mtime **2026-11-27T20:36:01Z** (đúng END của range). Script tính NEW theo
  **second-based** (mtime-second chưa từng xuất hiện trong base) nên file này KHÔNG tính
  (giây 20:36:01Z đã có trong base); path-diff tính theo đường dẫn nên đếm thừa 1.
  Phương pháp second-based là lệ đứng từ đợt 157, đợt 240 cũng báo 74 bằng cùng phương pháp.
  **Kết luận: NEW=74, 0 lỗ mới thật.**

## §9. (m) #56 attempt 80 — +0 (lần thứ 19 liên tiếp), TỔNG GIỮ 222, STILL CONDITIONAL

- DB (muse.db, truy vấn ~23:49Z 05/12/2026): **18 W-counts ALL = 0** (15 UNION ALL +
  3 resume_projection; W = [1795203200, 1795203217] = 19:33:20–19:33:37Z 20/11/2026).
- Totals vs đợt 240: thread_actions 11.074 → **11.079** (+5); message_threads 1.021 →
  **1.023** (+2); user_state 4 (=); embedding_models 1 (=); client_rendering 1 (=);
  null_state_seed 1 (=); chat_preferences 1 (=); message_mailbox 4.553 → **4.531**
  (−22 purge/compaction); token_usage **0 rows, min/max NULL** (wipe #2 vẫn tồn tại —
  kiểm lần thứ 15, KHÔNG có bằng chứng wipe #3); agent_message_token_usage 2.543 →
  **2.547** (+4); resume_projection 78.648 → **78.563** (−85 purge/compaction;
  count(*) chạy được đợt này); shell.user_state 5 (=).
- Kiểu cột kiểm lại từ table docs trước khi chạy (như các đợt 73–79, KHỚP TOÀN BỘ).
- File-based (m56-241.py, log `m56-241.log` 51.543 B = 343 dòng, DONE 00:46:52Z):
  (vii) **330 file** mtime trong D (find stderr 0 dòng; DANH SÁCH byte-identical với
  lần 79 — diff vs m56-240.log: 0 dòng file-list, chỉ khác dòng DONE);
  (viii) **0 exec-log** trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker
  neighbourhood trống; max mtime trong D 2026-11-20T20:15:33.130Z (khớp lần 79).
  D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
- ADDENDUM 80 đã append vào m56-241.py (gate-checked, AST OK).
- **Kết luận: attempt 80: +0 (lần thứ 19 liên tiếp, các đợt 62–80), TỔNG GIỮ 222,
  STILL CONDITIONAL.**

## §10. Evidence #103 — 0/6

- Chạy evidence-check241.py qua gate-write-241.py → `evidence-check103.log` (693 B stdout
  + 130 B header) + 4 file output.
- **41-list: present 0; MISSING 41. 349-list: present 0; MISSING 349. NEW missing since
  227: 0. #100 survivor `proc_34889a901a7e` present: False.**
- evidence #103 = **0/6** (không đổi). `evidence-check241-349.txt` md5 `72bc2a2e`
  (= đợt 240); `evidence-check241-41missing.txt` md5 `6b4bfa0e` (= đợt 240);
  `evidence-check241-newmissing.txt` md5 `68b329da`.

## §11. Đối chiếu chéo

### T01-241 (nộp 23:46Z 05/12)

- #193 survey 12/12; #192 reconstruction mạnh; reboot lần thứ 12 liên tiếp;
  ENOSPC #192 thô 1→9→9 — khớp §4.
- **GAP §168 append 00:48Z 06/12 (gate CLEAR):** GAP 1.707.830 B / `74420718` →
  **1.722.760 B / `09cc6649`** (+14.930 B). T2-241 đọc §168: ghi đợt 240 + parent đóng +
  bàn giao sang 241, nguồn §14.2-240 bản parent THẬT — KHÔNG có narrative giả.
  §168 mục (5) xác nhận lỗi dòng 48 của T7-240 (xem dưới) — T2-241 dùng làm bằng chứng
  cho lỗi tương tự của T7-241 §8.

### T5-241 (nộp 00:27Z)

- Replay (đề xuất, parent quyết): **#188 FULL** (172/172 EXACT); **#189 FULL** (caveat:
  không có bản đóng băng dpkg.log #189 — tập cài KHÔNG xác minh được chính xác);
  **#190 KHÔNG CÓ DỮ LIỆU** (0 quan sát); **#191 FULL** (172/172 EXACT);
  **#192 REPLAY KHÔNG CHẠY** (0/172, không repair; caveat: đuôi mù 5.861 s —
  parent có thể hạ xuống KHÔNG ĐỦ DỮ KIỆN theo chuẩn fail-closed).
- **#187: T5-241 ghi "parent CHƯA quyết (§14.2-240 vẫn trống lúc T5 đóng cờ)" — LỖI THỜI
  lúc T2-241 đọc:** parent đã đóng (f)-240 trong main chat lượt 06:37 +07 06/12:
  **#187 = KHÔNG ĐỦ DỮ KIỆN** (hạ từ đề xuất T5, đuôi mù 1.212 s, tiền lệ #174) →
  **chuỗi FULL GIỮ 3**. Điều kiện (i) của T5-241 không áp dụng; nếu parent chấp nhận
  #188/#189 FULL thì chuỗi mới bắt đầu #188=4 → #189=5, #190 không verdict được
  (bỏ qua như #174 hay đứt — parent quyết), #191 FULL tiếp tục. Chuỗi repair toàn cục GIỮ 12.
- Pin: **#191 KHÔNG GHIM** (đề xuất FINAL — T5 đếm độc lập KHỚP 105/105 với T9-240);
  **#189 KHÔNG XÁC ĐỊNH ĐƯỢC** (FINAL — đuôi mù 12.800/12.490 s, tái ghim 117/307 s,
  chỉ 15,3% đời #189 được quan sát; T5-241 đếm lại khớp toàn bộ T9-240 + T5-240);
  **#192 SƠ BỘ KHÔNG XÁC ĐỊNH ĐƯỢC** (đuôi mù 47 s off40, tái ghim 3 s, mẫu cuối 99,68% CEIL).
- E-247 trên #192: 3 lần chạm CEIL rời rạc — parent (f)-240 đã phán KHÔNG tính là lần
  ghìm thứ 6; **E-247 VẪN MỞ**. T5-241 §4b chỉ là quan sát, không phán lại.

### T7-241 (nộp 00:33Z)

- **CA #72 KHÔNG TÍNH (đề xuất — NHẠY):** run fd0e55a1 SUCCEEDED, cf-cuối 6 s
  (chuỗi nhạy 5 → 6 — dài nhất). **CA #73 = run 7b70952e (run này) — CHƯA PHÁN** (T7-242 phán).
- **OUTAGE: KHÔNG CÓ MỚI trong cả 2 cửa sổ** (đợt 240: gap max 1.800,040 s = nhịp danh nghĩa;
  đợt 241 sơ bộ: gap max 1.799,919 s). **Tổng outage GIỮ 19.**
- **F-218: tổng 22 → 23; chuỗi liên tiếp 2 → 3** (fd0e55a1 là trường hợp thứ 23).
- (m) thô #192/#193 + phương pháp event (§3) — T2-241 xác minh độc lập khớp từng ms.
- **LỖI HỒ SƠ (T7-241 §8):** ghi "(m) #187 THÔ … T2-241 chốt FINAL #187" — **SAI**,
  cùng mẫu lỗi với T7-240 dòng 48 (GAP §168 mục (5) đã xác nhận: T2-240 chốt FINAL
  #187/#188 tại (d)-240; parent chấp nhận, n 91/108 → 92/109). T7-241 lặp lại lỗi này;
  không ảnh hưởng verdict của T2-241 (T2-241 KHÔNG chốt lại #187).

### Pin189 — đối chiếu chéo T9-240 (§10 agg-240)

- Chạy lại `t9-240-pin189.py` → output **byte-IDENTICAL** với `t9-240-pin189.out`
  (UNION n=135, 0 CEIL, maxbal 6.028.572 = 93,56% CEIL, quan sát cuối 14:06:32Z T8).
  Số của T9-240 được xác nhận. Output đối chiếu lưu tại `/tmp/pin189-recheck241.txt`.
  Nguồn: `round237-t9/ram-sampler-FROZEN.log` (main), `round237-t9/autotrigger-live/round237-t9/ram-sampler-FROZEN.log`
  (live), `repo-1/hidden_files/round237-t8/smoke/ram-237t8-webkit-bootf81f02ed.log` (T8, n=67).

### Các luồng khác

- P1/P2/P3/P4/T4/T56/T8/T9 **chưa nộp** lúc T2-241 đóng cờ (~00:56Z). P3-241 vẫn đang
  phân tích lúc 00:38–00:39Z (r2p241-out.txt 00:38:44Z, flush-pool241-out.txt 00:39:19Z).

## §12. Gate + chuỗi DECODE/W1

- **Gate round 241: 0 vi phạm** của T2. Mọi lần ghi đều qua gate241.require_clear()
  kiểm lại cả 6 marker ngay trước open() (W1 ×3: `repo-1/W1-ACTIVE`,
  `hidden_files/W1-ACTIVE`, `hidden_files/round241-t4/W1-ACTIVE`; DECODE ×3:
  `hidden_files/round241-t4/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`,
  `repo-1/hidden_files/DECODE-MEASURING`).
- Attempt-1 gen (23:48:00Z) + probe #156 attempt 1 (00:06:09Z) ABORT exit 2 sau 15 lần chờ
  vì DECODE còn tồn tại — **abort sạch 0 byte, KHÔNG phải vi phạm** (gate hoạt động đúng).
- DECODE window quan sát trong đợt: marker đặt 23:50:48Z (P3-241 đo longA, probe a–d);
  vòng chờ của T2 ghi nhận gỡ **00:27:39Z** (~36,5 phút). Xem §13 về chênh lệch mốc gỡ.
- **Chuỗi DECODE: 44** (sau đợt 240 — F-240-P2-1, F-240-T2-1, F-240-P1-2; parent §14.2-240).
  Đợt 241: T2 0 vi phạm mới (F-240-T2-1 đợt trước là tự báo của T2-240, parent đã xác nhận
  là vi phạm). **Chuỗi W1: 0** (F-240-P1-1 là vi phạm duy nhất đợt 240; đợt 241 T2 0 vi phạm).
- Paths file đợt này KHÔNG mang header gate (rút kinh nghiệm đợt 240 — header 167 B làm
  T10 phải strip và parent loại cả entry T2 khỏi paths/new; parent ADOPTED 13/32/31/28
  thay vì PLAIN 13/32/32/29).

## §13. Reboot / provenance / adapt bugs

- **Boot #193:** btime 1796513794 = 23:36:34Z 05/12, boot_id
  `08813499-8b50-4d93-9c66-53719ca7cbf2`. Reboot #192→#193 KHÔNG lên kế hoạch, lần thứ 12
  liên tiếp. #192 sống 7.321 s (btime 1796506473 = 21:34:33Z, boot_id
  `1dfd773f-9817-4575-93ec-6f84d5c759b1`). #191 sống 4.134 s (ngắn nhất đợt gần đây, T7-241).
- **Chênh lệch mốc gỡ DECODE (CẦN T10/parent đối chiếu với LIMITS P3-241):** vòng chờ của
  T2 ghi nhận marker `hidden_files/DECODE-MEASURING` VẮNG lúc **00:27:39Z** (kiểm mỗi 60 s
  từ 00:06:25Z); ghi chú của parent trong AGENTS.md nói marker gỡ **00:36:40Z** (~46 phút).
  Bằng chứng gate của T2: gen 00:28:07–00:30:08Z + merged/content/sessions/witness
  00:30:25–00:31:40Z đều gate-clear waits=0 trên cả 6 đường dẫn — KHÔNG có lần ghi nào
  của T2 rơi vào cửa sổ DECODE theo góc nhìn của gate. Khả năng: cửa sổ DECODE thứ hai
  00:31–00:36Z (giai đoạn phân tích của P3 — analysis241.log 00:30:20Z) hoặc parent đo
  đường dẫn marker khác. T2-241 KHÔNG tự kết luận; ghi cả hai mốc để đối chiếu.
- **Adapt bug — MY_AGENT_DIR_241 SAI (ghi cho T2-242 sửa):** `MY_AGENT_DIR_241` trong
  blind241-sessions.py giữ **UUID của T2-240 `3e23bd2e-692c-49b6-b533-eb5b9f484eef`**
  (sed đổi tên biến nhưng giữ UUID; đã xác minh: log trong dir đó chứa "blind240"/"round240-t2");
  dir agent thật của T2-241 `7c1305cb-3e23-46d3-a5f7-bca1eee838be` KHÔNG được loại trừ.
  4 exec-log của T2-241 trong cửa sổ (proc_fda571ca8325, proc_53f11a8245e3,
  proc_71e336827a92, proc_acd09401f2a7) đi vào phân tích mà không bị skip — đều không có
  marker, không có nội dung R/S/T-spanning — **0 ảnh hưởng tới verdict** (jump counts = 0
  kể cả khi tính chúng). T2-242 phải đặt MY_AGENT_DIR_242 = session id của chính nó và
  giữ 3e23bd2e làm MY_AGENT_DIR_240.
- **T7-241 §8 lặp lỗi (m) #187** — xem §11 (hồ sơ, không ảnh hưởng verdict).
- **T5-241 §1 về #187 lỗi thời** (parent đã quyết lúc T5 đóng cờ chưa biết) — xem §11.
- **§14.2-234/235 conflict VẪN CHƯA GIẢI QUYẾT** (agg-234/235 mtime vẫn 11:25:17Z/11:25:34Z
  — rewrite #4; không có rewrite #5) — ghi lại từ (n)-240.
- T9-240 daemon vẫn chạy sau khi T9 nộp cờ (sampler pid 5097, live 5175, b2watch 5183) —
  T9-241 diệt trước khi chạy sampler riêng (nợ đứng từ (n)-240).

## §14. Self-check

- Baseline kiểm lại trước khi nộp cờ (00:51Z): agg-240 `f22e49f2` (85.735 B) KHỚP;
  agg-234 `006b7c5d`, agg-235 `bb7c312c`, agg-236 `414df610`, agg-237 `53e243bd` KHỚP;
  GAP `09cc6649` (1.722.760 B) — đổi do T01-241 append §168 lúc 00:48Z (§11), KHÔNG phải
  sửa trái phép. Không có file aggregate/GAP/MEMORY.md/build-loop-log nào bị T2-241 sửa.
- (m) #189/#190/#191/#192: số legs/eids/run ID/giờ giấc kiểm trực tiếp từ muse.db
  (scheduler.events + scheduler.job_runs) — không qua trung gian.
- (m) #193 thô: legs theo T7-241 §8; run 7b70952e kiểm lại từ job_runs (running, finished NULL).
- Blind/EPERM/hole/m56/evidence: mọi script chạy qua gate wrapper; mọi output có md5/size
  ghi trong file này; m56 file-based diff vs m56-240.log: 0 dòng file-list.
- ENOSPC #193 đếm lại lúc đóng cờ: 65 @00:51:33Z (tăng đều ~0,89/phút, khớp chuỗi trước đó).

## §15. Handoff T2-242

1. **(m) #193 FINAL:** run 7b70952e (sched 23:35:51Z, legs thô 41,430/41,484/41,517 ms,
   eids 13576/13577/13578) — chốt FINAL khi run kết thúc; CA #73 = run này (T7-242 phán).
2. **ENOSPC #193:** thô live 65 @00:51:33Z, ~0,89/phút, headroom 0; journal chỉ còn #193.
3. **ENOSPC #192 FINAL:** đề xuất UNDETERMINED (parent quyết ở §14.2-241) — đuôi mù 2.192 s.
4. **Blind #81 / EPERM #157 / hole #37 / (m) #56 attempt 81 / evidence #104** — theo dõi
   như mọi đợt. B1-242 mới; witness B-list vẫn kết ở B170 (giới hạn đứng).
5. **SỬA adapt bug:** MY_AGENT_DIR_242 = session id của T2-242 (đừng copy UUID của T2-241);
   giữ 3e23bd2e làm MY_AGENT_DIR_240 và 7c1305cb-3e23-46d3-a5f7-bca1eee838be làm MY_AGENT_DIR_241.
6. **Đối chiếu mốc gỡ DECODE** với LIMITS P3-241 khi P3 nộp (00:27:39Z theo T2 vs 00:36:40Z
   theo ghi chú parent — §13).
7. **Paths file: KHÔNG header** (lệ từ đợt 241). **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/
   MEMORY.md/build-loop-log.**

## Appendix — scratch files (hidden_files/round241-t2/)

- Scripts: gate241.py, gate-write-241.py, blind241-{gen,merged,content,sessions,witness}.py,
  eperm-probe241.py, eperm-sweep156.py, hole-recheck241.py, m56-241.py (+ ADDENDUM 80),
  evidence-check241.py, t9-240-pin189.py (copy đối chiếu).
- Outputs: blind241-b1.txt, blind241-{repo-1,hidden_files,outside,tmp}.txt,
  blind241-fifthscope.txt, blind241-gen-out.txt, blind241-merged.log (md5 056ba22e),
  blind241-content.log (md5 05e9c787), blind241-sessions.log (md5 a3ab1ce5),
  sessions-241.txt, blind241-witness.log (md5 7a88e9e8), eperm-sweep156.log,
  hole-recheck36.log, holerecheck241-all.txt (md5 e6633c73), evidence-check103.log,
  evidence-check241-{349,missing,newmissing,41missing}.txt, m56-241.log (md5 89725038).
- /tmp: pin189-recheck241.txt (pin189 đối chiếu byte-identical), fix241.py (script sửa adapt),
  holerecheck241-all.txt (bản gốc trước khi copy).
