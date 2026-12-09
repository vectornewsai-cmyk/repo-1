# [2026-12-08T06:59:32.053Z] GATE256 clear before write docs/PHASE9_ROUND256_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND256_T2_LIMITS.md
# T2-256 — (m) / ENOSPC / Evidence / Blind / EPERM / Hole — ĐỢT 256
# Mở đợt: 05:35:51Z 08/12/2026 (12:35:51 +07). Nộp: ~07:12Z 08/12/2026.
# Boot lúc nộp: #220, boot_id c913aebb-8dce-4d0b-bde0-46f61e0e716d, btime 1796708407 = 05:40:07Z.
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-256.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round256-t4);
# mọi lần ghi trong đợt này đều qua gate256.require_clear() ngay trước open(), waits=0.

## §0. REBOOT #38 LÀ DI CHUYỂN PHIÊN (đính chính lớn, theo T5-256 §0 + T9-256) + REBOOT #39
- **Brief gốc SAI + T01-256 §1 SAI theo:** reboot #38 (#218→#219) lúc ~04:42:43Z giết
  boot #218; #218 sống 3.699 s (03:41:04Z → 04:42:43Z).
- **Đúng (T5-256 §0, T9-256 đồng thuận; T5 kiểm độc lập):** sự kiện 04:42:43Z là **phiên làm
  việc (agent session) di chuyển sang host mới #219**; host cũ #218 tiếp tục chạy MỒ CÔI
  tới khi bị thu hồi ~05:14:19Z. **#218 sống thật: 03:41:04Z → ~05:14:19Z = ~5.595 s.**
  Bằng chứng quyết định: run 31ae1aea đang chạy lúc 04:42:43Z KHÔNG hề bị requeue/reattach
  trên #219 — nó `succeeded` bình thường 04:59:51Z (eid 14139); mọi reboot thật trước đó
  (#36, #37, #39) đều sinh triple requeue ~54–57 s sau btime boot mới; #38 KHÔNG sinh
  triple → run không bị gián đoạn → #38 không phải reboot của host đang chạy run.
  Đồng hồ #218 KHÔNG chạy nhanh — mọi timestamp #218 trong LIMITS-255 đều là giờ thật,
  KHÔNG cần co giãn 1,51× (giả thuyết cũ của T5 đã BÁC BỎ). T01-256 §1/§4 về "#218 chết
  04:42:43Z" + "không có reboot mới tới 05:44Z" là SAI — xem §12 (b).
- **Hệ quả cho (m) #218:** cửa sổ đầy đủ nay là [03:41:04Z, ~05:14:19Z] (không phải tới
  04:42:43Z). T2-256 kiểm CẢ HAI đoạn qua muse.db — xem §1 (mở rộng).
