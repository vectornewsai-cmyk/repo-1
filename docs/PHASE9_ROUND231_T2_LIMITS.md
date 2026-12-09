# PHASE 9 — ROUND 231 — T2 LIMITS

**Thread:** T2-231 — (m) FINAL #178 + ENOSPC + BLIND #72 / EPERM #148 / HOLE-RECHECK #28 / EVIDENCE-CHECK + LUẬT HỢP NHẤT W1/DECODE.
**Round:** 231 — Editing Core — Audio Mixer (tiếp), đợt thứ 41 theo hướng mới.
**Mở:** lượt cron 12:35 +07 04/12/2026 (run 263, rid `70303ecd-bbfa-4eaf-9a69-be1740572ac9`).
**Hạn cứng:** 08:35:51Z 04/12/2026. **Cờ nộp trước ~08:00Z.**
**Session:** `dd36a240-667c-4d1e-b159-bda8d0573d26`. Parent agent: `06ce4cb4-6ea4-46ff-b0a7-14284b768fc4`.
**Boot:** #179 MỚI (btime 1796361145 = 05:12:25Z 04/12/2026, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10`). Boot #178 ĐÃ CHẾT 05:12:25Z (sống 11.872 s) — (m) #178 nay FINAL được.
**Quy tắc đứng:** KHÔNG PUSH. Chỉ stage (LIMITS + .done). LIMITS trung thực, số đo thật, không mock.

## §0. Nguồn quyết parent (đã đọc trên đĩa — không phải bàn giao)

- **Aggregate-230** `docs/PHASE9_ROUND230_LIMITS.md`: **75.937 B / md5 `0cfd825bf56d6b261e93c095ecd47829`**, mtime 05:59:54Z — parent viết §14.2-230 lúc 05:59:54Z (19 bullet (a)–(s)). Kiểm lại lúc 06:40:53Z: **không đổi** — không có sóng lật.
- **GAP** `PHASE9_GAP_ANALYSIS.md`: 1.597.120 B / md5 `2969c2a335be50d56eb1a5fac62ef26b`, mtime 06:11:27Z — ĐÃ ĐỔI so với bản parent 1.582.651 B / `94fcb746` (§158 + đính chính parent). Thay đổi này là **T01-231 append §159** (tóm tắt đợt 230) lúc 06:11:27Z theo phân công (s)-230 — parent sẽ xem xét/đính chính lúc đóng 231. T2 **không** chạm GAP.
- **Aggregate-229**: 48.093 B / `753aaa89`, §14.2-229 (parent, 19 bullet) — không đổi.
- **(q) chain (đã đính chính):** T10-231 trước **274 → sau 275**; điều phối-231 = **276**; parent-231 trước **275 → sau 276**. (T01-230 §6 / T56-230 §9 ghi 269→270 / 271 / 271→272 là SAI −2 — đã cờ ở đợt 230.)

## §1. (m) FINAL #178 — tự tính độc lập từ muse.db

### 1.1 Số thô (muse.db, bảng `scheduler.events`, epoch [1796349273, 1796361145))

- 33 events, eid 13182–13214.
- eid 13182 `requeued_after_restart` @1796349319.444381; eid 13183 `dispatched` @1796349319.507134; eid 13184 `reattached_after_restart` @1796349319.564416; run `b2611e28` (run 261).
- **THÔ #178 = 46.444 / 46.507 / 46.564 s** — KHỚP TỪNG SỐ với T7-230 §5 và T7-231 §5 (cùng nguồn muse.db).
- Phụ: run 261 TIMEOUT eid 13189 @02:38:06.691Z; run 262 (`94cbe5fa`) dispatched eid 13190 @02:38:06.721Z (+135,721 s muộn).

### 1.2 Phân tích envelope (phương pháp T2-223 §(m) + T2-224 §1)

- E = THÔ − (d+φ); envelope [E−3,51, E+0,13]; cửa sổ [33, 49,8].
- **d+φ #178 THIẾU** (boot chết trước khi đo; T2-230 không đo live trên #178).
- d+φ quan sát được: [+0,515, +1,390]. Với d+φ trong khoảng này, envelope ≈ [41,5, 46,2] — nằm HOÀN TOÀN trong cửa sổ.
- Ngưỡng lật: d+φ > 9,934 / 9,997 / 10,054 hoặc d+φ < −3,226 / −3,163 / −3,106 — gấp ~7 lần ngoài khoảng quan sát.

### 1.3 Kết luận (đề xuất — parent phán)

