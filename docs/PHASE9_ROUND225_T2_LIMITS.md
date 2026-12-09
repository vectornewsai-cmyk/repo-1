# PHASE9_ROUND225_T2_LIMITS.md — Luồng T2 đợt 225 (m / ENOSPC / blind / EPERM)

- **Luồng:** T2-225 — (m)/ENOSPC/blind/EPERM. Session `c5454da0-90e8-45f7-a9c7-6489a5464ef5`; parent agent `f209ac25-b94c-4d13-b19f-a3d7511cebc2`.
- **Đợt:** 225 — Editing Core, Audio Mixer (đợt thứ 35 theo hướng mới). Mở lượt cron 09:35:51 +07 01/12/2026 (run 238), boot #169 → **#170 sau reboot giữa lúc mở đợt (~03:19:50Z)**.
- **Hạn cứng:** 05:35:51Z 01/12/2026; cờ nộp trước ~05:00Z. LIMITS này viết ~04:01Z.
- **KHÔNG push GitHub.** Chỉ stage; push chỉ khi user nói "push đi" từ main chat.

## Nguồn quyết (đã kiểm md5 TRƯỚC khi viết)

| Nguồn | Kích thước | md5 (8 ký tự đầu) | Kiểm lúc |
|---|---|---|---|
| aggregate-220 | 40.370 B | `82e10b4b` | 03:25:27Z + 03:58:30Z ✓ |
| aggregate-221 | 49.381 B | `4e2d74e6` | 03:25:27Z + 03:58:30Z ✓ |
| aggregate-222 | 47.705 B | `1f78e6ba` | 03:25:27Z + 03:58:30Z ✓ |
| aggregate-223 | 58.614 B | `33caa827` | 03:25:27Z + 03:58:30Z ✓ |
| aggregate-224 | 59.224 B | `b9a1833b` | 03:25:27Z + 03:58:30Z ✓ |
| GAP | 1.526.656 B → **1.540.043 B** | `31b740e3` → **`da0ecc2e`** | 03:25:27Z ✓ / 03:58:30Z — xem §9 |

