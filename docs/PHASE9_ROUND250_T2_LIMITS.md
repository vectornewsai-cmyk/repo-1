# [2026-12-07T12:45:33.647Z] GATE250 clear before write docs/PHASE9_ROUND250_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND250_T2_LIMITS.md — T2-250 ((m)/ENOSPC/evidence)

- Đợt 250 mở 11:35:51Z 07/12/2026 (18:35:51 +07), cron run `3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0` (T2 kiểm muse.db: running, scheduled = started = 1796643351, attempt 1, finished NULL — CA #82 CHƯA PHÁN, T7-250 phán khi run kết thúc). T2-250 nộp cờ lúc ~12:47Z.
- Nguồn: aggregate-249 bản parent thật (124.899 B / md5 `42713c97`, §14.2-249, 17 bullet (a)–(q), ĐỢT SẠCH #32, (q) parent-249 = 33) + `PHASE9_ROUND249_T2_LIMITS.md` (21.412 B / `a12e737d`, 137 dòng).
- Lệ đứng áp dụng: epoch KHÔNG BAO GIỜ gõ tay (mọi epoch từ python/`date -d`, kiểm lại hai lần); (m) dùng btime NGUYÊN /proc/stat; kiểm gate TRƯỚC MỌI lần ghi (6 marker: 3 W1 + 3 DECODE); fail-closed khi không đủ dữ kiện; legs (m) LÀM TRÒN tới ms (tiền lệ #206: 53,736.568 → 53,737 — xem §9, đính chính cách tính của T2).

## §1. (m) #208 = 0 — FINAL (đề xuất); (m) #209 = 1 — FINAL (đề xuất)

- Boot #208: btime NGUYÊN /proc/stat **1796629185 = 07:39:45Z**, boot_id `2f550321-…`; chết 09:57:31Z, sống 8.266 s; reboot #208→#209 lần 28.
- Boot #209: btime NGUYÊN /proc/stat **1796637451 = 09:57:31Z**, boot_id `57e4b5f6-f22d-460b-bbed-e8e319ff3079`; chết 11:31:24Z, sống 5.633 s; reboot #209→#210 lần 29 (4m27s TRƯỚC khi đợt 250 mở).
- Boot #210: btime NGUYÊN **1796643084 = 11:31:24Z**, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508` (T2 kiểm trực tiếp /proc/stat + boot_id lúc adapt 11:41Z; T01/T5/T56/T7/P3-250 đồng thuận).
- muse.db (kiểm độc lập, cửa sổ ĐẦY ĐỦ theo btime nguyên):
  - #208 [07:39:45Z, 09:57:31Z): **0** sự kiện `requeued_after_restart` / `reattached_after_restart` (toàn bộ inventory event trong cửa: dispatched 9, reconciled 9, succeeded 8 — KHÔNG có event hồi phục nào). Không run nào sống qua reboot #208 (truy vấn spanning-run: started < 1796637451 AND (finished NULL OR finished > 1796637451) → 0 dòng; lưu ý caveat started_at bị viết lại sau reboot như (n)-249 (17) — events là nguồn chính, và events cho 0).
  - #209 [09:57:31Z, 11:31:24Z): **2 sự kiện, cùng 1 run** — eid 13927 `requeued_after_restart` @09:58:29.589684Z (detail "daemon startup recovery") + eid 13929 `reattached_after_restart` @09:58:29.800879Z (detail "execute turn already complete (model-output evidence)"), cả hai run `22eb6192-b851-4648-b919-a73bd5d9f79a`, job `vcut-build-loop`. Eid kẹp giữa 13928 = `dispatched` @09:58:29.722911Z (detail "scheduled", cùng run — tái dispatch sau reboot). Toàn bộ inventory event trong cửa: dispatched 5, succeeded 5, reconciled 4, reattached 1, requeued 1 — KHÔNG có event hồi phục loại khác.
  - Legs thô (tính trực tiếp từ eids + btime nguyên 1796637451): **58,589.684 / 58,722.911 / 58,800.879 ms** → LÀM TRÒN: **58,590 / 58,723 / 58,801 ms** (xem §9 — T7-250 khớp từng số, cả giá trị thô lẫn làm tròn).
  - Run 22eb6192: **SUCCEEDED, finished 1796642164 = 11:16:04Z, claimed (worker_claimed_at_utc) 1796642099 = 11:14:59Z → cf 65 s**, started_at_utc 1796637509 = 09:58:29Z (viết lại sau reboot; claimed/scheduled 1796632551 = 08:35:51Z không đổi), attempt 1, timed_out false, gen `cron_boot_22316c8ee5724de0861ac2ce27b38fe6` (boot #209 — gen MỚI, khác gen #208). Worker đổi: worker_agent_id `4da69408-…` ≠ worker_history_agent_id `38a12e9f-…` (đổi CÓ event — khác be881850 đổi KHÔNG event ở đợt 248).
  - Reboot #209→#210 (11:31:24Z): truy vấn spanning-run → 0 dòng — không run nào sống qua reboot này; run mở đợt 250 (3e98bcf4) dispatched sau reboot (11:35:51Z).
- **Đề xuất: (m) #208 = 0 → n (m) GIỮ 105/122; (m) #209 = 1 → n (m) 105/122 → 106/123.** Tiền lệ đếm: #206 có 3 eids cho 1 run fa6949e4 → (m) = 1 (parent (d)-248); #209 có 2 eids + 1 dispatch cho 1 run 22eb6192 → (m) = 1 (đếm theo run, không đếm theo event).
- (m) #210: RỖNG tới nay (T7-250 đồng ý) nhưng boot CÒN SỐNG nên KHÔNG FINAL-eligible; giao T2-251.

## §2. ENOSPC #208 = UNDETERMINED — FINAL (đề xuất); ENOSPC #209 = UNDETERMINED — FINAL (đề xuất)

- **Journal #208 và #209 đều MẤT.** `journalctl --list-boots` chỉ còn #210 (entry đầu 11:31:40Z); `/var/log/journal/` chỉ còn 1 file `system.journal` của boot hiện tại (journal volatile, reset theo reboot — cùng cơ chế mất log như boot #45/#50/#51, T56-250 §1). T01-250 §1 xác nhận: journal/wtmp/dpkg.log/history.log của #209 đều đã reset thành log #210; KHÔNG luồng nào ghi `--list-boots` cho #209.
- **ENOSPC #208 — quan sát đóng băng (T9-249 §6 + driver.out T9-249):** close-248 tái dựng **43 @08:30:00Z** (journal #208, đếm lúc journal còn tồn tại — probe không bao giờ chạy nhưng giá trị đã đo); open-249 **52 @08:40:25Z** (#208, enospc-inotify 52, enospc-failed 52). Cadence khớp: 43 → 52 trong 625 s = 9 entry (~69 s/entry). **Quan sát ĐÓNG BĂNG cuối cùng: 52 @08:40:25Z.**
- **Đuôi mù #208: 08:40:25Z → chết #208 09:57:31Z = 4.626 s** (~77m06s). Gần giống hệt đuôi mù #206 (4.621 s → UNDETERMINED, (d)-248).
- **ENOSPC #209 — quan sát đóng băng (driver.out T9-249, mtime cuối 10:05:42Z):** relaunch-249 **0 @09:59:20Z** (journal mới #209); mid-249 **5 @10:05:01Z** (lần bắn ĐẦU — đúng mốc probe; enospc-inotify 5, enospc-failed 5), 5 @10:05:21Z, **6 @10:05:42Z** (2 lần bắn sau là trùng lặp do lỗi vòng lặp driver, KHÔNG phải probe riêng — T9-249 §6; giá trị mid-249 lấy lần đầu = 5). Cadence khớp: 0 → 5 trong 341 s (~68 s/entry); entry thứ 6 rơi giữa bắn 2 và 3. **Quan sát ĐÓNG BĂNG cuối cùng: 6 @10:05:42Z.**
- **Đuôi mù #209: 10:05:42Z → chết #209 11:31:24Z = 5.142 s** (~85m42s).
- **close-249 11:30Z KHÔNG BAO GIỜ CHẠY — và nay KHÔNG THỂ chạy nữa.** driver.out T9-249 dừng ở mid-249 10:05:42Z, không có entry close-249 nào; driver-nohup.out 0 B. (m)-249 giao close-249 cho T9-250, nhưng vòng lặp T9-250 chỉ đếm journal của boot hiện tại (#210 — `journalctl -b 0` trong t9-250-driver.sh) nên không thể đo ngược journal #209; journal #209 đã mất theo reboot 11:31:24Z. **T5-250 §7 corroborate độc lập: cell ĐÓNG BĂNG ~11:16:23Z** (cả hai sampler + b2watch dừng ghi; KHÔNG file nào trong hidden_files được ghi 11:16:30–11:31:30Z) — driver không thể ghi close-249 lúc 11:30Z vì cell đã đóng băng trước đó. T9-250/host-side theo dõi nguyên nhân đóng băng (nợ T5-250 §7).
- **Đề xuất: cả hai đều UNDETERMINED → chuỗi UNDETERMINED 110 → 111 (#208) → 112 (#209); tập 55 → 56 → 57; liên tiếp 45 → 46 → 47** (cùng mẫu #204/#205/#206/#207).

## §3. (m) #56 attempt 89 = +0 — tổng GIỮ 222, VẪN CONDITIONAL (lần 28 liên tiếp, đợt 62–89)

- Tổng DB đo ~12:40Z qua muse.db (TRƯỚC W-counts, theo F-202-T2-2): thread_actions 11.436 → **11.436** (+0); message_threads 1.020 → **1.020** (+0); user_state 4 (=); embedding_models 1 (=); client_rendering 1 (=); null_state_seed 1 (=); chat_preferences 1 (=); message_mailbox 4.473 → **4.518** (+45); token_usage 0 (=); agent_message_token_usage 2.553 → **2.561** (+8); resume_projection 79.099 → **79.084** (−15; count(*) thành công, không timeout). Kiểu cột kiểm lại từ table docs trước khi truy vấn — khớp ADDENDUM 82/88 (thread_actions/message_threads created_at text ISO; user_state 6 time cols; embedding_models created_at timestamptz; client_rendering declared_at timestamptz; null_state_seed seeded_at_ms bigint; chat_preferences active_root_cleared_at_ms bigint; message_mailbox accepted_at timestamptz; agent_message_token_usage created_at bigint epoch s; resume_projection created_at bigint + updated_at timestamptz). Schema vẫn 194 bảng (số đứng, không đếm lại).
- 18 W-counts ĐỀU = 0 (W = [1795203200, 1795203217] = 19:33:20–19:33:37Z 20/11/2026, half-open [start, end)): 15 UNION ALL trong 1 lần chạy + 3 resume_projection chạy riêng (created-as-s 0, created-as-ms 0, updated_at 0).
- Kiểm token_usage lần 23: 0 dòng, min/max NULL — wipe #2 vẫn giữ, không bằng chứng wipe #3.
- Finding mới: resume_projection GIẢM 79.099 → 79.084 (−15) — lần giảm đầu tiên trong chuỗi gần đây (các đợt trước đều tăng); rows bị xóa (compaction/prune) — không tạo hướng mới (W vẫn 0). thread_actions/message_threads +0 (max created_at thread_actions 2026-12-07T07:45:16Z — không có action mới kể từ đó).
- Kiểm file (m56-250.py run 2, log 51.543 B = 51.433 stdout + 110 gate header, ghi 12:37:11Z gate CLEAR): (vii) **330 file** trong D, list md5 `fea5bb23948fa9a2309d40ee72c4c8f1` — byte-identical với m56-249.log (và 245–248); (viii) 0 exec-log; (vii-b)/(vii-c) rỗng; mtime lớn nhất trong D 2026-11-20T20:15:33.130Z. Run 1 bị gate ABORT sau 15 lần chờ trong cửa DECODE-250 (stdout chỉ giữ trong bộ nhớ, mất); run 2 chạy lại sau khi cửa đóng, kết quả giống hệt (cửa sổ D cố định). ADDENDUM 89 đã append vào m56-250.py (kiểm gate 12:39:30Z).

## §4. Blind #89 = ĐÚNG

- **B1-250 = 2026-12-07T11:42:21Z (1796643741)**, cửa sổ 1.384.023 s từ B0 2026-11-21T11:15:18Z (1795259718). Ghi ở dòng 1 blind250-gen.log + blind250-b1.txt (khôi phục 12:25:22Z gate CLEAR từ dòng 1 gen log sau khi run 1 abort — B1 ĐÚNG, không nhiễm).
- Run 1 (11:42:21–11:59:42Z): repo-1 15.383 file, hidden_files 49.644 file đã ghi; ABORTED (exit 2) ở lần ghi outside sau 15 lần chờ trong cửa DECODE D1; outside/tmp/b1 chưa từng ghi. List của run 1 sau đó bị run 2 ghi đè — chỉ còn số đếm (trong gen log + ghi chú của T2).
- Run 2 (12:25:22–12:29:58Z, exit 0, "B1 REUSED from blind250-b1.txt: 1796643741"): repo-1 **15.383**, hidden_files **49.640**, outside **65.105**, tmp **155**. Run 2 so với run 1: repo-1 0, hidden_files −4 (file sửa/xóa giữa hai lần find, mtime trôi qua B1) — ghi là snapshot drift; run 2 là chuẩn. Lỗi parse B1 của đợt 249 KHÔNG lặp lại: adapt250 đã assert parse tìm dòng bắt đầu bằng "B1=" còn nguyên trong bản copy (xem adapt250.py).
- So với 249 (run 3): repo-1 15.337 → 15.383 (+46); hidden_files 48.789 → 49.640 (+851); outside 62.464 → 65.105 (+2.641); tmp 194 → 155 (−39). Outside stderr 1 dòng — Permission denied `/home/hatch/.stagged-uploads` (đã biết, như 249).
- UNION-A **R12/S647/T356/U56.137** (+774 U); UNION-B **R13/S648/U56.228** (script 56.226 + 1 head 2f55 #208 mang từ 249 + 1 head 0404 #210 đo trực tiếp đợt này — xem dưới). SYS-0404 head #210 đo trực tiếp bởi T2: journal entry đầu 11:31:40Z (+16 s), /proc/1 mtime 11:31:40.527Z (+16,528 s), wtmp bắt đầu 11:31:40Z (+16 s); giây 1796643100 KHÔNG có trong bất kỳ list nào (0 lần trong cả 4 list + content log) → KHÔNG phải union mark sẵn có → +1 vào UNION-B. Head 2f55 #208 (07:40:02Z, +17 s — T2-249 đo trực tiếp) vẫn KHÔNG phải union mark trong list 250 (0 lần) → +1 mang từ 249. Head #207 (e6ad) và #209 (57e4): KHÔNG có phép đo head trực tiếp nào trên hồ sơ (grep 0 lần trong content log/script 248/249; T01-250 §1 xác nhận không luồng nào ghi journal/wtmp cho #209) → KHÔNG cộng, theo tiền lệ F-187-T2-3.
- File-gap KHÔNG ĐỔI so với 247/248/249: R max 1.344 s MỞ; S max 3.235 s MỞ; T max 627 s ĐÓNG; U max 43.248 s MỞ.
- Content UNION-A: R max gap 1.222 s MỞ; S max 817 s ĐÓNG; T max 38 s ĐÓNG; U max 43.248 s MỞ. S UNION-B max gap 591 s ĐÓNG. R VARIANT (+ dispatch 11:35:51Z, DB, không tính vào union chính): 14 marks, max gap 1.211 s MỞ.
- Sessions live-250: **494** exec-log trong cửa sổ (249: 474; +20); re-walk B1-249: **423** (live-249 474 → −51 prune; +71 mới = live-250 494). Jump witness #64–#86 (sessions) + #87–#170 (witness250.py): **TẤT CẢ 1 — đều từ CÙNG 1 file duy nhất** `workspace/agents/766f9355-…/exec-logs/proc_b566fa11c6e0.log` (37 dòng, 6.059 B, mtime 11:41:06Z): log ticket port CỘNG DỒN — dòng đầu 2026-11-14T18:01:32Z (r4-round115), dòng t8-round249 09:53:04Z/09:56:57Z, và dòng 36 trích prose T56-249 chứa "expiry 07/12 17:01:53Z" (thời điểm TƯƠNG LAI được trích dẫn, không phải event thật) → min/max timestamp trong content bao trọn mọi boot jump. Đây là ARTIFACT của file log cộng dồn + timestamp trích dẫn, KHÔNG phải một tiến trình sống qua reboot, KHÔNG nhiễm union file-gap (các max gap không đổi). Re-walk B1-249: witness #64–#86 TẤT CẢ 0 (file ticket này có mtime 11:41:06Z — SAU B1-249 08:45:48Z nên ngoài cửa sổ re-walk) — chứng tỏ artifact chỉ xuất hiện trong cửa sổ 250. Bỏ qua log marker của chính session T2: 29 (live) / 1 (re-walk).
- **Verdict: Blind #89 ĐÚNG.**

## §5. EPERM #165 — sóng TẮT (lần 29 liên tiếp)

- Probe #165 chạy 11:42:12Z trên #210 (04048042, btime 1796643084), ok=2 fail=0; heartbeat n=165; log ghi đổi boot 2f550321 (#208) → 04048042 (#210). Epoch 1796643732 kiểm bằng cả `date -d` và python. Lưu ý: #209 sống 5.633 s, chết trước khi probe nào kịp chạy trên nó — probe #165 là probe đầu tiên trên #210.
- Quét cửa sổ [probe#164 08:44:34Z = 1796633074, probe#165 11:42:12Z = 1796643732], log ghi 12:39:58Z gate CLEAR: 282 file *.log trong cửa sổ, 3 file có hit, tổng 12 occurrence — TẤT CẢ là quote lành, đã kiểm từng cái: proc_75c4c1ffa08b.log 2× "CẢNH BÁO raw frame static720/stab10 + shaky1080/bal" (cảnh báo video của P1, mtime 09:44:07Z); proc_22bbb3223677.log 2× CẢNH BÁO + 1× Operation not permitted + 2× "sóng EPERM đã tắt" (quote lại kết quả sweep 248 trong output lệnh — tự tham chiếu); eperm-sweep249.log 2× CẢNH BÁO + 1× Operation not permitted + 2× "sóng EPERM đã tắt" (log sweep của chính T2-249 — tự tham chiếu). **0 sự kiện sóng thật.**

## §6. Evidence #112 = 0/6

- 41-list: present 0 / MISSING 41, NEW kể từ 227 = 0. 349-list: present 0 / MISSING 349, NEW kể từ 227 = 0. NEW kể từ 245/246/247/248/249 = 0 trên cả hai list.
- #100 survivor proc_34889a901a7e vẫn MISSING (bộ chung #100 nay 0/6; mất file cuối cùng giữa đợt 193 và 194).
- Log evidence-check250 ghi 12:40:09Z gate CLEAR.

## §7. Hole #45 = 0 lỗ mới thật

- Toàn cây có 157.234 file với mtime trong khoảng union (find stderr: 1 dòng — Permission denied `/home/hatch/.stagged-uploads`).
- Known merged marks (giây, từ list đợt 222 trước): 21.111; known #88 base seconds (list T2-157 + holerecheck): 557.
- Mọi lỗ NEW=0, trừ H-U26 (2026-11-27T18:26:49Z..2026-11-27T20:36:01Z): inside=74, float-trap=0, NEW=74 — GIỐNG HỆT H-U26 của đợt 248/249 (đã báo cáo ở 248/249): cả 74 file dưới `~/workspace/tmp-q6r3-debroot/` với mtime đúng 2026-11-27T18:55:00.000Z (cây .deb giải nén, một mtime giải nén duy nhất) — artifact đã biết, KHÔNG phải lỗ mới thật. Chỉ 20 dòng NEW được in (script giới hạn list ở 20); 0 dòng NEW ngoài tmp-q6r3 (kiểm trên holerecheck250-all.txt).
- holerecheck250-all.txt (24.346.068 B, 157.234 dòng) stage ở /tmp, copy vào round250-t2 sau kiểm gate mới 12:41:00Z (theo F-217-T2-5).
- **Hole #45 = 0 lỗ mới thật.**

## §8. CA #81 — T7-250 PHÁN TÍNH (T2 kiểm độc lập, khớp từng số)

- Run mở đợt 249 `22eb6192-b851-4648-b919-a73bd5d9f79a`: status **succeeded**, finished 1796642164 = 11:16:04Z, claimed 1796642099 = 11:14:59Z → **cf 65 s**, started_at_utc 1796637509 = 09:58:29Z (viết lại sau reboot), scheduled/claimed ban đầu 1796632551 = 08:35:51Z, attempt 1, timed_out false, gen `cron_boot_22316c8ee5724de0861ac2ce27b38fe6` (T2 kiểm muse.db trực tiếp — KHỚP T7-250 từng số, xem §9).
- **T7-250 phán: CA #81 = TÍNH (KHÔNG NHẠY)** — cf 65 s ngoài khoảng nhạy 5..9 s. F-218 33 → 34 (case #34 = 22eb6192, đề xuất — parent quyết); (c2) GIỮ 11 (cf 65 ngoài khoảng 5..9 s). Họ CA 54 → 55 = 30S/17T/8F; chuỗi SUCCEEDED 4 → 5.
- CA #82 = run 3e98bcf4 (run mở đợt 250) CHƯA PHÁN (đang chạy lúc T2 kiểm — status running, finished NULL; T7-250 phán khi run kết thúc).

## §9. Đối chiếu chéo với các luồng 250 đã nộp (tới ~12:44Z)

- **T01-250** (38.347 B / `68ea0359`): #209 survey 5/12 (đếm chặt 3/12) — KHÔNG ĐỦ, không cộng marker (cùng vị trí #206 ở 248); #210 survey 12/12 KHỚP; GAP §177 append ~12:26Z → 1.935.661 B / `73e4daa7`. Reboot chain 28 → 29. Bằng chứng bổ sung cho #209 (T4 poller i3 39 poll trên #209 10:01:01–10:29:45Z dpkg 2→2; T9-249 sampler 36 mẫu trên #209; CEIL run n=4 10:27:20–10:30:22Z; dpkg.log #209 2 dòng md5 `c0489cf4`; B2 #59 #209 đóng 58 spike; ENOSPC mid-249 = 5 @10:05:01Z) — KHỚP phân tích ENOSPC của T2 (§2). T01 tự báo 0 vi phạm gate (chưa đọc hết LIMITS — chỉ đối chiếu số đã trích; T10 kiểm lại).
- **T7-250** (34.133 B / `01d23ece`): CA #81 TÍNH (cf 65 s); CA #82 CHƯA PHÁN; OUTAGE KHÔNG MỚI trong cửa sổ đầy đủ đợt 249 (gap max 1.799,945 s < 1.900 s; tổng GIỮ 22); (m) thô #209 **58,590 / 58,723 / 58,801 ms** + giá trị chính xác 58,589.684 / 58,722.911 / 58,800.879 ms — **KHỚP T2 từng số**; #208 RỖNG; #210 RỖNG tới nay; n (m) 105/122 sau (m)-249; F-218 33 → 34, chuỗi 13 → 14; (c2) GIỮ 11; F-219 và mô hình cửa sổ (xem LIMITS T7). **Đính chính cách tính legs của T2:** T2 tính legs thô 58,589.684/58,722.911/58,800.879 rồi ban đầu định cắt (floor) thành 58,589/58,722/58,800 — SAI quy ước: tiền lệ #206 đã LÀM TRÒN (53,736.568 → 53,737; 53,774.704 → 53,775 trong T2-248 §1/T7-249). Legs CHUẨN đợt này: **58,590 / 58,723 / 58,801 ms** (khớp T7-250 từng số). T7 tự báo 0 vi phạm.
- **T56-250** (25.053 B / `55f873ee`): POSTBOOT #210 = **PASS (ĐỀ XUẤT)** — 4 poll byte-identical PASS 816 B / `0b7645e7`; POSTBOOT #209 = **KHÔNG ĐỦ BẰNG CHỨNG** (không poll nào từng chạy trên #209 — T56 KHÔNG phán); reboot lần 29; #209 sống 5.633 s; watcher-249 chết cùng reboot #208→#209; khoảng không-watcher ≈1h46m; STALE 20 → 20 (GIỮ, ACQ 1.283/REL 1.263); prune 119: 0 ứng viên, 0 xóa, queue 61 → 61, tồn đọng GIỮ 35; **F-249-T56-9 ĐÃ GIẢI QUYẾT** (đếm đôi cooldown-t4); marker 138 → 139 (chỉ +#210; T01 đã xác nhận survey 12/12 — đồng thuận); cache 175 .deb trên #210; DR VẪN TẮT; cửa DECODE S1 11:44:37–11:47:43Z + D1 11:47:45–12:24:59Z (marker birth 11:44:37.523Z; khe 2 s; marker liên tục 11:44:37–12:25:01Z) — **KHỚP cửa của T2 (§10) từng biên**; 0 cửa W1 quan sát được; T56 tự báo 0 vi phạm (1 lần gate CHẶN ĐÚNG lúc thử poll1 ~11:45Z).
- **T5-250** (45.478 B / `74abc53e`): Replay #208 = **KHÔNG CHẠY (ĐỀ XUẤT)**; Replay #209 = **KHÔNG CHẠY (ĐỀ XUẤT)**; chuỗi FULL 3 → 0 (ĐỨT); pin #208 = **KHÔNG GHIM (ĐỀ XUẤT)** (156 mẫu, 0 CEIL); pin #209 = **KĐDK GHIM-leaning (ĐỀ XUẤT)**; **E-247 lần ghìm #11 TRÊN #209 — ĐỀ XUẤT** (run n=11 liên tiếp 10:55:22–11:05:23Z; tổng 10 → 11 nếu parent chấp nhận; E-247 VẪN MỞ); Fold GIỮ #17 (kiểm lần 36); libevent-2.1-7 ĐẾM ĐƯỢC lần 36 trên #210 (số đứng 35 → 36); B2 #59 (249, HOÀN CHỈNH) = 548 spike; live-check #67 (249, HOÀN CHỈNH) = KHÔNG ĐẠT (tổng live 6.888); **ANOMALY MỚI: cell đóng băng ~11:16:23Z** (corroborate close-249 không chạy — xem §2); T5 tự báo 0 vi phạm (gate chặn đúng 1 lần ghi 11:48:37Z). T5↔T9 pin khớp từng số theo T5 §2e (T9-250 chưa nộp LIMITS lúc T5 đóng cờ — T10/parent đối chiếu sau).
- **P3-250** (20.477 B / `8cacac2d`, §0–§6 — §7–§14 CHƯA CÓ lúc T2 viết; P3 đã nộp .done): cửa DECODE S1 11:44:37–11:47:43Z + D1 tới GO 12:24:59Z (khớp T56 + T2); clamp (i) tái diễn đợt thứ 3; J live 29/29; J15 0/1165; N11b n GIỮ 63; RMS=0 ĐỨT (1 mẫu ở c); PFR 0/273; sampler v2 KHÔNG CHẠY (tắt đợt thứ 3); drift tệ hơn 65/497/494; (A) KHÔNG ĐẠT (marker DECODE sớm 74 s so với mốc 10 phút); **§1 row 13: "2 file P4 trong S1 + 1 sự kiện mtime T2 trong D1" — KHỚP quét độc lập của T2 (§10) từng file**; P3 tự báo 0 vi phạm (tự thân). Repo-1: 0 file trong cửa (P3 + T2 đồng thuận).
- **T9-250: CHƯA nộp LIMITS lúc T2 đóng cờ** (chỉ có DRAFT-LIMITS.md trong round250-t9/ + `t9-250-pin208.out`/`t9-250-pin209.out` + driver.out open-250 7 @11:43:16Z trên #210). Pin #208 n=78/78, 0 CEIL (khớp (m)-249) + pin #209 n=78, 18 CEIL (khớp T5-250 §2) — đọc từ file .out trên đĩa, T10/parent đối chiếu khi T9 nộp cờ. Driver T9-250 đếm journal boot hiện tại (#210) nên không đo được ENOSPC #209 — xem §2.
- **P1/P2/P4/T4/T8-250: CHƯA nộp LIMITS lúc T2 đóng cờ (~12:44Z).**

## §10. Quét DECODE/W1 độc lập + tự báo vi phạm

### 10.1. Cửa marker DECODE (chủ cửa P3 — P3-250 §1 + T56-250 §1 xác nhận từng biên từ log trực tiếp)

| Cửa | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|
| S1 (smoke) | 11:44:37 | 11:47:43 | smoke (#210), exit=0; marker birth 11:44:37.523Z (T56-250 §1) |
| D1 (driver) | 11:47:45 | 12:24:59 | long+a+b+c+d (#210), 5/5 OK att1; GO 12:24:59Z (trap, driver kết thúc bình thường) |
| Khe G1 | 11:47:43 | 11:47:45 | 2 s, marker gỡ (không phải cửa) |

- **(A): marker DECODE đầu tiên 11:44:37Z (8m46s sau khi đợt mở 11:35:51Z)** — P3 KHÔNG mở DECODE trong 8 phút đầu đợt; sớm 74 s so với mốc 10 phút (P3-250 §1 row 12 — cơ chế (A) KHÔNG ĐẠT đợt này).

### 10.2. T2-250 tự thân

- Mọi lần ghi đều qua `gate250.require_clear()` ngay trước open(); gate-write-250.py giữ stdout trong bộ nhớ và chỉ ghi sau khi kiểm clear mới.
- 2 lần chạy bị gate ABORT sạch trong D1 (exit 2, 0 byte tới file scope), chạy lại sau khi cửa đóng: blind-gen run 1 (abort 11:59:42Z sau 15 lần chờ), m56 run 1 gate-write (abort 12:01:11Z sau 15 lần chờ). Run 2 của cả hai chạy lại sau khi cửa đóng (blind-gen 12:25:22–12:29:58Z exit 0; m56 12:37:11Z).
- **1 sự kiện file trong D1: `blind250-gen.log`, birth 11:42:21.517Z (TRƯỚC S1), mtime 11:59:42.629Z (trong D1).** Cơ chế: file này là stdout log (shell redirect) của blind-gen run 1; lần ghi cuối là chính dòng thông báo gate-abort của script khi script thoát lúc 11:59:42Z sau 15 lần chờ — các lần ghi được gate bảo vệ của script đều bị từ chối (outside/tmp/b1 chưa từng ghi, 0 byte). Mtime là tác dụng phụ của chính thông báo abort, không phải lần ghi dữ liệu. P3-250 §1 row 13 ghi nhận đây là sự kiện D1 duy nhất ngoài round250-p3 và KHÔNG gán số vi phạm (P3 chỉ ghi nhận sự kiện — T10/parent phán, tiền lệ 241–249). T2 báo cáo sự kiện trung thực và để T10/parent phán; T2 KHÔNG tự gán số F cho tác dụng phụ log của chính lần gate-abort của mình (đối chiếu F-249-T56-1: 5 lần ghi dữ liệu thực sau khi đã thấy PRESENT).
- Khe G1: 0 file có mtime trong [11:47:43Z, 11:47:45Z) (quét trực tiếp) — khe sạch.
- `blind250-b1.txt` birth 12:25:22.425Z (SAU khi D1 đóng 12:24:59Z), mtime 12:29:58Z — ngoài cả hai cửa.
- Mọi file T2 còn lại (m56-250.log 12:37:11Z, eperm-sweep250.log 12:39:58Z, evidence-check250.log 12:40:09Z, sessions-250.txt 12:36:06Z, sessions-rewalk249.txt 12:37:03Z, holerecheck250-all.txt copy 12:41:00Z, ADDENDUM 89 append 12:39:30Z) đều ghi sau GO D1 12:24:59Z, gate CLEAR.
- **T2 không gặp cửa W1 nào trong cả đợt** (mọi lần kiểm gate đều ghi "W1 clear (all three paths)"; không marker W1 nào từng hiện lúc T2 kiểm).

### 10.3. Quét repo-1 độc lập (chỉ find)

- **0 file có mtime trong S1, 0 file trong D1. Repo-1: SẠCH** (khớp P3-250 §1 row 13).

### 10.4. Quét hidden_files độc lập (mtime + birth-time)

- **Cửa S1: 3 file** — P4 `round250-p4/scratch/playfalse-ab250-run.mjs`, birth+mtime 11:44:41.317/.318Z (4,3 s sau marker) + P4 `round250-p4/scratch/playfalse-ab250-p4.ts`, birth+mtime 11:44:41.319/.323Z (cùng giây) + P3 `round250-p3/audio-probe-250-longA-300s-gop300-720p-smoke.json`, birth+mtime 11:46:44.436/.438Z (chủ cửa — output của chính smoke, miễn).
- **Cửa D1: 1 sự kiện ngoài round250-p3** — T2 `blind250-gen.log`, mtime 11:59:42.629Z (birth trước S1, xem §10.2). Các file còn lại trong D1 đều là output của chính driver P3 (chủ cửa): driver-250-nohup.out 11:47:45Z, probe/audio-probe JSON + log các pha long/a/b/c/d, early-rate250.log 12:05:28Z.
- **Quét birth-time bổ sung:** 657 file dưới các thư mục round250-* có mtime SAU khi D1 đóng — **0 file có birth trong [S1, D1)**. Không có file nào sinh trong cửa nhưng sửa sau cửa (khác mẫu T56-249 prune-candidates ở 249).
- **Tổng trong 2 cửa: 4 sự kiện file riêng biệt ngoài chủ cửa** (P4×2 trong S1, T2×1 trong D1, P3 smoke JSON là của chủ cửa — tính riêng).
- P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent phán (tiền lệ 241–249).

### 10.5. Tự báo vi phạm của các luồng khác (tới ~12:44Z)

- **T56-250: 0 vi phạm** (1 lần gate CHẶN ĐÚNG lúc thử poll1 ~11:45Z).
- **T5-250: 0 vi phạm** (gate chặn đúng 1 lần ghi 11:48:37Z).
- **P3-250: 0 vi phạm W1, 0 vi phạm DECODE (tự thân).**
- **T7-250: 0 vi phạm. T01-250: 0 vi phạm (theo số T2 đối chiếu; T10 kiểm lại toàn văn).**
- **P1/P2/P4/T4/T8/T9-250: chưa nộp cờ** — T10/parent đối chiếu sau. Riêng P4: 2 file trong S1 (xem §10.4) — P4 tự báo hay parent phán sau khi P4 nộp cờ.
- **Chuỗi DECODE: 84 → ? (parent phán sau khi P4 nộp cờ; 2 file P4 trong S1 là ứng viên F mới — T2 KHÔNG tự gán số).** Sự kiện log D1 của T2 (§10.2) KHÔNG tính vào chuỗi trừ khi parent phán là vi phạm (tiền lệ 249: parent MIỄN, không ghi F).
- **W1: T2 không gặp cửa nào; T4-250 chưa nộp** — chuỗi 0-vi-phạm W1 do parent/T10 phán sau khi T4 nộp (lệ (i)-249: chuỗi chỉ khởi động lại ở đợt có ≥1 cửa W1 và 0 vi phạm).

## §11. Verdict đề xuất + giao phẩm + nợ

- **Verdict đề xuất: CHẤP NHẬN.** Mọi mục của T2 đều đo thật: (m) #208 = 0 FINAL (đề xuất); (m) #209 = 1 FINAL (đề xuất); ENOSPC #208 = UNDETERMINED FINAL (đề xuất); ENOSPC #209 = UNDETERMINED FINAL (đề xuất); (m) #56 attempt 89 +0 (tổng GIỮ 222, CONDITIONAL); Blind #89 ĐÚNG; EPERM #165 sóng TẮT; Evidence #112 0/6; Hole #45 0 lỗ mới thật; CA #81 → T7-250 đã phán TÍNH (T2 kiểm độc lập khớp từng số).
- **Đề xuất cho parent ở §14.2-250:** (m) #208 = 0, (m) #209 = 1 (n 105/122 → 106/123); ENOSPC #208 = UNDETERMINED (chuỗi 110 → 111, tập 55 → 56, liên tiếp 45 → 46); ENOSPC #209 = UNDETERMINED (chuỗi 111 → 112, tập 56 → 57, liên tiếp 46 → 47); (m) #56 tổng GIỮ 222 CONDITIONAL; Blind #89 ĐÚNG; EPERM #165 sóng TẮT (lần 29); Evidence #112 0/6; Hole #45 0 lỗ mới thật; CA #81 TÍNH (T7 phán; F-218 33 → 34, (c2) GIỮ 11 — parent quyết); 2 file P4 trong S1 → parent phán F; sự kiện log D1 của T2 (§10.2) → T10/parent phán riêng (tiền lệ 249: miễn).
- **Giao phẩm (3 cờ):** `docs/PHASE9_ROUND250_T2_LIMITS.md` + `.done` (0 byte) + `~/workspace/repo-1-push/paths-loop/phase9-round250-t2.txt` (NUL-delimited, chỉ file text trong repo-1).
- **Nợ còn lại:** (m) #210 FINAL → T2-251; CA #82 (run 3e98bcf4) → T7-251; Replay #209/#210 + pin #210 → T5-251/T9-251; POSTBOOT #209 KHÔNG ĐỦ BẰNG CHỨNG (T56-250 không phán — parent ghi nhận); POSTBOOT #210 PASS (đề xuất) → parent quyết; E-247 lần ghìm #11 trên #209 → T9-250 phán chính, parent quyết; F-249-T56-9 → đề nghị parent ĐÓNG (T56-250 đã giải quyết); 2 file P4 trong S1 → parent phán; sự kiện log D1 của T2 → T10/parent phán; P1/P2/P4/T4/T8/T9-250 chưa nộp cờ lúc T2 đóng — T10 chờ hoặc đóng thiếu cờ theo lệ; cell đóng băng ~11:16:23Z — nguyên nhân chưa xác định (T9-250/host-side theo dõi); file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` — số phận vẫn chưa quyết (nợ đứng).

## §12. Kit + bằng chứng

- Kit: `hidden_files/round250-t2/` (adapt250.py; gate250.py; gate-write-250.py; blind250-gen/merged/sessions/content.py; witness250.py; sessions-rewalk249.py; eperm-probe250.py; eperm-sweep250.py; evidence-check250.py; hole-recheck250.py; m56-250.py + m56-250.log; write-limits250.py; blind250-b1.txt; blind250-{repo-1,hidden_files,outside,tmp}.txt (run 2); blind250-gen.log/gen2.log; blind250-merged.log; blind250-sessions.log; blind250-content.log; blind250-witness.log; sessions-rewalk249.log; eperm-sweep250.log; evidence-check250.log; hole-recheck250.log; holerecheck250-all.txt).
- Nguồn đọc: aggregate-249 (124.899 B / `42713c97`); T2-249 LIMITS (21.412 B / `a12e737d`); T01/T7/T56/T5/P3-250 LIMITS (md5 xem §9); T9-250 DRAFT-LIMITS.md + `t9-250-pin208.out`/`t9-250-pin209.out` + driver.out (open-250 7 @11:43:16Z); driver.out T9-249 (md5 xem T9-249 §6); journalctl --list-boots + /var/log/journal (chỉ còn #210).
- **KHÔNG PUSH. KHÔNG release/tag. KHÔNG code giả/mock.**