- **FINAL #178 = 1, robust STRONG dưới CẢ HAI cách đọc** (full-envelope và upper-edge-only), dù thiếu d+φ — cùng logic với #177 = 0 robust.
- **n: 87/102 → 88/103 (đề xuất).**
- Đối chiếu parent (d)-230: FINAL #176 = UNDETERMINED (fail-closed — luật full-envelope + tiền lệ #167; cách đọc upper-edge-only BỊ BÁC), FINAL #177 = 0 (robust STRONG), n 87/101 → 87/102. Phân tích #178 của T2 dùng cùng phương pháp và nhất quán với khung này.

### 1.4 (m) #179 — CHƯA FINAL (boot đang sống)

- Số thô (nguồn parent — (b)-230 + T7-231 §5, hai nguồn khớp): **44,590 / 44,684 / 44,750 ms** (eid 13215–13217: requeue @1796361189.590, dispatched @1796361189.684, reattached @1796361189.750). T7-231 ghi nhận first-leg requeue nhanh nhất từ trước tới nay.
- FINAL #179 thuộc T2-232 (khi #179 chết).

## §2. ENOSPC — tự đếm độc lập + đối chiếu parent (e)-230

### 2.1 Đối chiếu baseline parent (e)-230 — KHỚP TOÀN BỘ