- Cả 5 aggregate KHÔNG ĐỔI qua 2 lần kiểm. GAP đổi md5 giữa 2 lần kiểm do **T01-225 append §152 hợp lệ** (xem §9 — đã xác minh byte-identical, KHÔNG phải viết lại giả).
- KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. DB chỉ dùng để đối chiếu số thô (THÔ #168/#169, (m) #56) — và bản ghi DB "RUN 236 TIMEOUT" rid `c3b94057` là GIẢ (thuộc run 235), không được dùng.
- Tranh chấp tác giả 220–223/GAP VẪN CHƯA NGÃ NGŨ (xem (r)-224 + §152 GAP); chỉ dùng đúng các bản md5 trên.

## Tóm tắt quyết (verdict summary)

- **(m) FINAL #168 = 1 (STRONG); FINAL #169 = 1 (robust). n: 81/95 → 82/96 → 83/97.**
- **ENOSPC: #168 UNDETERMINED; #169 UNDETERMINED. Chuỗi 72 → 73 → 74; tập chưa-xác-định 16 → 17 → 18 = {#150–#157, #159, #160, #162–#169}; chuỗi liên tiếp 6 → 7 → 8 (#162–#169).**
- **Blind #68 xong:** B1 03:47:39Z; merged 22.476 second-marks; U UNION-B max gap 8.372 s (mở); R 1.211 s (mở); S 591 s (đóng); T 38 s (đóng). Hole-recheck #24: NEW=0 mọi lỗ. Evidence-check: 0 mới mất; survivor #100 vẫn MISSING 0/6.
- **EPERM #144: sóng TẮT, lần thứ 9 liên tiếp (#136–#144).**
- **(m) #56 attempt 67: +0. TỔNG GIỮ 222, STILL CONDITIONAL.** Phát hiện mới: `agent.token_usage` bị WIPE lần thứ 2 (3.009 → 0).
- **(q): T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.**
- **Luật W1 SIẾT (mới, §7 — nợ đứng từ (d)-224):** ghi nhẹ trong cửa W1 phải khai báo trước + kiểm marker, nếu không tính vi phạm. Log chỉ ghi ngoài cửa W1.
- **Tự kiểm DECODE của T2-225: 0 vi phạm** (xem §8).
- **F-225-T2-1 (tự báo, xem §8):** ghi LIMITS hoàn tất 04:02:55Z, 18 s sau khi W1 mở (04:02:37Z) — near-miss do tool latency; đã kiểm marker CLEAR 04:01:18Z + đã khai báo trước; đề nghị parent phán KHÔNG vi phạm (parent quyết chuỗi W1).

## §1. (m) — FINAL #168 = 1 (STRONG), FINAL #169 = 1 (robust); n 81/95 → 83/97

**Phương pháp (đứng, từ T2-223 LIMITS §(m)):** envelope **[THÔ−3,51; THÔ+0,13]**, cửa sổ **[33; 49,8]**; E = THÔ − (d+φ); FINAL 1 chỉ khi toàn bộ envelope trong cửa sổ, 0 chỉ khi toàn bộ ngoài cửa sổ, còn lại UNDETERMINED. THÔ = created_at − btime, chỉ từ bảng `scheduler.events`.

### FINAL #168 = 1 (STRONG)

- **THÔ #168 đối chiếu độc lập mới qua muse.db (T2-225):** 44,255 / 44,373 / 44,473 (eid 12740–12742; created 23:18:45.255458 / .373331 / .4733Z 30/11; job vcut-build-loop, run 236, rid `8876fe84` — run 236 FAILED theo T7-224/parent-224; các event requeued_after_restart / dispatched / reattached_after_restart). #167 THÔ cũng đối chiếu lại: 34,717 / 34,895 / 35,007 (eid 12713–12715) — khớp (m)-223.
- **d+φ #168 = +0,515 / +0,559** (T2-224 đo).
- **E mean:** 43,740 / 43,858 / 43,958. **E median:** 43,696 / 43,814 / 43,914.
- **Envelope:** [40,745; 44,385] / [40,863; 44,503] / [40,963; 44,603] — toàn bộ trong [33; 49,8] → **FINAL #168 = 1, STRONG**.
- **Ngưỡng lật:** cần d+φ > +7,745 hoặc < −5,415 mới lật được (d+φ thực đo chỉ ~+0,5) → không nhạy với sai số đo.

### FINAL #169 = 1 (robust)

- **THÔ #169 (truy vấn mới đợt này):** 44,203 / 44,339 / 44,605 (eid 12770–12772; created 01:19:23.203401 / .339258 / .604678Z; job vcut-build-loop, run 237, rid `76b53138` — run 237 TIMEOUT theo parent-224; các event requeued_after_restart / dispatched / reattached_after_restart).
- **Envelope-only (chưa trừ d+φ):** [40,693; 44,333] / [40,829; 44,469] / [41,095; 44,735].
- **Ngưỡng lật:** cần d+φ > +7,693 hoặc < −5,467. Trường hợp xấu nhất |d+φ| ≤ 1,3 → envelope [39,393; 46,035] vẫn nằm trọn trong [33; 49,8] → **FINAL #169 = 1, robust** (envelope-only + đối chiếu boot-kế).
- **Đối chiếu bằng d+φ #170 (đo trực tiếp §3, +1,010/+1,006):** E ≈ 43,19 / 43,33 / 43,60 — sâu trong cửa sổ. Khớp.
- **SYS #169 KHÔNG đo được** (journal mất theo reboot #170; không cần cho FINAL — đã robust bằng envelope-only).

### n

- **n: 81/95 → 82/96 (#168) → 83/97 (#169).**

## §2. ENOSPC — #168 UNDETERMINED, #169 UNDETERMINED; chuỗi 72 → 74

**Nền (parent §14.2-224 (c)):** chuỗi **72**, tập chưa-xác-định **16** = {#150–#157, #159, #160, #162–#167}, chuỗi liên tiếp **6** (#162–#167). Định nghĩa đứng: chuỗi = tổng số boot đã có ENOSPC FINAL được quyết (xác định HOẶC KHÔNG XÁC ĐỊNH fail-closed). Quy tắc prefreeze TÁI KHẲNG ĐỊNH (số đo prefreeze = FINAL đã xác định; số giữa đợt/thủ công = chỉ số cuối biết).

### #168: UNDETERMINED

- **Số cuối biết 100 @01:15:07Z** (T9-224 giữa đợt 224; cả hai grep khớp; diễn biến chuỗi 73 @00:43:44Z → 74 @00:44:24Z → 100 @01:15:07Z, ~0,86/phút).
- Chết 01:18:39Z; **đuôi 3m32s không quan sát được**, số vẫn đang tăng → **UNDETERMINED** (thực hành fail-closed: #164/#165/#166 đều UNDETERMINED dù có số prefreeze).

### #169: UNDETERMINED

- **Số cuối biết 28 @01:52:31Z prefreeze** (T9-224; cả ba grep 28/28/28; diễn biến chuỗi 0 @01:20:22Z → 22 @01:45:03Z → 28 @01:52:31Z, ~0,87/phút).
- Chết 03:19:50Z; **đuôi 87m19s không quan sát được** → **UNDETERMINED**.

### Kết quả

- **Chuỗi 72 → 73 (#168) → 74 (#169). Tập 16 → 17 → 18 = {#150–#157, #159, #160, #162–#169}. Chuỗi liên tiếp 6 → 7 → 8 (#162–#169).**

## §3. Drift / phi #170 + SYS #170 (đo trực tiếp 03:31Z 01/12/2026; script `round225-t2/drift225.py`, `phi225.py`)

- **Drift n=15:** mean **+0,224**, median **+0,220**, min −0,217, max +0,712. **TRUNC-BRACKET d ∈ [+0,712; +0,783) VALID** (spread 0,929 < 1).
- **Phi:** median **+0,786**, range [+0,785; +0,787].
- **d+φ #170 ≈ +1,010 / +1,006**; bracket [1,497; 1,570).
- **SYS #170 = 1796095209 (btime +19 s)**; journal first entry 1796095209.68 = +19,68 s; /proc/1 mtime +19 s.
- **Bàn giao:** FINAL #170 theo mẫu own-boot thuộc T2-226; FINAL #169 theo mẫu next-boot dùng d+φ #170 (đã làm xong ở §1).

## §4. Blind #68

- **B0 = 2026-11-21T11:15:18Z (1795259718). B1 = 2026-12-01T03:47:39Z (1796096859). Cửa sổ 837.141 s.**
- **Gen:** chạy lại 03:47:40Z (không tee — xem §8), session `proc_a3d009b342ec`, xong 03:50:16Z, exit 0. Mọi lần ghi đều kiểm gate trước (DECODE/W1 clear, waits=0).
- **Per-scope (mtime trong [B0, B1]):** repo-1 **12.649** file (7 s, stderr 0); hidden_files **30.515** (25 s, stderr 0); outside **33.532** (124 s, stderr 1 dòng: `find: '/home/hatch/.stagged-uploads': Permission denied` — như mọi đợt); tmp **1.585** (0 s, stderr 0 — tăng từ 0 đợt 224: file tạo sau reboot #170 03:19:50Z bởi các luồng đợt 225; U-tail tmp=1.560 trong 19m07s cuối trước B1); fifth scope **28**.
- **Merged unique second-marks: 22.476** (đợt 224: 22.075, **+401**).
- **Merged gaps (floor 1.147 s):** R **1.344 s MỞ** (11:15:18 → 11:37:42 21/11); S **3.235 s MỞ** (13:01:51 → 13:55:46 21/11); T **627 s ĐÓNG**; U **9.316 s MỞ** (15:00:33 → 17:35:49 24/11). Không có lỗ mới ở mức merged — các max gap giữ nguyên như đợt 224.

### UNION-A (file + content)

- R: 12 marks, max gap **1.222 s MỞ** (11:15:18 → 11:35:40, dpkg). S: 647 marks, **817 s ĐÓNG**. T: 356 marks, **38 s ĐÓNG**. U: 39.467 marks, **9.316 s MỞ**.

### UNION-B (UNION-A + system head marks)

- R: 13 marks, max gap **1.211 s MỞ** (+ #64-head 11:15:29Z). S: 648 marks, **591 s ĐÓNG** (+ #65-head 14:35:12Z). T: **= UNION-A (356 marks, 38 s ĐÓNG)** — không có system head nào rơi trong T nên script không in section riêng (cả 224 cũng vậy — không phải lỗi). U: **39.550 marks, max gap 8.372 s MỞ** (15:00:33 → 17:20:05Z 24/11 — cea-head 17:20:05Z chẻ lỗ file 9.316 s; lỗ thứ 2: 8.109 s, 26/11 18:12:52 → 20:28:01).
- R VARIANT UNION-B + dispatch 11:35:51Z (DB, không tính vào union): 14 marks, max gap 1.211 s MỞ.
- **U UNION-B +749 so với 224 (38.801):** +747 file/content (gồm các entry watcher/sampler đợt 223 được khôi phục — xem F-225-T2-3 dưới — + file mới đợt 224/225) + 2 head mới (SYSC71C #168, SYS460E #170).

### Sessions (blind225-sessions.py, gaps R 11:15:29–11:35:56Z, U 15:00:33–17:35:49Z 24/11)

- **Exec-logs có mtime trong cửa sổ: 465** (lần chạy sessions 03:51:40Z) / **467** (lần chạy witness ~03:51:45Z) — chênh +2 là tăng trưởng thật trong lúc đợt đang chạy (exec-log mới xuất hiện giữa hai lần chạy cách nhau vài giây), không phải mâu thuẫn. So với 224: 458 (witness) — tăng phù hợp với hoạt động đợt 225.
- **Jump witness #64–#68: 0; #69–#86: 1 mỗi cái** — cùng một log `proc_51e34bd803ac` (agent `93d0058d`, điều phối-224; content 2026-11-21T19:16:47–2026-11-30T08:59:30, mtime 2026-11-30T09:00:17).
- Exec-logs có content timestamp trong R union max gap: **0**. Trong U file max gap: **1** (`proc_a6a1bc9e3946`, 2026-11-24T15:29:48Z — như đợt 224).
- Exec-logs mtime trong R/S/T: 0/0/0; trong U: 465.
- Head/tail: R-head 0; R-tail repo-1=2 / hidden_files=51; S-head 5/118/9; S-tail 0/38/0; T-head 4/135/98; T-tail 1/42/1; U-head 0/5/0; U-tail repo-1=35 / hidden_files=476 / outside=74 / tmp=1560 / fifth=1.

### Witness (witness225.py)

- Exec-logs có mtime trong cửa sổ: **467**. Skipped quote-marker logs (output phân tích T2, không phải hoạt động): **3**.
- **#100: 1** (`proc_51e34bd803ac` — content spans 03:09:07Z). **#167: 4** (đợt 224: 5 — xem dưới). **#168: 5** (`proc_3f732e6cee9a` + `proc_c886b8fbce40` + `proc_c6a15d755e34` + `proc_319649b665f7` + `proc_c0d28527740c`). **#169: 3** (`proc_3f732e6cee9a` + `proc_319649b665f7` + `proc_c0d28527740c`).
- **#167 5 → 4:** `proc_c204fcec0e54.log` đã bị xóa giữa B1-224 và B1-225 (find toàn cây 03:58Z: NOT FOUND — cả thư mục agent đã bị purge). Đây là xóa log cũ, không tạo lỗ mới (evidence-check §4 dưới vẫn 0 mới mất — file này không nằm trong 189 blind list).
- Ghi chú parse: `proc_3f732e6cee9a` (agent `0b2c1f5e`, log của parent-224, mtime 2026-12-01T00:16:00Z) — content-span end 23:53:14Z là giờ pre-fill §14.2-223 được trích dẫn (30/11), artefact của timestamp không ngày, không phải sự kiện ngày 01/12.

### Content (blind225-content.py)

- **F-225-T2-3 (đính chính script):** content.py-224 đã BỎ SÓT các entry watcher/sampler đợt 223 dù file tồn tại (`round223-t56/replay-watch-223.log` 28.639 B; `round223-t9/ram-sampler.log` 12.490 B; blind223-content.py CÓ chúng, blind224-content.py làm mất). Đã khôi phục trong content225.py. Do đó merged-224 UNION-A/B đếm thiếu content mark đợt 223 — verdict max-gap không bị ảnh hưởng (các dòng 223 là 30/11, sau lỗ max 24/11).
- Thêm **SYSC71C** (#168 head, T2-224 trực tiếp: journal first 23:18:20.154Z = +19,2 s, wtmp +18 s, /proc/1 +18,5 s — tiền lệ late-add F-193-T2-1/F-194-T2-3) và **SYS460E** (#170 head, T2-225 trực tiếp); #169 head KHÔNG thêm (không có đo trực tiếp, F-187-T2-3).
- `MY_AGENT_DIR_225` = `/home/hatch/workspace/agents/c5454da0-90e8-45f7-a9c7-6489a5464ef5/exec-logs` — thư mục CHƯA tồn tại (chưa có proc log của chính mình trong cửa sổ; áp dụng content-marker skip).

### Hole-recheck #24 (hole-recheck225.py; W đóng băng ở round222-t2, deliberate)

- **NEW=0 cho MỌI lỗ:** H-R1, H-R1-old, H-S1–S4, H-T1–T2, H-U1–U26, H-E1-88. Toàn cây có 97.267 file mtime trong union range (find stderr 1 dòng: .stagged-uploads).
- Known merged marks (list đợt 222 trước): 21.111; #88? base seconds 557. Float-trap đã biết (NEW=0): H-S3 1, H-U2 1, H-U3 10, H-E1-88 323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3, H-U17 3, H-U22 3, H-U23 1.
- Output stage tại `/tmp/holerecheck225-all.txt` trước, copy vào round225-t2 sau gate check mới (F-217-T2-5) — đã copy 03:58:30Z (13.752.129 B).

### Evidence-check (evidence-check225.py)

- **41-list:** unique exec-log paths trong 189 logs: 41; missing trong hồ sơ 193: 132; missing trong hồ sơ 224: 41; **225: present 0; MISSING 41; NEW missing từ 224: 0**.
- **349-list:** exec-log paths trong 189 blind lists: 349; missing trong 224: 349; **225: present 0; MISSING 349; NEW missing từ 224: 0**.
- **Survivor #100 `proc_34889a901a7e` (agent `f2d919d6`) vẫn MISSING — 0/6** (mất file cuối cùng giữa đợt 193 và 194). Ứng viên `proc_e606d7b4f921` / `proc_e0c4ed13d7cd` vẫn missing.

## §5. EPERM #144 — sóng TẮT, lần thứ 9 liên tiếp (#136–#144)

- **Probe 03:48:31Z, boot #170 (460e2ba4):** tmp+ws ok=2 fail=0. Boot #169 KHÔNG có probe (sinh sau khi T2-224 probe #168 lúc 00:58:10Z; chết 03:19:50Z trước khi T2-225 probe).
- **Sweep cửa sổ [00:58:10Z, 03:48:31Z]:** 206 file *.log, 1 file có hit — exec-log của chính T2-224 `proc_8e833931951e.log` (agent `1ed86b9b`), "sóng EPERM đã tắt" ×1. Tổng 1 occurrence, toàn bộ là "đã tắt" → **sóng TẮT, lần thứ 9 liên tiếp (#136–#144)**.
- Log probe: `hidden_files/eperm-probe-v2.log` + heartbeat (theo mẫu đứng).

## §6. (m) #56 — attempt 67: +0; TỔNG GIỮ 222, STILL CONDITIONAL

- **W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].**
- **DB totals (kiểm TRƯỚC W-counts, theo F-202-T2-2; truy vấn mới 03:39Z 01/12/2026):** thread_actions **10.835** (không đổi so với attempt 66); message_threads **1.002** (không đổi); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.447 → 5.408 (−39, purge/compaction)**; **agent.token_usage 3.009 → 0 (WIPE LẦN THỨ 2 — min/max created_at NULL/NULL xác nhận bảng rỗng; lần wipe 1 đã khôi phục ở attempt 66, nay lại rỗng)**; resume_projection **79.554 → 80.198 (+644; count(*) chạy được, không timeout)**.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-s / created-ms / updated). Schema **194 tables** (đếm từ schema.md). Pool fully exhausted.
- **File-based (m56-225.py, chạy 2 lần — kết quả trùng khớp; log `m56-225.log`):** (vii) **330** file mtime trong D, max mtime 2026-11-20T20:15:33.130Z (max đã biết 20:19:34Z — ngoài ~/workspace); (viii) **0** exec-log trong D; (vii-b) files 20:16:00–20:17:00Z: trống; (vii-c) files 20:19:30–20:19:40Z: trống.
- **Kết luận: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 67: +0.** Wipe token_usage lần 2 không tạo hướng mới (W vẫn 0).
- W-count columns: thread_actions.created_at (text ISO), message_threads.created_at+updated_at (text ISO), user_state 6 cột (accessed_at_ms, last_accessed_at, pinned_at, last_opened_at_ms, sharing_updated_at_ms, sharing_accept_reported_at_ms), embedding_models.created_at, client_rendering.declared_at, null_state_seed.seeded_at_ms, chat_preferences.active_root_cleared_at_ms, message_mailbox.accepted_at (clxvi), agent_message_token_usage.created_at bigint s (clxx). Chi tiết DB + file-based: xem ADDENDUM 67 trong `m56-225.py`.

## §7. LUẬT W1 SIẾT (MỚI — nợ đứng từ (d)-224) + LUẬT DECODE (nhắc lại)

### Luật W1 siết — có hiệu lực từ đợt 225

1. **Ghi nhẹ trong cửa W1 phải KHAI BÁO TRƯỚC + KIỂM MARKER.** Mọi lần ghi (kể cả ghi nhẹ: log, .done, file nhỏ) nằm trong một cửa W1 đã công bố phải được khai báo trước trong kế hoạch/LIMITS của luồng VÀ kiểm marker ngay trước khi ghi. **Ghi nhẹ không khai báo trước trong cửa W1 = VI PHẠM** (tính như ghi nặng).
2. **Log chỉ ghi ngoài cửa W1** ((e)-224): các luồng viết log CHỈ ngoài cửa W1 — không có ngoại lệ "ghi nhẹ".
3. **Heavy work dừng khi marker mở giữa chừng** (§7.3 đứng): nếu DECODE/W1 mở trong lúc một tác vụ nặng đang chạy, dừng tác vụ đó.

**Lý do:** lần thứ 2 liên tiếp một luồng tự báo ghi nhẹ trong cửa (F-223-T2-3, F-224-T56-3). Phán (e)-224 (F-224-T56-3 KHÔNG tính vi phạm) là lần khoan dung CUỐI CÙNG — từ đợt 225 luật siết áp dụng đầy đủ, không còn khoan dung cho ghi nhẹ không khai báo.

### Luật DECODE (có hiệu lực từ đầu đợt 224 — nhắc lại)

- **Mọi lần ghi trong cửa DECODE-MEASURING mà không kiểm marker trước = VI PHẠM** (luật phán hành vi ghi, không phán hậu quả). Tiền lệ: F-224-T2-1 VI PHẠM (T2 tự báo) → chuỗi DECODE riêng 2 → 3. F-224-P1-2 KHÔNG vi phạm (chỉ đọc). Luật DECODE mới (§7 T2) đã được parent CHẤP NHẬN, áp dụng đầy đủ từ đợt 225.

## §8. Tự kiểm W1/DECODE của T2-225 — 0 VI PHẠM

- **Gate check (tất cả CLEAR) trước mọi lần ghi:** 03:25, 03:29, 03:31, 03:32, 03:46, 03:47, 03:48, 03:50, 03:51, 03:55, 03:58, 04:01Z (kiểm cả 3 đường DECODE-MEASURING + 3 đường W1-ACTIVE + windows.md của T4-225).
- **Cửa DECODE-MEASURING 03:33:14Z – ~03:42:30Z** (P3-225 smoke+long): **0 lần ghi của T2-225 trong cửa** — chỉ đọc (truy vấn DB, đọc file). Mọi lần ghi đều kiểm gate trước.
- **Gen blind:** lần chạy đầu bị KILL (lo ngại tee sẽ ghi file log không qua gate trong cửa DECODE); chạy lại 03:47:40Z không dùng tee, session `proc_a3d009b342ec`, xong 03:50:16Z exit 0.
- **W1:** không thấy marker nào ở bất kỳ lần kiểm nào cho tới 04:01:18Z; T4-225 mở cửa **W1-START 04:02:37Z** (boot 460e2ba4, tag attempt1-460e2ba4), hạ ~04:06:44Z, mở lại ~04:07:20Z (attempt 2) — xem F-225-T2-1 dưới. Thư mục round225-t4 lúc đầu chỉ có script, chưa có W1-ACTIVE/windows.md.
- **F-225-T2-1 — TỰ BÁO (near-miss, parent phán):** lần ghi LIMITS (22.308 B) hoàn tất **04:02:55Z, 18 s SAU khi W1-ACTIVE mở (04:02:37Z)**. Gate check **04:01:18Z CLEAR** ngay trước khi ra lệnh ghi; lần ghi đã khai báo trước (deliverable trong brief); lệnh ghi bắt đầu trước khi marker mở nhưng tool latency (~97 s từ check tới hoàn tất) khiến file hoàn tất trong cửa. **Đề nghị của T2: KHÔNG tính vi phạm** (đã kiểm marker trước khi ghi + đã khai báo; không có lần ghi nào được khởi xướng sau khi marker xuất hiện) — **parent quyết; nếu parent phán vi phạm thì chuỗi 0-vi-phạm W1 (0 → 1 từ đợt 224) VỀ 0.** Bài học: với file lớn, kiểm marker LẠI ngay trước khi ghi và giữ khoảng check→ghi tối thiểu; lần ghi dài có thể bị marker mở giữa chừng. (F-225-T2-3 là đính chính script content.py-224, không phải vi phạm luật.)

## §9. Provenance / reboot giữa đợt / kiểm ổn định nguồn

- **Reboot giữa lúc mở đợt (parent cập nhật 03:25Z):** boot **#169 chết ~03:19:50Z (sống 7.271 s)**; boot **#170 MỚI**, btime **1796095190**, boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`. #169 giờ là boot đã chết (FINAL #169 đã quyết ở §1 từ dữ liệu đầy đủ); #170 là boot mới cần theo dõi. T01-225 survey #170 lúc 03:25–03:31Z (12 nguồn khớp từng số — xem §152 GAP).
- **Kiểm ổn định nguồn lần 2 (03:58:30Z):** 5 aggregate KHÔNG ĐỔI (md5 khớp brief). **GAP đổi 31b740e3 (1.526.656 B) → da0ecc2e (1.540.043 B)** — nguyên nhân: **T01-225 append §152 hợp lệ lúc 03:43:37Z (+13.387 B)**; đuôi GAP byte-identical với `round225-t01/section152.md` (13.386 B + 1 newline phân cách); `append152.py` mtime 03:34:16Z; §150/§151 nguyên vẹn (đã spot-check). Nội dung §152 khớp quyết parent §14.2-224 (59.224 B / b9a1833b, parent-224 = 254, ENOSPC 71→72, DECODE 2→3, "đợt 224 SẠCH thứ 19", tranh chấp CHƯA NGÃ NGŨ). **KHÔNG phải viết lại giả — ghi nhận cả hai md5; quyết (m)/ENOSPC/(q) trong LIMITS này không phụ thuộc vào byte GAP sau append.**
- **MEMORY.md bị xóa 5 mục Đợt 219–223 (~03:55Z, system file-watcher diff).** T2 KHÔNG tự khôi phục (MEMORY.md không phải nguồn quyết của T2; parent là người khôi phục ở đợt 222). Ghi nhận làm bằng chứng; parent xử lý.
- **Tranh chấp tác giả 220–223 + tổng điền sẵn (28 hoặc 29) + tổng viết-lại-sau-đóng (5 hay 7) VẪN CHƯA NGÃ NGŨ** (theo (r)-224 + §152 GAP). T2 không phán bên nào đúng.

## §10. Bàn giao cho T2-226

- **(m):** FINAL #170 theo mẫu own-boot thuộc T2-226 (THÔ #170 truy vấn mới từ scheduler.events; d+φ #170 ≈ +1,010/+1,006 ở §3). FINAL #171 theo mẫu next-boot dùng d+φ #171 (T2-226 đo). **SYS #170 = 1796095209.** (m) n hiện **83/97**.
- **ENOSPC baseline:** chuỗi **74**, tập chưa-xác-định **18** = {#150–#157, #159, #160, #162–#169}, chuỗi liên tiếp **8** (#162–#169). ENOSPC #170: đọc số prefreeze từ LIMITS T9-225 (T2-226 đối chiếu).
- **(m) #56:** tổng **222**, attempt tiếp theo **68** (W/D đóng băng ở 20/11/2026; token_usage đã wipe lần 2 — theo dõi xem có khôi phục lại không).
- **Blind #69; EPERM #145** (chuỗi sóng TẮT hiện 9 — #136–#144).
- **(q):** T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257 (parent quyết lúc đóng).
- **Watcher/postboot #170:** F-224-T8-5 VẪN MỞ (T56-225 respawn watcher + postboot sau reboot giữa đợt; POSTBOOT #170 UNKNOWN lúc 03:30Z).
- **Nợ đứng mang sang:** luật W1 siết (§7) áp dụng đầy đủ từ đợt 225; các luồng ghi log CHỈ ngoài cửa W1.
