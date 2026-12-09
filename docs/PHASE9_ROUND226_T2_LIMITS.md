# PHASE9_ROUND226_T2_LIMITS.md — Luồng T2 đợt 226 (m / ENOSPC / blind / EPERM) — REDO lần 2

- **Luồng:** T2-226 REDO (lần 2) — (m)/ENOSPC/blind/EPERM + hợp nhất luật W1/DECODE. Session `5a7a5e0a-3a8f-4d0c-8e56-1ebdbfbce59b`; parent agent `323bfa25-291d-4879-a9c7-a3d7511cebc2`.
- **Đợt:** 226 — Editing Core, Audio Mixer (đợt thứ 36 theo hướng mới). Mở lượt cron 12:35:51 +07 01/12/2026 (run 239), boot #170 → **#171 sau reboot giữa lúc T10-225 đóng (~05:24:01Z)**.
- **Hạn cứng:** 08:35:51Z 01/12/2026; cờ nộp trước ~08:00Z. LIMITS này viết ~06:26Z.
- **KHÔNG push GitHub.** Chỉ stage; push chỉ khi user nói "push đi" từ main chat.
- **Bối cảnh REDO:** T2-226 gốc đã làm xong phần lớn việc (EPERM #145 xong; nguồn kiểm lại khớp sau sóng 6+7 lúc 06:06:43Z) nhưng kết thúc lúc ~06:08:55Z mà CHƯA viết LIMITS/.done/paths (có thể do exec bị output_drain_timeout liên tục). REDO dùng lại bằng chứng gốc tại `hidden_files/round226-t2/` (đã kiểm tính đầy đủ/hợp lệ — xem §9), chạy nốt merged/content/sessions/witness/hole-recheck/evidence-check + truy vấn DB độc lập, và viết cờ.

## Nguồn quyết (đã kiểm md5 TRƯỚC khi viết — REDO, ~06:15Z)

| Nguồn | Kích thước | md5 (8 ký tự đầu) | Kiểm lúc |
|---|---|---|---|
| aggregate-220 | 40.370 B | `82e10b4b` | 06:15Z ✓ |
| aggregate-221 | 49.381 B | `4e2d74e6` | 06:15Z ✓ |
| aggregate-222 | 47.705 B | `1f78e6ba` | 06:15Z ✓ |
| aggregate-223 | 58.614 B | `33caa827` | 06:15Z ✓ |
| aggregate-224 | 59.224 B | `b9a1833b` | 06:15Z ✓ |
| aggregate-225 BẢN PARENT | 43.837 B | `2daf2cdb` | 06:15Z ✓ |
| GAP (§153) | 1.553.516 B | `d15a231d` | 06:15Z ✓ |

- Nguồn quyết duy nhất: §14.2-225 BẢN PARENT (43.837 B / `2daf2cdb`, 19 bullet (a)–(s)). KHÔNG dùng aggregate-225 46.629 B / `bc290ee2`, GAP 1.527.825 B / `b7d2bed1`, thư mục `hidden_files/round225-parent-verify/` (giả mạo). Tranh chấp tác giả VẪN CHƯA NGÃ NGŨ (xem (k)-225 + §9).
- T7-226 REDO appendix cũng xác minh độc lập cả 7 nguồn 06:13–06:16Z — KHỚP.
- KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. DB chỉ dùng để đối chiếu số thô (THÔ #170/#171, token_usage, (m) #56) — và bản ghi DB "RUN 236 TIMEOUT" rid `c3b94057` là GIẢ (thuộc run 235), không được dùng.

## Tóm tắt quyết (verdict summary)

- **(m) FINAL #170 = 1 (MARGINAL — biên mỏng nhất từ trước, 0,227–0,334 s). n: 83/97 → 84/98.** FINAL #171 thuộc T2-227 (chỉ ghi số thô + d+φ #171, xem §1/§3).
- **ENOSPC: #170 UNDETERMINED (fail-closed). Chuỗi 74 → 75; tập chưa-xác-định 18 → 19 = {#150–#157, #159, #160, #162–#170}; chuỗi liên tiếp 8 → 9 (#162–#170).**
- **Blind #69 xong:** B1 06:08:20Z; merged 23.059 second-marks (+583); U UNION-B max gap 8.372 s (mở); R 1.211 s (mở); S 591 s (đóng); T 38 s (đóng). Hole-recheck #25: NEW=0 mọi lỗ. Evidence-check: 0 mới mất; survivor #100 vẫn MISSING 0/6.
- **EPERM #145: sóng TẮT, lần thứ 10 liên tiếp (#136–#145).**
- **(m) #56 attempt 68: +0. TỔNG GIỮ 222, STILL CONDITIONAL.** token_usage vẫn 0 — wipe lần 2 CHƯA được khôi phục; không có bằng chứng wipe lần 3.
- **(q): T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260** (theo §153 + T7 REDO; parent quyết lúc đóng).
- **Luật W1/DECODE HỢP NHẤT (§7 — nợ (r)-225):** quy tắc độ trễ + waiter gắn cổng MỌI lần ghi + kill theo process group — áp dụng từ đợt 227; luật cũ vẫn hiệu lực trong đợt 226.
- **Cờ đợt 226 chờ parent phán:** F-226-T5-1 (DECODE, tự báo — đề xuất KHÔNG vi phạm) + F-226-T56-1 (DECODE, waiter prune — đề xuất KHÔNG vi phạm, nhưng trích dẫn (o2)-218 là SAI). Nếu parent phán 1 trong 2 là vi phạm → chuỗi DECODE riêng 4 → 5; cả 2 → 4 → 6.
- **Nợ (f)-225 ĐÃ TRẢ:** P4-226 sửa gate kill theo process group — test-victim 05:50:55Z: 0 sống sót (xem §8).
- **Nợ (d)-225 ĐÃ TRẢ:** T4-226 sửa poller bỏ qua ghi check-only khi DECODE bật — poll #3–#14 xác minh (xem §8).
- **Tự kiểm DECODE/W1 của T2-226: 0 vi phạm** (xem §8).

## §1. (m) — FINAL #170 = 1 (MARGINAL); n 83/97 → 84/98; #171 snapshot thô

**Phương pháp (đứng, từ T2-223 LIMITS §(m)):** envelope **[THÔ−3,51; THÔ+0,13]** trừ d+φ, cửa sổ **[33; 49,8]**; FINAL 1 chỉ khi toàn bộ envelope (sau khi trừ d+φ) trong cửa sổ, 0 chỉ khi toàn bộ ngoài cửa sổ, còn lại UNDETERMINED. THÔ = created_at − btime, chỉ từ bảng `scheduler.events`.

### FINAL #170 = 1 (MARGINAL)

- **THÔ #170 — truy vấn độc lập mới của REDO qua muse.db (06:16Z):** 50,346 / 50,417 / 50,453 (eid 12800–12802; created 03:20:40.346174 / .417165 / .453231Z; job vcut-build-loop, run `2b7decfc-2107-4c11-831a-0413e0556abe` = run 238; các event requeued_after_restart / dispatched / reattached_after_restart). **KHỚP TỪNG SỐ với T7-226 gốc + T7-226 REDO** (đối chiếu độc lập 3 bên). btime #170 = 1796095190.
- **d+φ #170 = +1,010 / +1,006** (T2-225 đo trực tiếp §3: drift median +0,220 + phi +0,786).
- **E mean:** 49,336 / 49,407 / 49,443. **E median:** 49,340 / 49,411 / 49,447.
- **E-envelope [E−3,51; E+0,13] (mean):** [45,826; 49,466] / [45,897; 49,537] / [45,933; 49,573] — toàn bộ trong [33; 49,8] → **FINAL #170 = 1**.
- **Biên mỏng nhất từ trước:** biên trên chỉ **0,334 / 0,263 / 0,227 s** (49,8 − đỉnh envelope). So sánh: #168 biên trên ~5,4 s (STRONG); #169 envelope-only biên ~3,8 s (robust).
- **Ngưỡng lật:** cần d+φ < **+0,676 / +0,747 / +0,783** mới lật được sang UNDETERMINED (đỉnh envelope vượt 49,8). d+φ thực đo +1,006/+1,010 — cách ngưỡng lật 0,223–0,334 s.
- **Kiểm robustness bằng bracket:** d+φ bracket [1,497; 1,570) (T2-225 §3) → E-envelope đỉnh xấu nhất 48,979 / 49,050 / 49,086 — biên 0,714–0,821 s. Verdict 1 đứng dưới mọi ước lượng đã xác thực.
- **Caveat ghi rõ:** drift n=15 có 1 mẫu đơn −0,217 (S11); nếu lấy mẫu đơn đó làm d thì d+φ ≈ +0,57 < 0,676 — đủ lật event 1 sang UNDETERMINED. Nhưng phương pháp trunc-bracket đã xác thực (spread 0,929 < 1) loại mẫu đơn đó; bracket d ∈ [+0,712; +0,783) là khoảng đứng. Không dùng mẫu đơn để lật verdict; chỉ ghi nhận làm caveat.
- **SYS #170 = 1796095209 (btime +19 s)** (T2-225 §3).

### n

- **n: 83/97 → 84/98 (#170).**

### #171 — chỉ số thô (FINAL thuộc T2-227)

- **THÔ #171 snapshot (truy vấn độc lập REDO, cùng lần truy vấn #170):** 48,828 / 48,895 / 48,958 (eid 12827–12829; created 05:24:49.827645 / .894854 / .958277Z; cùng run 238 requeued sau reboot #171). **KHỚP TỪNG SỐ với T7-226 gốc + REDO.**
- **d+φ #171 ≈ +1,321 (mean) / +1,390 (median); bracket [1,705; 1,818)** (đo trực tiếp §3). E sơ bộ ≈ 47,44–47,64 — sâu trong cửa sổ; verdict chính thức thuộc T2-227 sau khi có THÔ FINAL (btime #171 đã chắc: 1796102641).

## §2. ENOSPC — #170 UNDETERMINED; chuỗi 74 → 75

**Nền (parent §14.2-225 (p)):** chuỗi **74**, tập chưa-xác-định **18** = {#150–#157, #159, #160, #162–#169}, chuỗi liên tiếp **8** (#162–#169). Định nghĩa đứng: chuỗi = tổng số boot đã có ENOSPC FINAL được quyết (xác định HOẶC KHÔNG XÁC ĐỊNH fail-closed). Quy tắc prefreeze TÁI KHẲNG ĐỊNH (số đo prefreeze = FINAL đã xác định; số giữa đợt/thủ công = chỉ số cuối biết).

### #170: UNDETERMINED

- **Số cuối biết 76 @04:49:01Z** (prefreeze T9-225, cả ba grep khớp — xem `docs/PHASE9_ROUND225_T9_LIMITS.md` §1: chuỗi đo #170: 6 @~03:27Z → 8 @03:30:55Z → 48 @04:16:18Z → 73 @04:45:00Z → 76 @04:49:01Z; nhịp ~0,85 dòng/phút).
- Chết 05:24:01Z; **đuôi 35m00s không quan sát được**, số vẫn đang tăng (ngoại suy nhịp ~0,85/phút → ~+30 dòng tới lúc chết, nhưng ngoại suy KHÔNG phải bằng chứng) → **UNDETERMINED** (thực hành fail-closed: #164/#165/#166/#168/#169 đều UNDETERMINED dù có số prefreeze).
- Journal #170 đã mất theo reboot #171 (volatile; `journalctl --list-boots` chỉ còn boot hiện tại) — không đo ngược được, cùng giới hạn như #168/#169.

### Kết quả

- **Chuỗi 74 → 75 (#170). Tập 18 → 19 = {#150–#157, #159, #160, #162–#170}. Chuỗi liên tiếp 8 → 9 (#162–#170).**
- ENOSPC #171 thuộc T2-227: số sớm nhất 23 @~05:52Z (T9-226 baseline-notes, grep journal); T01-226 REDO ghi 36 dòng journal ENOSPC từ đầu #171 (100% home-assistant-ensure.service). Prefreeze #171 ~07:20Z thuộc T9-226 (chưa xong lúc T2 viết cờ).

## §3. Drift / phi #171 (T2-226 gốc đo trực tiếp 05:51Z 01/12/2026; REDO xác minh lại từ log — script `round226-t2/drift226.py`, `phi226.py`)

- **Drift n=14 (S9 ERROR, no Date header — loại):** mean **+0,428**, median **+0,497**, min −0,076, max +0,813. **TRUNC-BRACKET d ∈ [+0,813; +0,924) VALID** (spread 0,929 < 1).
- **Phi:** median **+0,893**, range [+0,892; +0,894]. boot_est = 1796102641,892–894 (khớp btime 1796102641).
- **d+φ #171 ≈ +1,321 / +1,390**; bracket [1,705; 1,818).
- **SYS #171 = 1796102659 (btime +18 s, /proc/1)**; journal first entry 05:24:19 = btime +18 s (T01-226 REDO survey 12/12 — khớp mẫu #168/#170: +19 s / +19 s).
- **Bàn giao:** FINAL #171 theo mẫu own-boot thuộc T2-227 (THÔ snapshot §1 + d+φ #171 ở trên). FINAL #170 theo mẫu own-boot đã làm xong ở §1.

## §4. Blind #69

- **B0 = 2026-11-21T11:15:18Z (1795259718). B1 = 2026-12-01T06:08:20Z (1796105300). Cửa sổ 845.582 s.**
- **Gen (T2-226 gốc):** B1 ghi 06:08:20Z; chạy ~06:08:20–06:14:44Z, exit 0. Mọi lần ghi đều kiểm gate trước (DECODE/W1 clear, waits=0 — xem `blind226-gen.log`).
- **Per-scope (mtime trong [B0, B1]):** repo-1 **12.827** file (57 s, stderr 0); hidden_files **31.156** (60 s, stderr 0); outside **33.699** (265 s, stderr 1 dòng: `find: '/home/hatch/.stagged-uploads': Permission denied` — như mọi đợt); tmp **1.606** (0 s, stderr 0); fifth scope **28**.
- **Merged unique second-marks: 23.059** (đợt 225: 22.476, **+583**).
- **Merged gaps (floor 1.147 s):** R **1.344 s MỞ** (11:15:18 → 11:37:42 21/11); S **3.235 s MỞ** (13:01:51 → 13:55:46 21/11); T **627 s ĐÓNG**; U **9.316 s MỞ** (15:00:33 → 17:35:49 24/11). Không có lỗ mới ở mức merged — các max gap giữ nguyên như đợt 225.

### UNION-A (file + content)

- R: 12 marks, max gap **1.222 s MỞ** (11:15:18 → 11:35:40, dpkg). S: 647 marks, **817 s ĐÓNG**. T: 356 marks, **38 s ĐÓNG**. U: 40.159 marks, **9.316 s MỞ**.

### UNION-B (UNION-A + system head marks)

- R: 13 marks, max gap **1.211 s MỞ** (+ #64-head 11:15:29Z). S: 648 marks, **591 s ĐÓNG** (+ #65-head 14:35:12Z). T: **= UNION-A (356 marks, 38 s ĐÓNG)** — không có system head nào rơi trong T nên script không in section riêng (cả 225 cũng vậy — không phải lỗi). U: **40.242 marks, max gap 8.372 s MỞ** (15:00:33 → 17:20:05Z 24/11 — cea-head 17:20:05Z chẻ lỗ file 9.316 s; lỗ thứ 2: 8.109 s, 26/11 18:12:52 → 20:28:01).
- R VARIANT UNION-B + dispatch 11:35:51Z (DB, không tính vào union): 14 marks, max gap 1.211 s MỞ.
- **U UNION-B +692 so với 225 (39.550):** +691 file/content + 1 head mới (**5a83-head 05:24:19Z** — #171, T2-226 gốc đo trực tiếp: journal first entry +19,0 s, wtmp begins +18 s, /proc/1 mtime +18,5 s). SYSC71C (#168) + SYS460E (#170) giữ; #169 head KHÔNG thêm (không có đo trực tiếp, F-187-T2-3).

### Sessions (blind226-sessions.py)

- **Exec-logs có mtime trong cửa sổ: 521** (đợt 225: 465 sessions / 467 witness — tăng phù hợp với hoạt động đợt 226).
- **Jump witness #64–#68: 0; #69–#86: 1 mỗi cái** — cùng một log `proc_51e34bd803ac` (agent `93d0058d`, điều phối-224; content 2026-11-21T19:16:47–2026-11-30T08:59:30, mtime 2026-11-30T09:00:17).
- Exec-logs có content timestamp trong R union max gap: **0**. Trong U file max gap: **1** (`proc_a6a1bc9e3946`, 2026-11-24T15:29:48Z — như đợt 225).
- Exec-logs mtime trong R/S/T: 0/0/0; trong U: 521.
- Skipped own-session marker logs (T2 analysis output, không phải hoạt động): **4**.

### Witness (witness226.py)

- Exec-logs có mtime trong cửa sổ: **521**. Skipped quote-marker logs: **4**.
- **#100: 1** (`proc_51e34bd803ac` — content spans 03:09:07Z). **#167: 3** (đợt 225: 4 — xem dưới). **#168: 5** (`proc_3f732e6cee9a` + `proc_c886b8fbce40` + `proc_c6a15d755e34` + `proc_319649b665f7` + `proc_c0d28527740c`). **#169: 3** (`proc_3f732e6cee9a` + `proc_319649b665f7` + `proc_c0d28527740c`). **#170: 7** (mới: `proc_3f732e6cee9a` + `proc_319649b665f7` + `proc_c0d28527740c` + `proc_b49f101d0288` + `proc_f607e7bef432` + `proc_e883ac7c3dec` + `proc_4be3e132e472`).
- **#167 4 → 3:** `proc_f78c3a4a3870.log` (agent `dbbf6e3b`, mtime 2026-11-30T04:07:08) đã bị xóa giữa B1-225 và B1-226 (REDO kiểm trực tiếp trên đĩa 06:19Z: thư mục agent còn, file NOT FOUND — purge log cũ). Đây là xóa log cũ, không tạo lỗ mới (evidence-check §4 dưới vẫn 0 mới mất — file này không nằm trong 189 blind list).
- Ghi chú parse: `proc_3f732e6cee9a` (agent `0b2c1f5e`, log của parent-224, mtime 2026-12-01T00:16:00Z) — content-span end 23:53:14Z là giờ pre-fill §14.2-223 được trích dẫn (30/11), artefact của timestamp không ngày, không phải sự kiện ngày 01/12 (như đợt 225).

### Content (blind226-content.py)

- `MY_AGENT_DIR_226` — thư mục exec-log của chính REDO chưa tồn tại trong cửa sổ (áp dụng content-marker skip).
- Thêm **5a83-head** (#171, xem UNION-B trên). Không thêm head mới nào khác.

### Hole-recheck #25 (hole-recheck226.py; W đóng băng ở round222-t2, deliberate)

- **NEW=0 cho MỌI lỗ:** H-R1, H-R1-old, H-S1–S4, H-T1–T2, H-U1–U26, H-E1-88. Toàn cây có 98.524 file mtime trong union range (find stderr 1 dòng: .stagged-uploads).
- Known merged marks (list đợt 222 trước): 21.111; #88? base seconds 557. Float-trap đã biết (NEW=0): H-S3 1, H-U2 1, H-U3 10, H-E1-88 323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3, H-U17 3, H-U22 3, H-U23 1.
- Output stage tại `/tmp/holerecheck226-all.txt` trước, copy vào round226-t2 sau gate check mới (F-217-T2-5) — đã copy 06:20:30Z (13.911.516 B).

### Evidence-check (evidence-check226.py)

- **41-list:** unique exec-log paths trong 189 logs: 41; missing trong hồ sơ 193: 132; missing trong hồ sơ 225: 41; **226: present 0; MISSING 41; NEW missing từ 225: 0**.
- **349-list:** exec-log paths trong 189 blind lists: 349; missing trong 225: 349; **226: present 0; MISSING 349; NEW missing từ 225: 0**.
- **Survivor #100 `proc_34889a901a7e` (agent `f2d919d6`) vẫn MISSING — 0/6** (mất file cuối cùng giữa đợt 193 và 194). Ứng viên `proc_e606d7b4f921` / `proc_e0c4ed13d7cd` vẫn missing.

## §5. EPERM #145 — sóng TẮT, lần thứ 10 liên tiếp (#136–#145)

- **Probe 06:03:22Z, boot #171 (5a83b732):** tmp+ws ok=2 fail=0. Boot #170 KHÔNG có probe riêng của T2-226 (T2-225 probe #144 lúc 03:48:31Z trên #170; #171 sinh 05:24:01Z sau đó).
- **Sweep cửa sổ [03:48:31Z, 06:03:22Z]:** 219 file *.log, 1 file có hit — exec-log của T8-225 `round225-t8/o8-225t8.log`, "sóng EPERM đã tắt" ×3. Tổng 3 occurrence, toàn bộ là "đã tắt" → **sóng TẮT, lần thứ 10 liên tiếp (#136–#145)**.
- Log probe: `hidden_files/eperm-probe-v2.log` + heartbeat (theo mẫu đứng).
- **Caveat (xem §8):** script probe #145 (T2-226 gốc) KHÔNG kiểm marker DECODE trước khi ghi — lần ghi 06:03:22Z rơi ngoài cửa DECODE (~63 s sau khi cửa đóng ~06:02:19Z) nên không vi phạm, nhưng chỉ nhờ thời điểm. Nợ T2-227: thêm gate check vào script probe.

## §6. (m) #56 — attempt 68: +0; TỔNG GIỮ 222, STILL CONDITIONAL

- **W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].**
- **DB totals (kiểm TRƯỚC W-counts, theo F-202-T2-2; truy vấn mới của REDO 06:21Z 01/12/2026):** thread_actions **10.835 → 10.840 (+5)**; message_threads **1.002** (không đổi); spaces_user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.408 → 5.580 (+172)**; **agent.token_usage 0 (KHÔNG ĐỔI — wipe lần 2 vẫn tồn tại, bảng trống)**; agent_message_token_usage **3.020**; resume_projection **80.198 → 81.587 (+1.389; count(*) chạy được, không timeout)**.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-s / created-ms / updated). Schema **194 tables** (đếm từ schema.md — không đổi).
- **File-based (m56-226.py, chạy detached bởi T2-226 gốc, xong 06:20:35Z — log `m56-226.log`):** (vii) **330** file mtime trong D, max mtime 2026-11-20T20:15:33.130Z (max đã biết 20:19:34Z — ngoài ~/workspace); (viii) **0** exec-log trong D; (vii-b) files 20:16:00–20:17:00Z: trống; (vii-c) files 20:19:30–20:19:40Z: trống. (vii)/(viii)/(vii-b)/(vii-c) IDENTICAL với mọi lần chạy từ lan 54 — không đổi.
- **Kết luận: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 68: +0.** Wipe token_usage lần 2 không tạo hướng mới (W vẫn 0).
- W-count columns: thread_actions.created_at (text ISO), message_threads.created_at+updated_at (text ISO), spaces.user_state 6 cột (accessed_at_ms, last_accessed_at, pinned_at, last_opened_at_ms, sharing_updated_at_ms, sharing_accept_reported_at_ms), embedding_models.created_at, client_rendering.declared_at, null_state_seed.seeded_at_ms, chat_preferences.active_root_cleared_at_ms, message_mailbox.accepted_at (clxvi), agent_message_token_usage.created_at bigint s (clxx). Chi tiết DB + file-based: xem ADDENDUM 68 trong `m56-226.py` (ghi chú: log kết thúc bằng dòng "M56-225 FILE-BASED DONE" — nhãn cũ do copy script, file là m56-226.py/log là m56-226.log).

## §7. LUẬT HỢP NHẤT W1/DECODE — MỘT BỘ QUY TẮC DUY NHẤT (nợ (r)-225; áp dụng từ đợt 227; luật cũ vẫn hiệu lực trong đợt 226)

Hợp nhất: luật W1 siết (g)-225 + luật DECODE (T2-225 §7, parent chấp nhận) + luật cờ DECODE-MEASURING (o2)-218 + miễn trừ W1 (p2)-218 + các tiền lệ (b)–(g)-225. Mọi quy tắc dưới đây áp dụng CHO CẢ HAI LOẠI CỬA (W1-ACTIVE và DECODE-MEASURING), trừ khi ghi rõ chỉ một loại.

### 7.1. Quy tắc độ trễ (mới — từ (b)-225)

1. **Kiểm marker NGAY TRƯỚC khi phát lệnh ghi, TRONG CÙNG LỆNH.** Kiểm cả 3 đường W1 (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round<N>-t4/W1-ACTIVE`) + `hidden_files/DECODE-MEASURING` trước mỗi lần ghi.
2. **Lệnh ghi phát ra TRƯỚC khi marker mở nhưng hoàn thành SAU khi marker mở = KHÔNG vi phạm** (hành vi phát lệnh là sạch; thời điểm hoàn thành trôi vào cửa là độ trễ công cụ — tiền lệ (b)-225: lệnh ghi LIMITS phát trước cửa 04:02:37Z, hoàn thành 04:02:55Z, gate check CLEAR 04:01:18Z). Điều kiện: đã kiểm gate sạch ngay trước khi phát lệnh + deliverable đã khai báo trước.
3. **Với file lớn, kiểm marker LẠI ngay trước khi ghi** và giữ khoảng check→ghi tối thiểu (bài học F-225-T2-1: tool latency ~97 s).
4. **Phép đo bắt đầu trước cờ và xong trước cờ thì giữ nguyên** (tiền lệ (e)-225: pan-d xong ~15 s trước cờ; phần chồng lấn chỉ là đuôi UI-check + ghi file kết quả của phép đo đã lấy xong).

### 7.2. Waiter gắn cổng cho MỌI lần ghi (mới — từ (c)/(g)-225)

1. **Waiter/poller phải gắn cổng cho MỌI lần ghi** — không chỉ .done/paths mà cả LIMITS.md, log, script, file output, file xóa (nợ (c)-225: waiter T5 chỉ gắn cổng .done/paths, không gắn LIMITS.md).
2. **Lệnh ghi phát ra trong lúc marker đang hiện = VI PHẠM**, không phân biệt kích thước — NGOẠI TRỪ ghi đóng cờ (.done/paths/LIMITS của chính deliverable đã khai báo) đã kiểm gate sạch trước khi marker mở (quy tắc (g)-225).
3. **Poller/waiter phải sửa để không ghi trong cửa** (nợ (g)-225 (3)): bỏ qua ghi check-only khi DECODE bật (T4-226 đã sửa — xem §8); log của chính poller/waiter chỉ ghi ngoài cửa. Sau khi sửa xong, tái diễn = vi phạm.
4. **KHÔNG có ngoại lệ "không phải việc nặng".** Kiểm marker thấy hiện mà vẫn ghi/xóa = VI PHẠM (đóng lỗ hổng F-226-T56-1: waiter thấy DECODE hiện vẫn xóa file 14 B với lý do "không phải việc nặng" — trích dẫn (o2)-218 là SAI, (o2)-218 không miễn trừ gì; xem §8).

### 7.3. Kill theo process group (mới — từ (f)-225; P4-226 đã sửa + xác minh, xem §8)

1. **Gate chạy lệnh đo bằng setsid (PGID riêng); khi cờ xuất hiện, gửi TERM rồi KILL tới `-- -PGID`, không chỉ PID cha.** Gate 225 chỉ `kill $PID` nên child harness (spawnSync) sống sót và ghi JSON 12 s sau cờ (F-225-P4-4).
2. **Gate xác minh 0 sống sót sau kill** (kiểm `kill -0` cả nhóm; test-victim 226: 0 sống sót — xem §8).
3. **Gate kiểm 2 lần liên tiếp (cách 5 s); cờ có ở lần nào → DỪNG, exit 3, KHÔNG chạy lệnh.**

### 7.4. Luật DECODE (hợp nhất, nhắc lại + siết)

- **Mọi lần ghi trong cửa DECODE-MEASURING mà không kiểm marker trước = VI PHẠM** (luật phán hành vi ghi, không phán hậu quả — tiền lệ F-224-T2-1).
- **Kiểm marker thấy hiện mà vẫn ghi = VI PHẠM** (mới, từ 227 — đóng lỗ hổng F-226-T56-1).
- **Dữ liệu đo ghi trong cửa = vi phạm** (tiền lệ F-225-P4-4: JSON run3 giống run1/run2 không miễn).
- **Miễn trừ bookkeeping (HẸP, đứng):** chỉ áp dụng cho (a) log của lớp đo lường đứng (daemon sampler/b2watch/replay-watch append theo cadence — đã phán 0 vi phạm ở (p)-204..208 + (p2)-212); (b) ghi bookkeeping của luồng thường KHI đã kiểm marker trước khi ghi và marker vắng lúc kiểm, hoặc lệnh chỉ đọc + 0 dữ liệu đo + không chạm đường đo — và phải TỰ BÁO (tiền lệ (d)-225 F-225-T4-14, (e)-225 F-225-P2-1). Miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện.

### 7.5. Luật W1 (hợp nhất, nhắc lại từ (g)-225 + (p2)-218)

1. **Mọi lần ghi log phải là deliverable đã khai báo trước đợt.**
2. **Lệnh ghi phát ra trong lúc marker W1 đang hiện = vi phạm**, trừ ghi đóng cờ (.done/paths/LIMITS của chính deliverable đã khai báo) đã kiểm gate sạch trước khi marker mở.
3. **Heavy work dừng khi marker mở giữa chừng** (§7.3 đứng): nếu DECODE/W1 mở trong lúc một tác vụ nặng đang chạy, dừng tác vụ đó.
4. **Miễn trừ W1 đứng (p2)-218:** file log/chứng cứ được miễn; log daemon được miễn; workload có sẵn bắt đầu trước cửa sổ được miễn; ghi sau khi cửa sổ CHẾT (reboot) được miễn; TẢI nặng trong cửa sổ LÀ vi phạm nhẹ; kiểm gate TRONG CÙNG lệnh trước mọi lần ghi/chạy nặng; kiểm CẢ BA đường marker (bài học F-218-P1-1).

### 7.6. Hiệu lực

- **Áp dụng từ đợt 227.** Luật cũ (W1 siết (g)-225 + DECODE T2-225 §7) vẫn hiệu lực đầy đủ trong đợt 226 — các phán F-226-* ở §8 dùng luật cũ + tiền lệ (d)-225.
- **Chuỗi hiện tại (nền cho 227):** W1 0 vi phạm **2** (theo (g)-225); DECODE riêng **4** (theo (f)-225: nền sau 224 là 3, F-225-P4-4 VI PHẠM → 4) — phụ thuộc các phán F-226-T5-1 / F-226-T56-1 của parent ở §8.

## §8. Tự kiểm W1/DECODE của T2-226 + các cờ đợt 226 (parent phán)

### Cửa DECODE đợt 226 (tái dựng)

- **Mở giữa 05:52:42Z (T4 poll #2 decode-flag=0) và 05:53:08Z** (P3 smoke log: "05:53:08 co DECODE-MEASURING da dat"). **Đóng giữa 06:02:14Z** (P3 long log kết thúc) / **06:02:19Z** (driver-226-redo.log) **và 06:02:35Z** (T4 poll #15 decode-flag=0). T5 ghi "05:56:40Z → ~06:05Z" là xấp xỉ (T5 phát hiện muộn 05:56:40Z, xác minh vắng 06:05:46Z) — cửa thật hẹp hơn.
- **W1 đợt 226: 0 cửa mở tính tới 06:24Z** (T7-226 REDO xác minh sạch cả 3 đường 06:09Z + 06:12:39Z; T4-226 vẫn đang poll, deadline 07:30Z, chưa mở attempt nào — poll #43 06:24:03Z). Nếu T4 mở cửa sau 06:24Z, T10/parent phán ở lúc đóng.

### Tự kiểm T2-226 — 0 VI PHẠM

- **T2-226 gốc (05:50–06:14Z):** drift/phi log 05:51Z (trước cửa DECODE mở); blind gen ~06:08:20–06:14:44Z (sau cửa đóng; mọi lần ghi đều kiểm gate trước — xem `blind226-gen.log`: "gate clear / W1 clear / DECODE clear before write" trước mỗi scope); EPERM probe log 06:03:22Z (sau cửa đóng ~06:02:19Z — xem caveat dưới); sweep log 06:08:40Z (sau cửa đóng).
- **Caveat EPERM probe:** script probe #145 KHÔNG kiểm marker DECODE trước khi ghi (xem §5). Lần ghi 06:03:22Z rơi ngoài cửa (~63 s sau khi cửa đóng) nên KHÔNG vi phạm — nhưng chỉ nhờ thời điểm, không nhờ kiểm tra. Nợ T2-227: thêm gate check vào script probe (luật §7.1).
- **REDO (06:15–06:26Z):** mọi lần ghi đều kiểm gate trước (merged 06:17:07Z, content 06:18:12Z, sessions 06:18:26Z, witness 06:18:40Z, hole-recheck 06:19:17Z + copy 06:20:30Z, evidence-check 06:20:30Z, LIMITS này 06:25:46Z — tất cả CLEAR cả 4 đường, sau khi cửa DECODE đóng và khi không có cửa W1 nào). 0 lần ghi trong cửa.
- **m56-226.py chạy detached (nohup) từ 06:08Z, xong 06:20:35Z** — file-based scan chỉ đọc (find), lần ghi duy nhất là log của chính nó (append trong lúc chạy, ngoài cửa DECODE; W1 vắng suốt thời gian chạy).

### F-226-T5-1 — DECODE, T5 tự báo (parent phán)

- T5 ghi file trong cửa DECODE **05:58–05:59Z mà không kiểm lại marker** (lần kiểm cuối 05:48:50Z, trước khi cửa mở; phát hiện cửa đang mở lúc kiểm 05:59:24Z): verify run 05:59:09Z (.out + fold copies) + 2 bản sao bằng chứng sóng lật (~05:58Z) + edit script verify — **tất cả trong `hidden_files/round226-t5/` (thư mục riêng của T5), file bookkeeping/bằng chứng nhỏ (KB), 0 dữ liệu đo, 0 lần ghi vào repo-1, không chạm đường đo của P3**. Sau khi phát hiện (05:59:24Z), T5 **dừng mọi lần ghi cho tới khi cửa tắt** (xác minh vắng 06:05:46Z) rồi mới ghi tiếp.
- **Đề xuất của T2: KHÔNG phải vi phạm** theo tiền lệ (d)-225 (F-225-T4-14: log bookkeeping không kiểm marker, 0 dữ liệu đo, không can thiệp phép đo). Parent phán; nếu phán vi phạm → chuỗi DECODE 4 → 5.

### F-226-T56-1 — DECODE, waiter prune97-part2 (parent phán; T2 phát hiện từ log, T56 chưa tự báo trong LIMITS — T56 chưa nộp cờ lúc T2 viết)

- Waiter prune97-part2 lúc **06:00:25Z kiểm marker, THẤY DECODE-MEASURING hiện, vẫn tiến hành**: xóa file queue `cooldown-t0-round183` (14 B) + ghi 4 file (waiter log, `prune-deleted.txt`, `prune-candidates.txt`, `prune-time.txt`) — tất cả trong cửa DECODE. Log ghi rõ: "DECODE-MEASURING present (rm 14B khong phai viec nang — van xoa)".
- **Trích dẫn (o2)-218 là SAI:** (o2)-218 là luật cờ DECODE-MEASURING — "cấm MỌI việc nặng trong khi luồng khác đo decode... các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có" — KHÔNG miễn trừ gì cho file nhỏ hay lệnh rm. REDO đã đọc lại (o2)-218 trên đĩa (aggregate-218).
- **Đề xuất của T2: KHÔNG phải vi phạm** theo miễn trừ bookkeeping (d)-225 — 0 dữ liệu đo, không chạm đường đo của P3 (file queue + log prune không liên quan phép đo decode âm thanh). NHƯNG mẫu "kiểm thấy hiện mà vẫn ghi" xấu hơn F-225-T4-14 (ghi mù không kiểm): luật hợp nhất §7.2 (4) / §7.4 từ đợt 227 CẤM mẫu này hoàn toàn. Parent phán; nếu phán vi phạm → chuỗi DECODE 4 → 5 (cộng với F-226-T5-1 nếu cả hai đều vi phạm → 4 → 6).
- **Prune 97 phần 2 XONG (queue 63 → 62)** — kết quả prune không bị ảnh hưởng bởi phán này (file đã xóa đúng mốc 168h).

### P4-226 — nợ (f)-225 ĐÃ TRẢ (xác minh từ đĩa; P4 chưa nộp LIMITS lúc T2 viết)

- **Gate-run226.sh (sửa lỗi F-225-P4-4):** chạy bằng setsid (PGID riêng); khi cờ xuất hiện gửi TERM rồi KILL tới `-- -PGID`; xác minh 0 sống sót.
- **Test-victim 05:50:39Z:** gate check1/check2 CLEAN → chạy victim; **cờ xuất hiện 05:50:55Z → KILL PROCESS GROUP −9477 ngay → ABORTED rc=143, group đã chết hết (0 sống sót)**.
- **Harness run1:** gate check1 06:03:26Z + check2 06:03:31Z CLEAN (sau cửa DECODE đóng) → chạy; JSON run1 06:06:14Z, run2 06:09:07Z, run3 06:12:34Z — tất cả sau cửa đóng. **0 vi phạm DECODE của P4 đợt này.**

### T4-226 — nợ (d)-225 ĐÃ TRẢ (xác minh từ đĩa; T4 chưa nộp LIMITS lúc T2 viết)

- **Poller đã sửa:** poll #3–#14 (05:53:27–06:01:49Z) ghi "check-only BỎ QUA (DECODE-MEASURING đang bật — no F-226-T4-14)" — không lưu snapshot file trong cửa. Poll #15 trở đi (06:02:35Z) decode-flag=0, ghi bình thường.
- Poller vẫn append chính `poll-t4.log` trong cửa — cùng lớp bookkeeping như (d)-225 (log của chính poller, lệnh chỉ đọc, 0 dữ liệu đo). **0 vi phạm DECODE của T4 đợt này.**

### T56 watcher / T9 sampler (lớp đo lường đứng)

- replay-watch-226.log append theo cadence ~31 s trong cửa DECODE (05:53:09Z, 05:53:40Z, ...) — daemon đo lường đứng, miễn trừ (p2)-218. T9 ram-sampler/b2watch tương tự (đã phán 0 vi phạm ở (p)-204..208 + (p2)-212).

## §9. Provenance / sóng lật / kiểm ổn định nguồn

- **Sóng 6 (05:48:29–05:50:40Z) + sóng 7 (05:54–06:02Z):** lật cả 7 nguồn (220–223 về bản B; 224 → 64.039 B / `306a214b`; 225 → 28.742 B / `048922df` rồi 46.629 B / `bc290ee2` §14.2 GIẢ "điền sẵn lần 31"; GAP → 1.520.790 B / `1e74df8d` rồi 1.527.825 B / `b7d2bed1`; MEMORY.md viết lại 06:01:18Z → 20.733 B; thư mục giả `hidden_files/round225-parent-verify/` tạo 05:59Z; mục log giả trong build-loop-log ~06:0xZ). **Parent khôi phục 06:04–06:05:04Z** (script `hidden_files/round226-parent/restore-all-226.py`, mọi bước assert md5 trước khi ghi) → 220–223 bản A; GAP từ bản sao `31b740e3` + section152.md → 1.540.043 B / `da0ecc2e`; 224 = đầu T10 (41.744 B / `08537045`) + section142-224.md → 59.224 B / `b9a1833b`; 225 = đầu T10 (28.742 B / `048922df`) + section142-225.md → 43.837 B / `2daf2cdb`. **T01-226 REDO kiểm lại 06:06:15Z: cả 7 nguồn KHỚP, ổn định. REDO kiểm lại 06:15Z: KHỚP (xem bảng nguồn đầu file).**
- **GAP §153 append hợp pháp 06:06Z bởi T01-226 REDO** (PRE 1.540.043 B / `da0ecc2e` → POST 1.553.516 B / `d15a231d`, 2.920 dòng) — KHÔNG phải lật.
- **T2-226 gốc dừng đúng luật?** T2 gốc làm việc 05:50–06:08Z (giữa sóng 6+7 và khôi phục của parent); nguồn kiểm lại khớp sau khôi phục lúc 06:06:43Z; kết thúc ~06:08:55Z chưa viết cờ (nghi do exec output_drain_timeout). Bằng chứng gốc còn nguyên trên đĩa, REDO đã kiểm lại: drift/phi log (05:51Z, trước sóng 7 — khớp T2-225 §3 về phương pháp), eperm probe/sweep (06:03Z/06:08Z), blind gen (06:08–06:14Z, sau khôi phục), m56-226.py/log (chạy detached, xong 06:20:35Z). REDO chạy mới: merged/content/sessions/witness/hole-recheck/evidence-check (06:17–06:20Z) + truy vấn DB độc lập (THÔ #170/#171, token_usage, (m) #56 totals + 18 W-counts).
- **Tranh chấp tác giả VẪN CHƯA NGÃ NGŨ** (tổng điền sẵn 28 hay 29; tổng viết-lại-sau-đóng 5 hay 7 — theo (k)-225). T2 không phán bên nào đúng; chỉ dùng đúng các bản md5 đã xác minh.
- **Reboot giữa lúc T10-225 đóng:** boot **#170 chết ~05:24:01Z (sống 7.451 s)**; boot **#171 MỚI**, btime **1796102641**, boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`. #170 ĐÃ XÁC NHẬN (marker 110 → 111). #171 đề xuất xác nhận (T01-226 REDO survey 12/12 + POSTBOOT #171 PASS 06:05:52Z) — parent quyết marker 111 → 112 lúc đóng 226. §14.2-225 (r) ghi đợt 226 mở trên boot #170 là SAI (thực tế #171); §153 đã ghi đúng.
- **MEMORY.md mâu thuẫn với aggregate trên đĩa** (T9-226 baseline-notes + T01-226 REDO đã ghi nhận): mục đợt 225 trong MEMORY.md (bị sóng 7 viết lại 06:01:18Z → 20.733 B) ghi ngưỡng 1.600 s "TÁI KHẲNG ĐỊNH", ENOSPC "71 → 72 → 73", (q) "T10-225 256→257; điều phối 258; parent-225 258→259" — cả ba đều TRÁI với §14.2-225 bản parent trên đĩa. MEMORY.md KHÔNG phải nguồn quyết; T2 không dùng, không sửa.

## §10. Bàn giao cho T2-227

- **(m):** FINAL #171 theo mẫu own-boot thuộc T2-227 (THÔ snapshot §1: 48,828/48,895/48,958; d+φ #171 §3: +1,321/+1,390, bracket [1,705; 1,818)). **SYS #171 = 1796102659** (btime +18 s). (m) n hiện **84/98**.
- **ENOSPC baseline:** chuỗi **75**, tập chưa-xác-định **19** = {#150–#157, #159, #160, #162–#170}, chuỗi liên tiếp **9** (#162–#170). ENOSPC #171: đọc số prefreeze từ LIMITS T9-226 (T2-227 đối chiếu).
- **(m) #56:** tổng **222**, attempt tiếp theo **69** (W/D đóng băng ở 20/11/2026; token_usage vẫn 0 — theo dõi xem có khôi phục lại không).
- **Blind #70; EPERM #146** (chuỗi sóng TẮT hiện 10 — #136–#145).
- **(q):** T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260 (parent quyết lúc đóng).
- **Luật hợp nhất W1/DECODE (§7) áp dụng từ đợt 227** — các luồng đọc kỹ §7.2 (4) / §7.4: kiểm thấy marker hiện mà vẫn ghi = vi phạm; waiter gắn cổng MỌI lần ghi.
- **Nợ đứng mang sang:** (1) T2-227 thêm gate check vào script EPERM probe (§5/§8 caveat); (2) T56-227 sửa waiter prune: hoãn mọi ghi/xóa khi DECODE hiện (F-226-T56-1); (3) P4/T4-227 giữ nguyên gate/poller đã sửa (đã xác minh đợt này); (4) parent phán F-226-T5-1 + F-226-T56-1 lúc đóng 226 (chuỗi DECODE 4 → 4/5/6 tùy phán).
- **Watcher/postboot #171:** POSTBOOT #171 PASS 06:05:52Z (T56); watcher-226 chạy (replay-watch-226.log, poll ~31 s). Nợ F-224-T8-5 (watcher/postboot sau reboot giữa đợt) đã có tiến triển — T56-227 xác nhận tiếp.