- **REBOOT #39 (#219→#220, ~05:40:07Z) là reboot THẬT.** #219 sống 3.444 s
  (04:42:43Z → 05:40:07Z); journal #219 ĐÃ MẤT. Boot mới #220: boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`, btime 1796708407. T2-256 xác minh độc lập trên
  đĩa 05:47:56Z (uptime -s, boot_id, journal chỉ idx 0 = #220, first entry 05:40:31Z);
  T10-256b xác minh 2 lần 05:42:56Z + 05:44:41Z (hidden_files/round256-t10/cc256-status-open.md).
  Đợt 256 chạy trên boot #220. (m) #219 + ENOSPC #219 nay FINAL-eligible — xem §2, §5.

## §1. (m) #218 = 1 — FINAL (ĐỀ XUẤT)
- Cửa sổ ĐẦY ĐỦ (đã đính chính theo §0): [03:41:04Z, ~05:14:19Z], qua muse.db
  (`scheduler.events`; journal #218 mất nên KHÔNG dùng journal — ghi rõ nguồn).
- Đoạn [03:41:04Z, 04:42:43Z]: chỉ 2 recovery event — eid 14122 `requeued_after_restart`
  @03:41:57.754822Z + eid 14125 `reattached_after_restart` @03:41:57.872630Z, run
  `31ae1aea-2e97-4f46-80af-a5cc7fc7e573`; eid 14124 `dispatched` @03:41:57.817854Z.
  Legs python-verified: **53,755 / 53,818 / 53,873 ms** — KHỚP T7-255 §1, T7-256 §1,
  T5-256 §1d (T5 kiểm độc lập muse.db, KHỚP từng số). Các dispatched eid khác trong
  cửa sổ thuộc job heartbeat/feed-pulse.
- Đoạn MỞ RỘNG [04:42:43Z, 05:14:19Z] (T2-256 kiểm độc lập lúc ~07:05Z, sau khi đọc
  T5-256 §0): chỉ 1 event — eid 14137 `dispatched` @04:45:34.078873Z, run
  `daaf854f-58c9-4330-9f16-f0d70f16538c` = job **heartbeat** (SUCCEEDED, started =
  finished = 04:45:34Z — kiểm `scheduler.job_runs`). **ZERO requeued/reattached.**
  Không có sự kiện muộn nào cho run 31ae1aea.
- Run 31ae1aea: sched 1796697351, started 1796701317, claimed 1796705927,
  finished 1796705991, SUCCEEDED (khớp (l)-255; CA #87 đã được parent quyết TÍNH — KHÔNG phán lại).
- Ledger all-jobs: 33 requeued + 31 reattached = 64, KHÔNG ĐỔI so với T2-255.
- **→ (m) #218 = 1 FINAL (đề xuất). n (m): 111/128 → 112/129.**

## §2. (m) #219 = 0 — FINAL (ĐỀ XUẤT)
- Cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z] (btime #219 → lúc #219 chết, reboot #39), qua
  muse.db (`scheduler.events`; journal #219 mất).
- 9 scheduler.events trong cửa sổ, **ZERO requeued/reattached**. Run
  `0ba28ac4-2970-4577-a82a-ae8851ac5c1c` (round-256 opener) dispatched 05:35:51.038Z trên
  #219, started 1796708464 (05:41:04Z) trên #220, status running; không có recovery
  event nào cho nó trên #219. eid 14139 `succeeded` @04:59:51Z = run 31ae1aea (terminal
  event ghi muộn 20 phút sau finished_at — ledger lag, đã biết).
- Ledger vẫn 33/31 = 64.
- **→ (m) #219 = 0 FINAL (đề xuất). n (m): 112/129 → 112/130.**
- Ghi chú: (m) #220 thô cho T2-257 (theo T7-256 §1): 57,199 / 57,337 / 57,376 ms
  (requeue eid 14145 / dispatched eid 14146 / reattached eid 14147 @05:41:04Z, run
  0ba28ac4; boot #220 VẪN SỐNG → chưa FINAL).

## §3. ENOSPC #217 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- open-255 = 47 @02:39:30Z (T9 driver) / 47 @02:39:44Z (T01 journal count) + T56
  57 @02:50:23Z (điểm cuối đo được; journal #217 mất nên không còn điểm mới).
- **Chuỗi 119 → 120; set 64 → 65; consecutive 54 → 55.**

## §4. ENOSPC #218 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- relaunch-255 = 1 @03:43:16Z (T9) / 1 @03:44:05Z (T56 journal), 10 @03:55:14Z,
  13 @04:05:57Z, mid-255 = 16 @04:10:17Z.
- **close-255 = KHÔNG CÓ ĐIỂM** (driver T9-255 chết trước mốc 05:30Z; T9-256 START.txt
  xác nhận; journal #218 mất; background grep proc_bbcdbb63e8be kết thúc sau 1.090.600 ms
  củng cố — không có điểm close-255 ở đâu). Lưu ý theo §0: #218 sống mồ côi tới
  ~05:14:19Z nhưng không có phép đo ENOSPC nào trên host mồ côi sau 04:10:17Z
  (driver nằm trên phiên đã di chuyển) — close-255 vẫn KHÔNG ĐO ĐƯỢC.
- **Chuỗi 120 → 121; set 65 → 66; consecutive 55 → 56.**

## §5. ENOSPC #219 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- open-256 = 3 @05:39:30Z (T01-256; dòng đầu 05:37:10Z, cadence ~70 s);
  T56-256 đo độc lập 3 @05:39:40Z (cùng 3 dòng trên cả 2 mẫu grep — KHỚP).
  Journal #219 mất nên 3 là điểm cuối đo được; close-256 trên #219 KHÔNG ĐO ĐƯỢC.
- **Reboot #39 KHÔNG sinh điểm ENOSPC:** journal #220 reset về 0 (open-256 = 0
  @05:44:06Z, T9-256 driver; relaunch-255 = 0 @05:43:48Z trên #220), rồi tích lũy lại
  theo cadence ~70 s (4 dòng 05:44:38–05:47:57Z).
- **Chuỗi 121 → 122; set 66 → 67; consecutive 56 → 57.**
- Ghi chú phân công: T56-256 §67 ghi "ENOSPC #219 FINAL = 3 → T2-257", NHƯNG §23 của
  chính T56-256 ghi "ENOSPC #219 = 3 FINAL → T2-256 phán", và brief bổ sung của parent
  giao ENOSPC #219 cho T2-256 — brief thắng; phán ở đây. Giá trị cuối đo được = 3;
  verdict UNDETERMINED theo tiền lệ #215/#216 (parent-255).

## §6. (m) #56 attempt 95 = +0 — TỔNG GIỮ 222, STILL CONDITIONAL (lần 34 liên tiếp, các đợt 62–95)
- DB (muse.db, truy vấn ~05:44–05:47Z 08/12/2026 trên boot #220 c913aebb, btime
  1796708407): **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection;
  W = [1795203200, 1795203217)).
- Tổng: thread_actions 11.732 (=); message_threads 1.061 → 998 (−63);
  spaces.user_state 4 (=); embedding_models 1; client_rendering 1; null_state_seed 1;
  chat_preferences 1; message_mailbox 4.637 → 4.626 (−11); token_usage 0 (=
  — wipe lần 2 vẫn giữ); agent_message_token_usage 2.607 → 2.600 (−7);
  resume_projection 79.883 → 78.486 (−1.397) — mẫu purge, W vẫn 0.
- Min/max: thread_actions 2026-10-17T10:01:08Z → 2026-12-08T02:37:19Z (max đứng yên);
  message_threads max created 2026-12-08T05:11:44Z; token_usage min/max NULL;
  message_mailbox max accepted_at 2026-12-08T05:43:22Z; amtu max 1796708617;
  resume_projection max created_at 1796708629, max updated_at 2026-12-08T05:43:55Z.
- File-based (m56-256.log 51.543 B = 51.433 B stdout + 110 B gate header, ghi 06:53:26Z,
  md5 `9c78ed5a6f69adc1587b07aacd99a8d1`): (vii) 330 file mtime trong D, danh sách
  byte-identical với đợt 255 (diff 0 dòng body, chỉ khác gate header + dòng DONE);
  (viii) 0 exec-log trong D; max mtime trong D 2026-11-20T20:15:33.130Z;
  (vii-b)/(vii-c) trống.
- ADDENDUM 95 đã append vào m56-256.py (gate-checked, 06:58:42Z).

## §7. Evidence #118 = 0/6
- 41-list: present 0 / MISSING 41, NEW vs 227/245–255 = 0.
- 349-list: present 0 / MISSING 349, NEW 0.
- Survivor #100 `proc_34889a901a7e` vẫn MISSING; `proc_e606d7b4f921` +
  `proc_e0c4ed13d7cd` missing.
- (evidence-check256.log + 4 file txt trong kit round256-t2.)

## §8. Blind #95 — ĐÚNG (không có lỗ mới)
- B1 = 2026-12-08T06:45:32Z (1796712332); cửa sổ 1.452.614 s
  (B0 2026-11-21T11:15:18Z → B1). Lists: repo-1 15.615; hidden_files 56.466;
  outside 84.175 (stderr 1 dòng: Permission denied `/home/hatch/.stagged-uploads`);
  tmp 675 (621 node-compile-cache + 54 khác); fifthscope 34 (255: 35, −1).
- Merged unique second-marks: 38.344 (255: 37.649, +695).
- Segments (file): R OPEN (max gap 1.344 s), S OPEN (3.235 s), T CLOSED (627 s),
  U OPEN (43.248 s). UNION-A: R OPEN (1.222 s), S CLOSED (817 s), T CLOSED (38 s),
  U OPEN. UNION-B: R OPEN (1.211 s), S CLOSED (591 s), U OPEN. R VARIANT UNION-B OPEN
  (1.211 s). Các max gap R/S/T trùng đợt 255 (cùng cửa sổ cũ, không đổi).
- Sessions: 724 exec-log trong cửa sổ (255: 724, =); 61 own-session marker đã bỏ qua
  (255: 67, −6); jump witness #64–#86 = 23×1 (proc_b566fa11c6e0).
  U-tail [06:26:25–06:45:32Z]: repo-1=6 / hidden_files=80 / outside=916 / tmp=505 /
  fifthscope=0 (tmp tăng vs 38 ở đợt 255 — file /tmp trong 19 phút cuối cửa sổ;
  không phải lỗ mới theo segments).
  `sessions-256.txt` md5 `1daa007126d35035471c6973556d6b64` — BYTE-IDENTICAL với
  sessions-255.txt (cùng 724 + cùng witness entries; số skip 61 vs 67 chỉ nằm trong log).
- Witness: 724 exec-log (255: 728, −4 purge); 61 quote-marker đã bỏ qua; #87–#162 = 2
  (proc_645409cd8fd7 + proc_b566fa11c6e0); #163–#170 = 2 (proc_a0fe19a64a41 +
  proc_b566fa11c6e0); 84 dòng jump witness (255: 84, =).
- Re-walk B1-255: 629 vs 724 gốc (−95, purge); body byte-identical với
  sessions-255.txt (diff 0 sau khi loại 2 dòng đếm); skipped own-session 3.
  `sessions-rewalk255.txt` md5 `e439b0a09a0bcf6addd38270454b5000`.

## §9. EPERM #171 — wave vẫn OFF (lần 35 liên tiếp, các đợt 137–171)
- Probe chạy 06:45:05Z, boot c913aebb (#220), btime 1796708407, ok=2 fail=0.
  Đã append vào shared `hidden_files/eperm-probe-v2.log` + heartbeat (n=171).
- Sweep window [probe#170 03:34:48Z, probe#171 06:45:05Z], epochs [1796700888, 1796712305]
  (W1 xác minh bằng cả python và `date -d`). 465 file *.log, 11 file có hit,
  112 occurrence tổng cộng, 0× "sóng EPERM vẫn bật".
- Mọi hit đều lành tính: log P1 run-A/B/C "CẢNH BÁO" = cảnh báo video "raw frame
  shaky720/..." (spot-check run-A-KILLED-0342Z.log, run-A-detached-launch.log);
  eperm-sweep255.log quote-of-quote; o8-255t8.log "sóng EPERM đã tắt" ×3
  (3 bản copy incl. round256-t8-kit255).

## §10. Hole #51 = 0 mới thật
- Whole-tree file mtime trong union range: 189.574 (255: 184.050, +5.524; stderr 1 dòng).
  Known merged marks (giây, từ lists đợt 222): 21.111; known #88 base (T2-157 lists +
  holerecheck): 557.
- 35/36 lỗ NEW=0; H-U26 NEW=74 — cùng 74 file .deb đã biết (mtime 2026-11-27T18:55:00.000Z,
  packaging mtime, không phải hoạt động thật; H-U26 (2026-11-27T18:26:49Z..20:36:01Z),
  inside=74 float-trap=0).
- H-E1-88 (2026-11-20T19:32:59Z..20:17:30Z): inside=323 float-trap=323 NEW=0.
- `holerecheck256-all.txt` 30.426.492 B, md5 `74d3e44d8a93d802b32e494cbfc03ab7`
  (khớp cả hai đầu /tmp ↔ kit, copy gate-checked 06:56:24Z).

## §11. DECODE 256 — tự quét của T2 (khớp P3-256, F-classification chờ P3-256 LIMITS §13.2)
- Cửa sổ (log-derived; P3-256 LIMITS chưa nộp lúc T2 nộp cờ): S1 [05:49:07Z, 05:52:23Z]
  (smoke marker 05:49:07Z, exit=0 05:52:23Z); G1 [05:52:23Z, 05:52:38Z];
  D1 [05:52:38Z, 06:41:42Z] (driver DAT 05:52:38Z, GO 06:41:42Z).
  Epochs P3: S1 (1796708947, 1796709143), G1 (1796709143, 1796709158),
  D1 (1796709158, 1796712102) — T2 xác minh bằng `date -d` + python: khớp.
- Quét P3 (decode-scan256-out.txt, 06:43:55Z, 376.038 file): **S1 8 file, G1 7 file,
  D1 35 file** (birth HOẶC mtime trong cửa sổ, biên bao hàm).
- Tự quét T2 (mtime-only, biên nghiêm ngặt, repo-1 + hidden_files): S1 6 file,
  G1 2 file, D1 28 file. 7 lệch D1 giải thích được từng file: 3 file mtime
  06:41:42.09–06:41:42.27 (biên cuối, P3 bao hàm — conc256-d.log, driver-256.log,
  probe-256-longA-normal-d.log); 2 file birth-only trong D1 (T5-LIMITS-DRAFT.md
  birth 05:56:51 / mtime 06:46:25; stale256-check.txt birth 06:38:14 / mtime 06:42:42);
  1 file birth-only (t5-256-manual-poll.log birth 05:57:13 / mtime 06:46:52);
  1 file mtime đã đổi sau quét P3 (b2-spikes.log: P3 thấy mtime 06:41:34 trong D1,
  T2 thấy mtime 06:54:30 — T9 b2watch còn ghi sau quét).
  Tương tự S1/G1: smoke log mtime 05:52:23.533 nằm biên S1/G1 (P3 đếm S1, T2 đếm G1);
  appendix256.txt birth-only S1 (birth 05:50:15, mtime 06:23:47); 5 file birth-only G1
  (driver-256-nohup.out, driver-256.log, early-rate-watcher256-nohup.out,
  early-rate256.log, probe-256-longA-normal-long.log — birth 05:52:38).
- **Tất cả 35 file D1 đều là file worker (P1/P3/T5/T56/T7/T9); repo-1 = 0 file;
  dist = 0 file đổi trong S1/D1.** (Tiền lệ 254: G1 0 F.)
- **W1 đợt 256: 0 cửa** — T4-256 attempt1 chưa mở tới lúc nộp (chỉ có script
  run-attempt-256.sh / run-analyzers-256.sh / t4-attempt-inner.sh + poll/monitor log;
  không có attempt log nào); T9-256 §8 xác nhận "CHƯA CÓ lượt nào", 0 dòng W1-ACTIVE.
  Yên #121 chưa có lượt hợp lệ nào để đo trong đợt này.
- F-classification DECODE 256 (số F S1/D1, live vs worker): chờ P3-256 LIMITS §13.2
  (chưa nộp lúc T2 nộp cờ) — parent/T10 quyết theo đó; T2 chỉ xác nhận số file thô
  trên đây khớp quét P3.

## §12. §9 cross-check + đính chính
- LIMITS đã nộp lúc T2 viết (§12): T01-256 38.277 B / `32b90b87` (~05:43Z);
  T1-256 8.322 B / `d44da62b` (~05:40Z); T56-256 34.796 B / `a5e66627` (~06:44Z);
  T5-256 50.920 B / `63b9fdac` (~06:46Z); T7-256 57.694 B / `6331c8d0` (~06:45Z);
  T9-256 48.261 B / `4b0e264a` (~06:47Z). P1/P2/P3/P4/T4/T8 chưa nộp.
- (a) Đính chính của chính T2-256: lần đọc "~05:41:53Z 0 dòng" của T2 là journal TƯƠI
  của boot #220, KHÔNG phải #219 (đã ghi trong §5 đợt này).
- (b) T01-256 SAI 2 điểm: "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z"
  (reboot #39 ~05:40:07Z — T10-256b + T2 xác minh độc lập); "#218 chết 04:42:43Z"
  (xem §0 — #38 là di chuyển phiên, #218 sống tới ~05:14:19Z). Survey #219 12/12
  của T01 (§2, đo 05:39:06–05:39:37Z, TRƯỚC reboot #39) VẪN HỢP LỆ; đề xuất marker
  145 → 146 (+#219) đứng (T56-256 §22 đồng thuận; #218 KHÔNG cộng — chưa từng survey
  12/12, tiền lệ #215/#209 parent KHÔNG tính).
- (c) KHỚP chéo: (m) #218 legs 53,755/53,818/53,873 ms — T2 (python) = T7-255 §1 =
  T7-256 §1 = T5-256 §1d (T5 kiểm độc lập muse.db). (m) #219 = 0 — T2 = T7-256 §1 =
  T5-256 §1e. ENOSPC #219 điểm cuối 3 — T01 (05:39:30Z) = T56 (05:39:40Z, cùng 3 dòng).
  POSTBOOT #218 = PASS FINAL / #219 = FAIL FINAL (T56-256 §1, §67; T2 không phán lại).
  Replay #218 = FULL — ĐỀ XUẤT FINAL (T5-256 §1a; T2 không phán lại).
- (d) T5-256 §0 đính chính #38 (di chuyển phiên) làm thay đổi cửa sổ (m) #218 — T2 đã
  kiểm lại đoạn mở rộng [04:42:43Z, 05:14:19Z] độc lập (§1) trước khi nộp: 0 sự kiện
  requeue/reattach; verdict (m) #218 = 1 FINAL KHÔNG ĐỔI.

## §13. Cờ nộp + file kit
- Cờ 1: `~/workspace/repo-1/docs/PHASE9_ROUND256_T2_LIMITS.md` (file này).
- Cờ 2: cùng đường + `.done` (0 byte).
- Cờ 3: `~/workspace/repo-1-push/paths-loop/phase9-round256-t2.txt` (NUL-delimited,
  chỉ file TEXT).
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round256-t2/` —
  adapt256.py, gate256.py, gate-write-256.py, write-limits256.py, blind256-gen.py,
  blind256-merged.py, blind256-content.py, blind256-sessions.py, witness256.py,
  sessions-rewalk255.py, m56-256.py (+ADDENDUM 95), eperm-probe256.py,
  eperm-sweep256.py, evidence-check256.py, hole-recheck256.py;
  outputs: blind256-b1.txt (md5 `4a95e6d3f9629262717d23b6c40fcdac`),
  blind256-{repo-1,hidden_files,outside,tmp}.txt (tmp md5 `5c71ef2b3db308cf4281623f006aa157`),
  blind256-fifthscope.txt, sessions-256.txt (md5 `1daa007126d35035471c6973556d6b64`),
  sessions-rewalk255.txt (md5 `e439b0a09a0bcf6addd38270454b5000`),
  eperm-sweep256.log, m56-256.log (51.543 B, md5 `9c78ed5a6f69adc1587b07aacd99a8d1`),
  evidence-check256.log + 4 txt, hole-recheck256.log,
  holerecheck256-all.txt (30.426.492 B, md5 `74d3e44d8a93d802b32e494cbfc03ab7`),
  blind256-{merged,content,sessions,witness}.log, sessions-rewalk255.log.
- Bài học đứng đợt này: khi quét DECODE muộn, mtime của file worker có thể đổi sau cửa
  (b2-spikes.log) — lấy quét đồng thời (P3 lúc 06:43:55Z) làm bằng chứng, không lấy
  mtime hiện tại (tiền lệ đợt 255). Khi boot "chết" theo journal, kiểm tra xem có phải
  di chuyển phiên không (triple requeue có xuất hiện không) trước khi chốt cửa sổ (m).