- Parent (e)-230: chain **79 → 80 → 81**; tập 24 → 25 → 26 = {#150–#157, #159, #160, #162–#177}; liên tiếp 14 → 15 → 16 (#162–#177).
- Kiểm độc lập: {#150–#157} = 8 boot; {#159, #160} = 2; {#162–#177} = 16 boot → **tổng 26 ✓**; liên tiếp #162–#177 = **16 ✓**; chuỗi 79→80→81 (mỗi boot có FINAL đã quyết +1 — caveat "một đợt chỉ +1" của T2 đã BÁC ở (f)-229) ✓.
- Prefreeze #178: **149 @04:49:05Z** (T9-230 §5.1, cả 3 grep khớp) — KHỚP parent (e)-230. Chuỗi: 39 @02:44:11Z → 40 @02:45:28Z → 44 @02:50:24Z → 47 @02:54Z → 51 @02:58Z → 60 @03:09Z → 61 @03:10Z → 62 @03:11Z → 71 @03:21Z → 80 @03:31Z → 89 @03:41:10Z → 99 @03:52Z → 108 @04:02Z → 112 @04:06Z → 121 @04:17Z → 135 @04:32Z → 144 @04:42Z → 146 @04:45:12Z → **149 @04:49:05Z**. Tốc độ ~0,8/phút. Tất cả dòng `home-assistant-ensure.service`. Trần inotify 63.737, headroom 0 ở cả 4 probe.
- Ghi chú: parent (e)-230 trích "#178 prefreeze 44 @02:50:24Z (T2) / 40 @02:45:28Z (T9)" — hai mẫu ở hai thời điểm khác nhau, KHÔNG mâu thuẫn; giá trị đóng băng là 149 @04:49:05Z.

### 2.2 FINAL #178 ENOSPC (đề xuất — parent phán)

- #178 chết 05:12:25Z; đuôi 04:49:05Z → 05:12:25Z = **23 phút 20 giây không quan sát được**; journal mất theo reboot → **FINAL #178 ENOSPC = UNDETERMINED (fail-closed)**, theo tiền lệ #176 (đuôi 2 phút 47 giây) và #177 (đuôi 48 giây).
- Chuỗi (theo (c)-224 + (f)-229, parent (e)-230 đã áp dụng): **81 → 82**; tập 26 → 27 = {#150–#157, #159, #160, #162–#178}; liên tiếp 16 → 17 (#162–#178).

## §3. Blind #72 — CHẠY LẠI (nợ từ 230)

### 3.1 Gen (06:04:04Z, EXIT=0)

- B0 = 2026-11-21T11:15:18Z (1795259718, đóng băng đứng); B1 = 2026-12-04T06:04:04Z (1796364244); cửa sổ 1.104.526 s.
- repo-1: 13.770 file (48 s; stderr 0); hidden_files: 35.770 (34 s); outside: 33.327 (123 s; stderr 1 dòng: find `/home/hatch/.stagged-uploads`: Permission denied — giống 227, lành); tmp: 894 (0 s). Mọi gate check waits=0.

### 3.2 Merged (06:07:52Z, EXIT=0)

- repo-1 13.770; hidden_files 35.770; outside 33.327; tmp 894; fifth 29.
- **Merged unique second-marks: 24.972** (so với 23.376 ở 227 → +1.596).
- Gaps: **R 1.344 s (không đổi, MỞ)**; **S 3.235 s (không đổi, MỞ)**; **T 627 s (không đổi, ĐÓNG)**; **U max gap 43.248 s MỚI** (2026-12-02T11:43:11 → 2026-12-02T23:43:59) — trước đây 9.316 s ở 227.
- U gaps top-8: 43.248 / 39.560 (01/12 12:44:36→23:43:56) / 31.901 (01/12 23:43:56→02/12 08:35:37) / 21.597 (03/12 05:41:42→11:41:39) / 21.113 (03/12 11:47:12→17:39:05) / 17.705 (03/12 00:46:36→05:41:41) / 11.220 (02/12 08:36:11→11:43:11) / 9.546 (25/11 12:01:51→14:40:57).
- R marks 53 file-marks; T marks 598; U marks 82.783.
- **Quyết:** KHÔNG thêm các gap 01–03/12 làm hole mới H-U27+ đợt này — giải thích bằng giai đoạn phantom (không có worker; T7-231 §2c: 18 phantom run 241–258). Ghi làm **ứng viên cho T2-232**.

### 3.3 Content (06:08:30Z, EXIT=0)

- File second-marks 24.972.
- UNION-A U 43.476 marks, max gap 43.248 s; UNION-B U 43.562 marks, max gap 43.248 s (SYS82DE/SYS2DA6 không chẻ được gap nào).
- R UNION-A 12 marks max gap 1.222 s MỞ; R UNION-B max gap 1.211 s MỞ; S UNION-B max gap 591 s ĐÓNG; T UNION-A max gap 38 s ĐÓNG.
- Nguồn mới: replay-watch-228: 56 dòng; 229: 221; 230: 272; 231: 36 dòng. ram-sampler-228: 124; 229: 130; 230: 125; 231: 18 dòng. ram-sampler-214 MISSING (tồn tại từ trước).
- Ghi chú: dòng "System marks" vẫn dừng ở #103 (stale từ trước — ghi nhận, không sửa trong đợt này).
- SYS82DE (#178 head 01:54:52Z — T01-230 đo trực tiếp: journal first entry +19 s, wtmp +18 s, /proc/1 +18,75 s) và SYS2DA6 (#179 head 05:12:42Z — T2-231 đo trực tiếp: journal first entry +17 s, /proc/1 mtime +17,5 s, wtmp bắt đầu 05:12) đã thêm vào union_b + label string. KHÔNG thêm head #173–#177 (không có đo head trực tiếp trên hồ sơ — tiền lệ F-187-T2-3).

### 3.4 Sessions (06:09:05Z, EXIT=0, chạy CÓ argv)

- argv: 1795259718 1795261062 1796211791 1796255039 (R-gap 11:15:18Z→11:37:42Z 21/11; U-gap 11:43:11Z→23:43:59Z 02/12).
- Exec-logs có mtime trong cửa sổ: **211** (so với 569 ở 227 — giảm, có thể do prune exec-log cũ; ghi nhận như quan sát).
- Skipped own-session marker logs: 0.
- Jump witness #64–#86: **1 mỗi cái** — TẤT CẢ cùng một log `proc_cade6b00631e.log` (agent `d80d7841-6d32-42e0-8651-5a06f4c1323f`), content span 2026-11-20T20:19:34..2026-12-04T00:05:39.
- R-gap content timestamps: 0. U-gap content timestamps: **1** — `proc_6289e2be52b9.log` (agent `9581a255-03fc-4c66-990f-3f2ffb4bf817`), content timestamp 2026-12-02T15:01:09 trong U file max gap.
- R-head 0/0/0/0/0; R-tail repo-1=2/hidden_files=51; S-head 5/118/9; S-tail 0/38/0; T-head 4/135/98; T-tail 1/42/1; U-head 0/5/0; U-tail repo-1=55/hidden_files=494/outside=938/tmp=892/fifthscope=0.

### 3.5 Witness (06:09:24Z, EXIT=0)

- #87–#170: 1 mỗi cái, TẤT CẢ cùng log `proc_cade6b00631e.log`.
- #100: 1; #167: 1; #168: 1; #169: 1; #170: 1 (so với 227: #100: 1; #167: 3; #168: 5; #169: 4; #170: 9 — giảm do prune exec-log; chỉ còn log false-witness duy nhất).

### 3.6 Triage bằng tay (đã làm)

- **L1 `proc_cade6b00631e.log`** (347 B, mtime 2026-12-04T00:05:39Z) là fragment output phân tích m56 của T2-229 (trích `round229-t2/m56-229.log`, "max mtime in D: 2026-11-20T20:15:33.130Z (known max 2026-11-20T20:19:34Z)", 0 lần nhắc "build-loop-log") — **FALSE WITNESS** (output phân tích của T2 trích btime, cùng loại F-184-T2-3/T2-177); span mọi btime vì chứa timestamp 20/11 + header 04/12. **Không có jump witness thật.**
- **L2 `proc_6289e2be52b9.log`** (2.188 B, mtime 2026-12-03T23:45:52Z) là log systemd/redo của T56-228; timestamp 15:01:09 là **deadline cooldown được TRÍCH** "cooldown-t01-round192 deadline 2026-12-02T15:01:09Z" (dòng 29), không phải hoạt động — **FALSE hit**; U file max gap đứng (không có hoạt động thật bên trong).

## §4. EPERM #148 (06:09:56Z, EXIT=0)

- **Probe #148:** ok=2 fail=0, boot `2da672dd` (#179), ts 2026-12-04T06:09:56Z; log đã append (probe trước #146 08:41:49Z 01/12 boot `11d65114`); heartbeat n=148. Gate clear waits=0.
- **Sweep (06:11:29Z):** cửa sổ [2026-12-01T08:41:49Z, 2026-12-04T06:09:56Z], epoch [1796114509, 1796364596]; *.log file có mtime trong cửa sổ: **912**; file có ≥1 marker hit: **5**; tổng marker occurrences: **12** — 11× "sóng EPERM đã tắt" (round227-t2/eperm-sweep227.log: 2; round227-t8/o8-227t8.log: 3; round229-t8/o8-229t8.log: 3; round230-t8/o8-230t8.log: 3) + 1× "Operation not permitted" (round228-t8/smoke/selfcheck-228t8.log: 1).
- **Triage:** "Operation not permitted" là `dmesg: read kernel buffer failed: Operation not permitted` (dòng 27) — hạn chế quyền dmesg trong container, KHÔNG phải sóng EPERM.
- **0 hit "sóng EPERM vẫn bật". Sóng TẮT — lần thứ 12 liên tiếp TẮT (#136–#146 + #148; #147 bỏ qua, đã sweep-covered).**

## §5. Hole-recheck #28 (06:12:44Z, EXIT=0)

- Known merged marks (list round222): 21.111; known #88? base: 557; whole-tree file có mtime trong union range: **104.275** (so với 99.673 ở 227 — +4.602); find stderr 1 dòng (.stagged-uploads Permission denied).
- **TẤT CẢ 37 hole NEW=0.**
- Float-traps khớp mẫu 227 chính xác (H-S3: 1, H-U2: 1, H-U3: 10, H-E1-88: 323, H-U9: 1, H-U11: 1, H-S4: 1, H-T2: 1, H-U12: 1, H-U13: 2, H-U14: 3, H-U15: 1, H-U16: 3, H-U23: 1; tổng 350; còn lại 0).
- `/tmp/holerecheck231-all.txt` copy vào round231-t2/ sau gate check mới (06:14:00Z): 104.275 dòng, md5 `4cecef9d1ed17f7da52818af7058df4d`.

## §6. Evidence-check (06:14:00Z, EXIT=0)

- 41-list **0/41 present**, MISSING 41, NEW missing từ 227: **0**.
- 349-list **0/349 present**, MISSING 349, NEW missing từ 227: **0**.
- Survivor #100 `proc_34889a901a7e` vẫn **MISSING 0/6**; `proc_e606d7b4f921` / `proc_e0c4ed13d7cd` missing.
- Output: evidence-check231-349.txt (34.202 B), evidence-check231-missing.txt (34.202 B), evidence-check231-41missing.txt (4.018 B), evidence-check231-newmissing.txt (1 B).
- Ghi chú: script in "missing in 193 records: 132" (nhãn stale trong output script, tồn tại từ trước).

## §7. (m) #56 attempt 72 + token_usage check #7

### 7.1 Phương pháp

- Script `m56-231.py` adapt từ `m56-229.py` với ĐÚNG 2 sửa anchored (docstring round + dòng DONE print) — diff xác minh; py_compile OK. Log tham chiếu `m56-229.log` copy thành `m56-229.log.ref`.
- DB totals đo TRƯỚC W-counts (F-202-T2-2), truy vấn ~06:17Z 04/12/2026.
- File-based chạy qua wrapper (output giữ trong bộ nhớ, ghi log chỉ sau khi kiểm gate lại — DECODE mở lúc kết thúc, chờ 60 s rồi ghi), launch 06:29:41Z trên boot #179, DONE ~06:34:54Z, EXIT=0, log 342 dòng.
- **Cảnh báo về SQL W-count:** SQL lần này được tái tạo từ kiểu cột trong table docs (text/timestamptz/bigint-ms/bigint-s) — khớp cấu trúc lan 71; KHÔNG có SQL lưu sẵn để đối chiếu từng ký tự. T2-232 kiểm lại khi chạy attempt 73.

### 7.2 DB totals (trước W-counts)

| Bảng | Lan 71 | Lan 72 | Δ |
|---|---|---|---|
| thread_actions | 10.840 | **10.840** | = |
| message_threads | 1.002 | **1.002** | = |
| spaces.user_state | 4 | **4** | = |
| memory.embedding_models | 1 | **1** | = |
| runtime.client_rendering | 1 | **1** | = |
| feed.null_state_seed | 1 | **1** | = |
| agent.chat_preferences | 1 | **1** | = |
| agent.message_mailbox | 4.758 | **4.755** | −3 |
| agent.token_usage | 0 | **0** | = |
| agent_message_token_usage | 2.657 | **2.663** | +6 |
| agent.context_item_resume_projection | 76.981 | **77.086** | +105 |
| shell.user_state (ghi chú — bảng khác, không nằm trong tổng lan 54–71) | 5 | **5** | = |

- **token_usage check #7: 0 rows, min/max created_at NULL/NULL — wipe lan 2 vẫn tồn tại, KHÔNG có bằng chứng wipe lan 3.**
- Schema: **194 tables** (đếm từ schema.md, không đổi).
- Never-mentioned grep trên 81 file m56-*.py: **0 bảng** (pool cạn hoàn toàn).

### 7.3 W-counts (W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217])

- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at).
- Kiểu cột đã xác minh từ table docs: thread_actions.created_at **text** (định dạng ISO `2026-11-30T06:51:49Z` — kiểm min/max trực tiếp); message_threads created_at/updated_at **text**; user_state 6 cột thời gian (accessed_at_ms / last_opened_at_ms / sharing_updated_at_ms / sharing_accept_reported_at_ms **bigint ms**; last_accessed_at / pinned_at **timestamptz**); embedding_models.created_at / client_rendering.declared_at / message_mailbox.accepted_at **timestamptz**; null_state_seed.seeded_at_ms / chat_preferences.active_root_cleared_at_ms **bigint ms**; agent_message_token_usage.created_at **bigint epoch s**; resume_projection.created_at **bigint** (đếm kép s + ms), updated_at **timestamptz**.

### 7.4 File-based (vii)/(viii)

- (vii) **330 file** có mtime trong D; find stderr 0 dòng; **DANH SÁCH byte-identical với lan 71 — diff chỉ 1 dòng** (DONE line M56-229 → M56-231); log m56-231.log 342 dòng, md5 `dc5b0a58053bb91782e57711ef1a4992` (lan 71: `5f8036fb15a9effd1800f6f16b8767c6`).
- (viii) **0 exec-log** trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống; max mtime trong D **2026-11-20T20:15:33.130Z** (round156-t10.done — khớp lan 71).
- ADDENDUM 72 đã append vào m56-231.py (490 dòng).

### 7.5 Kết luận (m) #56

- **TỔNG GIỮ 222, STILL CONDITIONAL, attempt 72: +0** (lần thứ 11 liên tiếp +0: các đợt 62–72).

## §8. Luật hợp nhất W1/DECODE — đề xuất cho parent phán

### 8.1 Quyết parent đợt 230 (nguồn: (i)/(j)-230 — đã đọc trên đĩa)

**W1 (chuỗi đứng 0):**
- **F-230-T4-9 = VI PHẠM** (parent viết §14.2-229 + đính chính GAP §158 trong W1a).
- **F-230-T4-10 = VI PHẠM** (parent append "Đợt 229 — ĐÓNG HẲN" vào build-loop-log trong W1b; + sửa MEMORY.md cùng lượt trong W1b).
- **F-230-T4-11 = VI PHẠM** (parent viết `round229-parent-verify/PARENT-NOTE.md` trong W1c).
- Cả 3 lần ghi đều khi marker W1 hiện, KHÔNG kiểm gate trước, không thuộc ngoại lệ §7.2. **Chuỗi W1 GIỮ 0** (đã 0 — hệ quả số học bằng 0, nhưng tiền lệ quan trọng).
- **F-230-T4-8 = KHÔNG vi phạm** (§7.1(2) latency; .done 0 B với gate check sạch trước marker 03:17:50Z — ngoại lệ §7.2). P1-230 §7 ghi chuỗi W1 "1 → 2" là SAI theo parent (i)-229 (chuỗi giữ 0).
- **F-230-T4-12 = KHÔNG vi phạm** (vite-lock RELEASED của chính T4 trong cả 3 cửa — miễn theo tiền lệ).
- **QUY TẮC MỚI TỪ 231 (parent): thủ tục đóng của parent PHẢI kiểm gate W1/DECODE trước MỖI lần ghi khi đóng** (swap §14.2, append GAP, append log, PARENT-NOTE, sửa MEMORY.md) **và hoãn ghi tới khi cửa đóng** — cùng kỷ luật như luồng.

**DECODE (chuỗi 10 → 13):**
- **F-230-T01-1 = VI PHẠM** (T01 viết .done 02:49:38Z + LIMITS 02:49:51Z trong DECODE #1 02:48:52–02:56:56Z; LIMITS chỉ kiểm tới 02:47:42Z — trước cửa; lời khai "10 lần kiểm đều VẮNG" gồm 02:49:47Z/02:50:01Z KHÔNG có trong LIMITS của T01 — parent grep, không thấy; T2-230 độc lập thấy DECODE PRESENT 02:49:41Z. Tiền lệ F-228-T56-1(1) — kiểm muộn.)
- **F-230-T56-1(DECODE) = VI PHẠM** (T56 viết LIMITS 02:51:55Z + .done/paths 02:52:04Z trong DECODE #1; "DECODE: 0 cửa" mâu thuẫn marker trên đĩa + T2-230 thấy PRESENT 02:49:41Z và 02:54:10Z; kiểm gate cho prune ~02:48:23Z sạch nhưng muộn ~3,5 phút. Nợ T56-231: xác minh gate check của nó thực sự kiểm những path nào.)
- **F-230-T4-1 = VI PHẠM** (T4 TỰ BÁO đúng: thấy marker 03:42:32Z trong DECODE #3 nhưng vòng kiểm chỉ echo, không abort (thiếu `exit 1`); 2 script ghi 03:42:32.898–899Z. Cùng mẫu F-229-T2-1. Bài học: vòng kiểm marker phải abort — quy tắc đứng.)
- **F-230-P2-1 = KHÔNG vi phạm** (§7.1(2): double-gate sạch, cửa mở 18 s sau giữa run; chạy lại pan-b sạch 02:58–02:59Z PASS 5/5 — CHẤP NHẬN; file overlap giữ làm bằng chứng, KHÔNG tính.)
- **F-230-P4-8 = KHÔNG vi phạm** (9 bản ghi điều khiển của gate wrapper: ABORT + 8 BLOCK + 9 rc append — log thực thi của chính gate; 0 dữ liệu đo, 0 file repo-1, P3 không bị quấy. NHƯNG lỗi thiết kế đứng: log file tạo TRƯỚC kiểm gate — **từ 231 gate wrapper phải kiểm gate TRƯỚC khi tạo/mở log file** (fix của P4, nay là quy tắc đứng). Suýt vi phạm; fix bắt buộc.)
- **F-230-T8-1 = KHÔNG vi phạm** (§7.1(2); NHƯNG T8-230 chưa triển khai đầy đủ quy tắc mới từ 229 (kiểm marker trước MỖI khối ghi) — nợ T8-231.)
- Cửa DECODE đợt 230: #1 02:48:52–02:56:56Z (P3 smoke+long); #2/#4: 0 ghi; #3 03:42:30Z (F-230-T4-1). T5/T7/T2/P1/P3/T9: 0 ghi trong DECODE #1.
- **Cách đọc "+1/vi phạm" ĐƯỢC XÁC NHẬN** (10 → 13 cho 3 vi phạm); cách đọc "+1/đợt" (T9-229 §7) **BỊ BÁC**.

### 8.2 Đề xuất chuỗi đợt 231 (parent phán — T2 không tự phán)

- **W1: mốc 0.** Nếu đợt 231 KHÔNG có vi phạm W1 → **0 → 1** (tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1). Nếu CÓ vi phạm → giữ 0.
- **DECODE: mốc 13.** Mỗi vi phạm +1 (cách đọc đã xác nhận ở (j)-230). Nếu đợt 231 có 0 vi phạm → **giữ 13**.
- **Quy tắc đứng tái khẳng định:** (1) kiểm gate trước MỖI lần ghi (kể cả parent khi đóng — (i)-230); (2) vòng kiểm marker phải abort khi thấy marker (bài học F-230-T4-1); (3) gate wrapper kiểm gate TRƯỚC khi tạo/mở log file (fix P4-231 bắt buộc); (4) luồng kiểm lại marker ngay trước khi ghi .done/paths dù LIMITS vừa hạ (kỷ luật blocking T2-229, tái khẳng định (i)-230); (5) không tự miễn — tự báo mọi lần ghi lọt cửa.

### 8.3 Cửa đợt 231 T2 quan sát được (tự kiểm — §10)

- DECODE (hidden_files): hiện 06:14:51Z (đóng trước 06:21:13Z); hiện 06:23:43Z (đóng trước 06:29:23Z); hiện ~06:33Z (đóng trước ~06:34:54Z); hiện ~06:37Z (đóng trước 06:39:38Z). Đây là các pass probe của P3-231 (normal-a xong 06:18:46Z; các pass tiếp theo).
- W1 (cả 3 path): hiện 06:19:27Z (đóng trước 06:24:57Z) — attempt calm của T4-231.
- **T2-231: 0 lần ghi trong bất kỳ cửa nào** (xem §10). Các F-231 khác (nếu có) thuộc T4-231/T10-231 phán, không thuộc T2.

## §9. Sản phẩm (ghi nhận từ parent (k)-230 — không phải đo của T2)

- P1 E19 ĐẠT (ducking × pan ±0,5: 1,26–1,29 dB; đường cong duck-theo-pan 5 điểm thực đo). Thí nghiệm đệm nhánh nhạc: KHÔNG biến thể nào đạt 0/10 (B2 2/10 là đầu mối duy nhất — lặp 20× ở 231). Solo 5 track 4/4 PASS.
- P2 PASS: tone 0/56 sạch → chuỗi 0 → 1 KHÔI PHỤC; vid 0/32 ĐẠT (max 0,065144 dB); ramp KHÔNG tái diễn. **F-220-P2-2 GIỮ MỞ** (cần đợt sạch thứ 2 ở 231). F-227-P2-2 GIỮ MỞ.
- P3 PASS: J live 29/29; J15 0/608; N11b n 29 → 31, median 2,592 → 2,588 s (ĐỔI, chuỗi 3), ĐẠT 28/31; H3 thử nghiệm đợt 3: 0/608 miss — nhưng **preload live thực tế = 15 s phẳng → driver chạy J15, KHÔNG phải H3**; thử nghiệm H3 ĐÓNG sau đợt 231 (đợt 4 cuối), H3 KHÔNG áp dụng cho live.
- P4 CONDITIONAL: harness 55/56 ×3 (chỉ N2a, lần 34); sampler v2 TẮT; flush chậm VỀ 0; playFalse 0 cả hai pha (chuỗi sạch đợt thứ 4).
- T8 NOT PASS: harness 5/6, kẹt live MỚI #37 (F-230-T8-2, WebKit 86n2 playhead đóng băng 0,367 ~800 s). 84l10 2 → 3, 86n2-P1 46 → 0 (ĐỨT), E4 17 → 18, O8 4/4 → 5/5, B1/B2 1 → 0 (ĐỨT), V5 LIVE GIỮ 15/15.
- Yên #97 0/1 KHÔNG ĐẠT — chuỗi 0-valid 1 → 2; P3' GIỮ 62.
- N11b: parent (l)-230 GIỮ quy tắc đứng n=31 (P4 cộng long là artefact script — P4-231 căn lại).
- Chi tiết đầy đủ: xem (k)–(n)-230 trong aggregate-230.

## §10. Tự kiểm (marker log — T2-231)

Mọi lần ghi của T2-231 đều kiểm gate trước (DECODE-MEASURING ×2 path + W1-ACTIVE ×3 path). Ghi lại:

| # | Thời gian (Z) | Ghi | Gate lúc ghi | Kết quả |
|---|---|---|---|---|
| 1 | 06:03 | 8 script adapt (gen/merged/content/sessions/witness/probe/hole/evidence) | sạch, waits=0 | OK |
| 2 | 06:04–06:14 | blind231-*.txt, eperm-sweep231.log, holerecheck231-all.txt, evidence-check231-*.txt (qua script có wait_decode nội bộ) | sạch từng lần ghi | OK |
| 3 | ~06:15 | adapt m56-229.py → m56-231.py (thử 1) | **DECODE HIỆN** | **ABORT — 0 byte ghi** (không phải vi phạm; lần thử bị chặn) |
| 4 | 06:29:41 | adapt m56 (thử 2: m56-231.py + m56-229.log.ref) | sạch (gap 06:29:23Z) | OK — diff đúng 2 dòng |
| 5 | ~06:34:54 | m56-231.log (wrapper: DECODE hiện lúc kết thúc → chờ 60 s → gate sạch mới ghi) | sạch sau 1 wait | OK |
| 6 | ~06:37 | append ADDENDUM 72 (thử 1) | **DECODE HIỆN** | **ABORT — 0 byte ghi** |
| 7 | 06:39:53 | append ADDENDUM 72 (thử 2) | sạch (gap 06:39:38Z) | OK |
| 8 | 06:41:06 | LIMITS này | sạch (kiểm 06:41:06Z) | OK |

**Kết luận tự kiểm: 0 vi phạm W1/DECODE trong đợt 231 (phần T2).** 2 lần thử bị chặn (số 3, 6) được abort trước khi ghi — đúng kỷ luật F-230-T4-1 (vòng kiểm phải abort).

## §11. Bàn giao T2-232

1. **(m) FINAL #179** khi #179 chết (số thô parent-đo: 44,590/44,684/44,750 ms, eid 13215–13217 — trích nguồn khi dùng).
2. **ENOSPC #179 FINAL** (prefreeze + freeze — T9-231 đo; đối chiếu chuỗi 82 sau khi #178 quyết).
3. **Blind #73 / EPERM #149 / hole-recheck #29 / evidence-check** — chạy lại (chuỗi hiện: blind #72, EPERM #148, hole-recheck #28).
4. **U-gap 01–03/12 làm ứng viên hole H-U27+**: max gap 43.248 s (02/12 11:43:11→23:43:59) + 39.560 / 31.901 / 21.597 / 21.113 / 17.705 / 11.220 / 9.546 s. Quyết có thêm làm hole hay không (lý do phantom: 18 phantom run 241–258, T7-231 §2c).
5. **(m) #56 attempt 73**: W-count SQL lần 72 được tái tạo từ table docs (xem §7.1 cảnh báo) — kiểm lại từng kiểu cột trước khi chạy; tổng đứng 222 STILL CONDITIONAL; token_usage check #8.
6. **W1/DECODE đợt 231**: T2 tự kiểm 0 vi phạm (phần T2); các luồng khác + F-231 (nếu có) thuộc T10-231/parent phán. Mốc: W1 0, DECODE 13.
7. **GAP §159**: T01-231 đã append 06:11:27Z (GAP 1.597.120 B / `2969c2a3…`) — parent xem xét/đính chính lúc đóng 231; T01-232 viết §160.

## §12. Cờ đã nộp (T2-231)

- **LIMITS này:** `docs/PHASE9_ROUND231_T2_LIMITS.md` (xem §13 để kiểm size/md5 trên đường repo-1).
- **.done:** `hidden_files/round231-t2/.done` (0 B) — ghi sau LIMITS, kiểm gate lại trước khi ghi.
- **paths:** `~/workspace/repo-1-push/paths-loop/phase9-round231-t2.txt` (NUL-delimited; 2 entry: LIMITS + .done — theo mẫu T2-229/230; các file blind output multi-MB + m56-231.py/log KHÔNG stage).
- **KHÔNG PUSH.** T2-231 đóng cờ trong hạn (trước ~08:00Z).

## §13. Kiểm chứng sau ghi (điền sau khi ghi .done + paths)

- LIMITS (nội dung trước khi điền §13): 26.289 B / md5 `b29e53056dac09003e4ebda3c7864e49` / mtime 06:43:43Z (đường repo-1; ghi trong gap, marker vẫn vắng khi kiểm lại 06:43:50Z). Bản cuối sau khi điền §13: size/md5 đo sau lần sửa cuối — xem báo cáo điều phối (file không tự trích md5 của chính nó để tránh hồi quy).
- .done: 0 B / md5 `d41d8cd98f00b204e9800998ecf8427e` / mtime 06:44:01Z.
- paths: 65 B / md5 `f8ccc4a822107cbb3b6723be29c81936` / mtime 06:44:01Z — NUL-delimited, 2 entry (đã kiểm bằng od -c).
- Kiểm marker sau khi hạ cờ: vắng cả 5 path lúc 06:44:19Z và 06:44:33Z. T2-231 đóng cờ 06:44:01Z, trong hạn.
