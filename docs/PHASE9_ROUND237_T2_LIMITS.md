# [2026-12-05T12:57:11.925Z] GATE237 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND237_T2_LIMITS.md (LIMITS237) (waits=0, final re-check clean)
# PHASE9 — ROUND 237 — T2 LIMITS (mù / ENOSPC / (m)-FINAL / evidence)

T2-237 (session `8c3355fa-03b6-4222-bd61-7bbbfb887eb5`), đợt 237 (đợt thứ 47 theo hướng mới;
Editing Core — Audio Mixer), mở lượt cron 18:35 +07 05/12/2026 (run `8bdc2bf4-4576-4476-899f-70087e82053e`)
trên boot #188 (btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-…`). Hạn cứng 14:35:51Z 05/12/2026.
Nguồn quyết: aggregate-236 §14.2 (parent, 93.820 B / `414df610`, 17 bullet (a)–(q) — KHỚP brief,
kiểm lúc mở 11:41Z và kiểm lại 11:54Z, KHÔNG ĐỔI). KHÔNG dùng MEMORY.md / AGENTS.md /
muse.db làm nguồn quyết cho các số vòng lặp (chỉ dùng muse.db để kiểm (m) #186/#56,
xem §1/§7). KHÔNG PUSH — chỉ stage.

## §0. BỐI CẢNH + TRẠNG THÁI ĐĨA LÚC MỞ ĐỢT (ghi nhận, parent quyết nếu cần)

| File | Trạng thái lúc T2 kiểm | Ghi chú |
|---|---|---|
| aggregate-236 | **93.820 B / `414df610`, mtime 11:36:34.570Z** | §14.2-236 bản parent (17 bullet) — KHỚP brief; parent viết lúc 11:36:34Z (T7-237 §1 cũng xác nhận; lượt main-chat mở 18:24 +07 = 11:24Z, bản viết lúc 11:36:34Z) |
| aggregate-234 | **61.789 B / `006b7c5d`, mtime 11:25:17.286Z** | Nội dung = bản lật #3 (T2-236 §0.2), md5 KHÔNG ĐỔI so với 09:16:22Z; mtime dời 09:16:22Z → 11:25:17Z — có ghi lại nội dung lật #3 lúc 11:25:17Z |
| aggregate-235 | **82.393 B / `bb7c312c`, mtime 11:25:34.201Z** | Nội dung = bản lật §14.2-235 (T2-236 §0.2), md5 KHÔNG ĐỔI so với 09:23:41Z; mtime dời → 11:25:34Z — ghi lại lần 2, nội dung không đổi |
| GAP | **1.692.759 B / `dec055a5`, mtime 11:44:48Z** | Từ 1.668.249 B / `5f602483` lúc T2-236 kiểm — tăng 24.510 B (T01-237 append §165 + ghi chép đóng 236; T01-237 xác minh trước khi làm việc GAP = 1.668.249 B / `5f602483`, 3.031 dòng) |

- **Ghi lại lần 4 (agg-234/235):** hai file bị ghi lại nội dung lật #3 lúc 11:25:17Z/11:25:34Z
  (cách nhau 17 s — cùng mẫu 2 lần ghi liên tiếp như lật #3: 09:16:22Z/09:16:29Z), md5
  KHÔNG ĐỔI nên KHÔNG phải lật nội dung mới. T2 ghi nhận đúng mẫu này cho parent (theo
  bàn giao T2-236 §11 item 9) và KHÔNG tự ý khôi phục (đó là việc của parent lúc đóng 237).
- **Ngoại lệ T7-237 §1:** signal/result_summary của run 917d0ef6 mang narrative pre-fill #38
  (LỖI THỜI — ghi lúc finished 11:24:29Z, TRƯỚC khi parent viết aggregate-236 lúc 11:36:34Z).
  T2 KHÔNG dùng signal làm nền; nền chính thức vẫn là §14.2-236 bản parent.
- **Ảnh hưởng tới T2-237: KHÔNG.** Mọi đầu vào chuỗi lấy từ §14.2-236 (đã xác minh md5 2 lần).

## §1. (m) #186 FINAL = 1 — ĐỀ XUẤT (xác minh độc lập, muse.db tươi ~11:47Z 05/12/2026)

- **Nguồn chính:** T7-236 §5: 3 legs 46,728 / 46,798 / 46,826 ms (eids 13404/13405/13406,
  run c1d8e8b8 — bị requeue sau reboot #186).
- **T2-237 kiểm lại độc lập từ `scheduler.events` (muse.db, ~11:47Z):**
  - eid 13385 dispatched c1d8e8b8 @05:35:51.039862Z = sched +0,040 s (TRƯỚC btime #186).
  - eid 13404 `requeued_after_restart` @07:29:39.72834Z = btime #186 (07:28:53Z) + 46,728 s;
    detail "daemon startup recovery".
  - eid 13405 `dispatched` @07:29:39.798426Z = +46,798 s; detail "scheduled".
  - eid 13406 `reattached_after_restart` @07:29:39.82588Z = +46,826 s; detail
    "re-keyed waiter on active execute turn".
  - Đọc trực tiếp eid 13381–13410: khớp từng micro-giây với appendix của T7-236
    (13381 reconciled @05:35:35.834787Z; 13382 dispatched heartbeat @05:35:35.907552Z;
    13383 succeeded; 13384 reconciled @05:35:51.023967Z; 13385 dispatched c1d8e8b8;
    13386–13403 chỉ reconciled/dispatched/succeeded heartbeat/feed-pulse;
    13407+ heartbeat tiếp tục). KHÔNG có leg requeue nào khác giữa 13385 và 13404.
- **Quét requeue-class trong [btime #186, btime #187]: CHỈ 2 hàng** — eid 13404 +
  13406, cùng run c1d8e8b8. Không run nào khác bị requeue sau reboot #186.
- **T2-237 kiểm lại độc lập từ `scheduler.job_runs`:** run
  `c1d8e8b8-5716-43c2-ad77-2f29c9721441`: sched 1796448951 (= 05:35:51Z), started
  1796455779 (= btime #186 + 46 s, trùng giây requeue), finished 1796459807
  (= 08:36:47Z), status timeout, timed_out true, claimed 1796459789,
  boot_gen `cron_boot_125d671a…` — khớp T7-236 từng số (kể cả cf-cuối 18 s).
  Run 917d0ef6: sched 1796459751, started 1796463033, finished 1796469869,
  status succeeded. Run hiện tại 8bdc2bf4: sched = started = 1796470551
  (11:35:51Z), status running, finished NULL.
- **Đối chiếu T7-237 (§5, kiểm lại độc lập):** (m) #186 thô 46,728 / 46,798 / 46,826 ms
  KHÔNG ĐỔI (eids 13404/13405/13406 — giống hệt T7-236); "CHỈ run c1d8e8b8 nằm ngang
  reboot #186... T2-237 có thể chốt (m) #186 = FINAL (không phải RỖNG)". **2 luồng
  độc lập đồng thuận.**
- **Lưu ý phương pháp (T7-237 §5, T2 áp dụng):** query cột started_at < btime <
  finished_at trả 0 hàng cho cả #186 lẫn #187 — vì started_at_utc BỊ VIẾT LẠI về giờ
  requeue (c1d8e8b8: 1796455779; 917d0ef6: 1796463033 — đều sau btime). Cột
  started/finished KHÔNG dùng được để phán "nằm ngang"; phải dùng event (dispatched
  trước btime + requeue sau btime + finished sau btime) như trên.
- **Kết luận: (m) #186 KHÔNG RỖNG — 1 run nằm ngang (c1d8e8b8), 3 legs.**
- **Đề xuất FINAL #186 = 1 (parent quyết).** Tiền lệ: #184 (3 legs 43,015 / 43,101 /
  43,147 ms, 1 run) → FINAL 1 ở (d)-235; #181 (0 run) → FINAL 0; #183 UNDETERMINED
  do envelope straddle (biên 6 ms < độ chính xác đồng hồ ≥ 33 s — T2-234) — #186
  không có vấn đề đó (biên legs 98 ms, 1 run duy nhất, event rõ ràng).
- (m) #187 thô (T7-237, → T2-238 FINAL): 47,496 / 47,565 / 47,601 ms (eids
  13428/13429/13430, run 917d0ef6 duy nhất). (m) #188 SƠ BỘ RỖNG (T7-237 —
  T7-238 xác nhận lại).

## §2. ENOSPC #186 FINAL + #187 FINAL — ĐỀ XUẤT: CẢ HAI UNDETERMINED (fail-closed; parent quyết)

### 2.1. Dữ kiện thô #186 (3 nguồn độc lập, khớp nhau)

- T9-235 §6.2: **1/1/1 @07:30:59Z → 16/16/16 @07:50:00Z**.
- T56-236 §3: **50 dòng @09:01:15Z** (đang tăng: 49 @09:00Z → 50 @09:01:15Z, ~1/phút;
  đầu 07:30:49Z = btime +116 s, mới nhất 09:00:49Z; toàn home-assistant-ensure.service,
  lỗi inotify watch cgroup).
- T9-236 §6: **50 @09:01:25Z** (open-236 probe; khớp T56-236). Mẫu cuối quan sát 50.
- **Đuôi mù: 09:01:25Z → 09:29:46Z (chết boot #186) = 1.701 s.** Journal mất theo reboot.

### 2.2. Dữ kiện thô #187 (FINAL thuộc đợt này theo bàn giao T9-236/T2-236 §11)

- T9-236 §6: **25 @09:59:18Z → 26 @10:00:18Z → 69 @10:50:19Z** (ba grep đồng thuận ở
  close probe). Tốc độ ~0,86/phút (26→69 trong 50 phút; 25 trong 29,5 phút đầu đời
  = 0,85/phút — ổn định suốt đời #187).
- **Đuôi mù: 10:50:19Z → 11:26:32Z (chết boot #187, btime #188 1796469992) = 2.173 s.**
  Journal mất theo reboot — **T2-237 xác minh trực tiếp:** `journalctl --list-boots`
  chỉ còn 1 boot (hiện tại #188, `c46bc7b6…`); `journalctl -b -1` không còn (0 dòng
  "No space left on device" — boot cũ đã mất). Không thể đếm lại số cuối của #187 từ đĩa.
- Headroom: 0 tại cả 6 probe (trần inotify 63.737) — theo T9-236 §6 (log
  `headroom-log-FROZEN.txt` 6 dòng, md5 `3536ef6d`).

### 2.3. Đề xuất FINAL + chuỗi

- **ENOSPC #186 FINAL = UNDETERMINED (fail-closed).** Lý do: số journal cuối trong đuôi
  mù 1.701 s KHÔNG quan sát được; số cuối quan sát được là 50 @09:01:25Z và đang tăng
  ~1/phút — không loại trừ được diễn biến trong 1.701 s mù.
- **ENOSPC #187 FINAL = UNDETERMINED (fail-closed).** Lý do: số journal cuối trong đuôi
  mù 2.173 s KHÔNG quan sát được (journal mất theo reboot, đã xác minh trực tiếp);
  số cuối quan sát được là 69 @10:50:19Z và đang tăng ~0,86/phút.
- **Tiền lệ (bắt buộc):** ENOSPC FINAL #180/#181/#182/#183/#184/#185 ĐỀU UNDETERMINED,
  kể cả #182 với đuôi mù ngắn nhất từ trước **327 s < 1.701 s < 2.173 s**. Đảo ngược
  tiền lệ ở #186/#187 (đuôi mù DÀI hơn nhiều) là không có cơ sở.
- **Chuỗi đề xuất: #186: chuỗi 89 → 90; tập 34 → 35; liên tiếp 24 → 25 (#162–#186).
  #187: chuỗi 90 → 91; tập 35 → 36; liên tiếp 25 → 26 (#162–#187).**
  (Nền (d)-236: chuỗi 88 → 89, tập 33 → 34, liên tiếp 23 → 24 sau #185.)
- **Bối cảnh (không lái verdict):** pin-cuối #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (T9-237 + T5-237
  đồng thuận, 31/32 khớp tuyệt đối + 1 ghi chú phương pháp — tiêu chí KHÁC: balloon có
  tái ghim CEIL không; ENOSPC FINAL chạy theo số journal cuối không quan sát được).
  E-247 MỞ LẠI (ghìm lần 5 trên #187) — thuộc T9-237, T2 chỉ ghi lại.

## §3. Blind #78 — ĐỨNG (không có jump witness thật)

B0 = 2026-11-21T11:15:18Z (1795259718, đóng băng); B1 = 2026-12-05T11:46:30Z
(1796471190, = probe #154 11:46:21Z +9 s); cửa sổ 1.201.472 s. Log: `blind237-merged.log`
(12.969 B / `47d60ae9`, 11:50:07Z), `blind237-content.log` (31.437 B / `25917ee0`,
11:50:12Z), `blind237-sessions.log` (2.495 B / `f6ccb0ec`, 11:50:16Z),
`blind237-witness.log` (15.384 B / `9adb7403`, 11:50:18Z). File gen: repo-1 14.713 file
(+193 so với 14.520 đợt 236); hidden_files 40.843 (+863); outside 35.311 (+2.634);
tmp 58 (giảm từ 138 — /tmp bị xóa bởi các reboot); fifth 32. Find stderr 1 dòng:
`find /home/hatch/.stagged-uploads: Permission denied` — lành tính, như 227/231–236.

### 3.1. Merged second-marks + gaps (KHÔNG ĐỔI)

- **Unique second-marks: 27.696 (+547 so với 27.149 đợt 236).**
- **R: max gap 1.344 s OPEN** (2026-11-21T11:15:18Z → 11:37:42Z; floor 1.147 s).
- **S: max gap 3.235 s OPEN** (2026-11-21T13:01:51Z → 13:55:46Z).
- **T: max gap 627 s CLOSED** (2026-11-21T15:22:55Z → 15:33:22Z).
- **U: max gap 43.248 s OPEN** (2026-12-02T11:43:11Z → 23:43:59Z); thứ hai 42.993 s
  (2026-12-04T11:45:07Z → 23:41:40Z). U top-2 KHÔNG ĐỔI.

### 3.2. Content (file + content marks)

- File second-marks: 27.696. **UNION-A U: 46.918 marks (+665 so với 46.253 đợt 236);
  UNION-B U: 47.004 marks (+665 so với 46.339).**
- R UNION-A: 12 marks, max gap 1.222 s OPEN; R UNION-B: 13 marks, max gap 1.211 s
  OPEN; R variant UNION-B + dispatch 11:35:51Z (DB, không tính vào union): 14 marks.
- S UNION-A: 647 marks, max gap 817 s; S UNION-B: 648 marks, max gap 591 s CLOSED
  (#65-head 14:35:12Z chẻ gap 817 s thành 591 s + 226 s).
- T UNION-A: 356 marks, max gap 38 s CLOSED.
- Per-source trong U (ANY boot): replay-watch-230: 272; 232: 70 (không đổi); 233: 142
  (không đổi); 234: 159 (không đổi); 235: 45 (đã hoàn tất); 236: 37 (đã hoàn tất —
  đợt 236 còn 10 live); 237: MISSING (T56-237 chưa tạo log — live). ram-sampler-230:
  125; 232: 82 (không đổi); 233: 67 (không đổi); 234: 65 (không đổi); 235: 79 (đã
  hoàn tất); 236: 111 (đã hoàn tất — đợt 236 còn 3 live); 237: 4 (live, T9-237 đang
  chạy). ram-sampler-214 MISSING (đứng — file không bao giờ tồn tại).
  System marks vẫn dừng ở #103 (stale).

### 3.3. Sessions — 288 exec-logs, jump witness #64–#86 = 0

- Exec-logs trong cửa sổ: **288** (so với 298 đợt 236 — giảm 10 do mtime trôi, xem
  re-walk dưới).
- Jump witness #64–#86: **tất cả = 0**. Exec-logs có mtime trong R/S/T: 0/0/0;
  trong U: 288. Content ts trong R union max gap: 0; trong U file max gap: 0.
- R-head 0/0/0/0/0; R-tail 2/51/0/0/0; S-head 5/118/9/0/0; S-tail 0/38/0/0/0;
  T-head 4/135/98/0/0; T-tail 1/42/1/0/0; U-head 0/5/0/0/0; U-tail 44/145/94/58/10
  (burst hoạt động đợt 237, 11:27–11:46Z).
- **Skipped own-session marker logs: 15 (tăng 1 so với 14 đợt 236).** Re-walk chỉ-đọc
  độc lập (`/tmp/rewalk237.py`, chạy 11:51:33Z, cùng logic loại trừ thư mục + marker
  list của script): cửa B1-236: 231 exec-logs / 11 marker-logs; cửa B1-237: 288 /
  15 — KHỚP script (288/15). **4 log marker MỚI** vào cửa giữa B1-236 và B1-237 (đều
  hit 'round236-t2': `proc_e45d4b14064d.log` mtime 11:43:46Z,
  `proc_7946c4119e4b.log` mtime 11:42:07Z, `proc_9b057c6b457f.log` mtime 10:16:51Z,
  `proc_d418a7ff4c3e.log` mtime 09:47:26Z — log phân tích trích đường dẫn round236-t2,
  không phải hoạt động mới); **0 log rời tập** (diff +4, −0). Chênh script-236 (14)
  vs re-walk cửa B1-236 (11) = 3 log live bị trôi mtime qua B1-236 sau snapshot
  09:07:05Z (cùng hiện tượng T2-236 §3.3 đã ghi — 9 log trôi lúc đó). Tập hợp ổn định
  nếu tính trôi mtime live — không phải thay đổi nội dung. (Caveat ghi trung thực vì
  tập chính xác không tái hiện được sau snapshot.)

### 3.4. Witness — FALSE WITNESS duy nhất, đã phân loại (giống hệt đợt 236)

- Jump witness #87–#106-B: **tất cả = 0**.
- **#107-B/#108-A đến #170: tất cả = 1 (64 dòng) — MỌI DÒNG ĐỀU TỪ CÙNG MỘT LOG:**
  `proc_83c1437384d2.log` (agent `081ebd4a-9dea-457f-a727-b488d27b25fa` = T8-235,
  3.226 B, mtime 07:27:05Z 05/12). **Đã phân loại FALSE WITNESS** (đọc trực tiếp
  log ở đợt 236): tạo 07:26:55Z 05/12 ("GATE 7/7 VANG 2026-12-05T07:26:55Z truoc
  replay-precheck"); 4 timestamp 2026-11-24T18:02:05Z (dòng 20–23) là BẢN GHI
  trigger B2 ĐƯỢC TRÍCH từ đợt cũ ("RUNSPAN đợt 181",
  `planb-b2-samplefor-150s last_ts=2026-11-24T18:02:05Z`). Cùng họ với fragment
  m56 của T2-229 (`proc_cade6b00631e.log`) ở đợt 232, đã bị prune.
- **Kết luận blind #78: không có jump witness thật; blind ĐỨNG.**

## §4. EPERM #154 — SÓNG VẪN TẮT (lần thứ 18 liên tiếp)

- Probe #154: chạy 11:46:21Z, **ok=2 fail=0**, boot `c46bc7b6` (#188), heartbeat
  n=154, ts=2026-12-05T11:46:21Z (script `eperm-probe237.py`; heartbeat
  `eperm-probe-v2.heartbeat`).
- Sweep #154: cửa sổ [probe#153 2026-12-05T09:04:23Z, probe#154 2026-12-05T11:46:21Z]
  = epoch [1796461463, 1796471181]; **255 file *.log** có mtime trong cửa; **2 file**
  có hit, **tổng 6 occurrence** (log `eperm-sweep154.log`, 1.261 B / `016842dc`,
  12:34:03Z — waits=2 vì cửa W1 12:32–12:34Z, xem §8).
- Phân loại hit:
  - `round236-t2/eperm-sweep153.log`: 2× "Operation not permitted" + 1× "sóng EPERM
    đã tắt" — **toàn bộ là TRÍCH DẪN** kết quả sweep-153 trong log sweep-153.
  - `round236-t8/o8-236t8.log` (T8-236): 3× "sóng EPERM đã tắt" — **TRÍCH DẪN**
    (log O8 trích kết quả sweep).
- 0 hit "sóng EPERM vẫn bật" → **sóng EPERM TẮT, lần thứ 18 liên tiếp**
  (#136–#146 + #148–#154; #147 bỏ qua, sweep-covered).
- Lưu ý: `__PROBE154_TS__` trong `eperm-sweep237.py` đã điền đúng
  2026-12-05T11:46:21Z (gate-checked, 3 placeholder, 12:29:16Z — sau khi cửa DECODE đóng).

## §5. Hole #34 — 0 hole mới

- Log: `hole-recheck34.log` (11.127 B / `407cde1f`, 12:49:11Z); all-file
  `holerecheck237-all.txt` (15.913.986 B / `31de5cc4`, 112.638 dòng — copy vào
  round237-t2 sau gate check 12:49:11Z, md5 khớp /tmp; find stderr 1 dòng
  `.stagged-uploads` Permission denied, lành tính).
- Whole-tree file có mtime trong union range: **112.638** (tăng 3.898 so với 108.740
  đợt 236 — hoạt động đợt 237).
- **36 hole: NEW=0 tất cả**, trừ H-U26: inside=74, float-trap=0, **NEW=74 (cơ học)** —
  vẫn là 74 file `libgst*.so` trong `workspace/tmp-q6r3-debroot/usr/lib/
  x86_64-linux-gnu/gstreamer-1.0/` (mtime 2026-11-27T18:55:00.000Z) — **tái phân
  loại: artefact giải nén .deb (như đợt 235/236), KHÔNG phải hole**. Các hole còn lại:
  inside = float-trap (H-S3 1/1, H-U2 1/1, H-U3 10/10, H-U9 1/1, H-U11 1/1, H-S4 1/1,
  H-T2 1/1, H-U12 1/1, H-U13 2/2, H-U14 3/3, H-U15 1/1, H-U16 3/3, H-U23 1/1,
  H-E1-88 323/323) hoặc 0 — NEW=0.
- **Kết luận: hole #34 = 0 hole mới.**

## §6. Evidence #101 — 0/6 (KHÔNG ĐỔI)

- Log: `evidence-check101.log` (823 B / `1c0db5bc`, 12:34:14Z); outputs
  `evidence-check237-41missing.txt` (4.018 B), `evidence-check237-349.txt`
  (34.202 B), `evidence-check237-missing.txt` (34.202 B),
  `evidence-check237-newmissing.txt` (1 B).
- 41-list: unique exec-log path trích từ 189 log: 41; missing trong hồ sơ 193: 132;
  missing trong hồ sơ 227: 41; **237: present 0; MISSING 41; NEW missing kể từ
  227: 0.**
- 349-list (dùng lại `evidence-check193-349.txt`, cùng 189 blind list): exec-log
  path: 349; missing trong hồ sơ 227: 349; **237: present 0; MISSING 349; NEW
  missing kể từ 227: 0.**
- #100 survivor `proc_34889a901a7e` present: **False** — **evidence #101 = 0/6**
  (mất file cuối cùng giữa đợt 193 và 194 — đứng từ đợt 235).

## §7. (m) #56 attempt 78 — TỔNG GIỮ 222, STILL CONDITIONAL (+0 lần thứ 17 liên tiếp)

- W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
  D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
- **DB totals (muse.db tươi ~11:48Z, đếm TRƯỚC W-counts, F-202-T2-2):**
  thread_actions 11.007 → **11.050 (+43)**; message_threads 1.007 → **1.015 (+8)**;
  spaces.user_state 4 (=); embedding_models 1 (=); client_rendering 1 (=);
  null_state_seed 1 (=); chat_preferences 1 (=); message_mailbox 4.833 → **4.706
  (−127)**; agent.token_usage **0 (=)**; agent_message_token_usage 2.633 → **2.601
  (−32)**; resume_projection 79.024 → **78.963 (−61)**; shell.user_state 5 (=,
  bảng khác, không nằm trong tổng). Ba bảng GIẢM (message_mailbox −127,
  agent_message_token_usage −32, resume_projection −61) — pattern purge/compaction
  (như các lan 58/59 đã ghi), không phải pattern hoạt động đợt 237; W-counts vẫn 0
  nên không ảnh hưởng verdict.
- **Kiểm token_usage lần 13: 0 rows, min/max created_at NULL/NULL** — wipe lần 2
  vẫn tồn tại, KHÔNG có bằng chứng wipe lần 3.
- **Kiểu cột KIỂM LẠI từ table docs trước khi chạy** (như lần 73/74/75/76/77, KHỚP TOÀN
  BỘ): thread_actions.created_at text; message_threads created_at/updated_at text;
  user_state 6 cột (accessed_at_ms/last_opened_at_ms/sharing_updated_at_ms/
  sharing_accept_reported_at_ms bigint ms; last_accessed_at/pinned_at timestamptz);
  embedding_models.created_at / client_rendering.declared_at /
  message_mailbox.accepted_at timestamptz; null_state_seed.seeded_at_ms /
  chat_preferences.active_root_cleared_at_ms bigint ms;
  agent_message_token_usage.created_at bigint epoch s; resume_projection.created_at
  bigint (đếm kép s + ms), updated_at timestamptz. (Mẫu text created_at kiểm trực
  tiếp: '2026-12-05T11:38:33Z' — ISO +Z, đúng định dạng để so sánh epoch.)
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection; gồm (clxvi)
  message_mailbox accepted_at và (clxx) agent_message_token_usage created_at).
- Schema **194 tables** (đếm từ schema.md); never-mentioned grep trên **87 file
  m56-\*.py = 0 bảng** (pool cạn hoàn toàn — đứng từ đợt 236, không đếm lại).
- File-based (`m56-237.py`, log `m56-237.log` 51.543 B / `1bcec2ae`, 343 dòng =
  342 dòng nội dung + 1 dòng gate header, DONE 12:44:31Z): **(vii) 330 file** mtime
  trong D (find stderr 0 dòng; DANH SÁCH byte-identical với lần 77 — diff vs
  m56-236.log: 0 dòng file-list); **(viii) 0 exec-log** trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống;
  max mtime trong D 2026-11-20T20:15:33.130Z (`round156-t10.done` — khớp lần 77).
- **KẾT LUẬN: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 78: +0 (lần thứ 17 liên tiếp,
  các đợt 62–78).** ADDENDUM 78 đã append vào `m56-237.py` (gate-checked, 12:51:21Z).

## §8. Gate wrapper + adapt + CỬA ĐO TRONG LÚC LÀM VIỆC (0 VI PHẠM)

- Adapt: 12 script copy từ round236-t2 + đổi tên; `gate237.py` sửa tay (4 thay thế:
  T2-236→T2-237, round236-t4→round237-t4, GATE236→GATE237, gate-write-236→gate-write-237;
  assert "236" không còn); `adapt237.py` chạy 11:45:35Z — ADAPT DONE (gate-write 13, gen 16,
  merged 12, content 9, sessions 14, witness 7, eperm-probe 23, eperm-sweep 6, hole-recheck 19,
  evidence-check 15, m56 2). py_compile ALL OK. Token đã xác minh
  (replay-watch-237 / ram-sampler-237 trong content.py; MY_AGENT_DIR_237 đúng;
  `__PROBE154_TS__` placeholder trong sweep — đã điền, xem §4). Gate selftest A/B/C
  ALL PASS (chạy 11:45:59Z, output trong transcript exec — không lưu file riêng).
- Cửa đo quan sát trong lúc T2 làm việc:
  - **DECODE-MEASURING (hidden_files) 11:50:36Z–~12:29:16Z (~39 phút, P3-237 driver).**
    T2 phát hiện lúc kiểm gate 11:51:5xZ (lần kiểm trước đó sạch 11:50:18Z) — lần ghi
    sweep ĐÃ ABORT ĐÚNG (exit 1, 0 byte — không vi phạm). Chuỗi nền chờ cửa đóng
    37 phút (74×30 s) rồi ghi tiếp.
  - **W1-ACTIVE (×3) 12:32:03Z–12:34:03Z (T4-237 attempt).** Sweep wrapper chờ 2 lần
    (waits=2) rồi ghi 12:34:03Z sau khi cửa đóng — đúng luật, không vi phạm.
  - Mọi lần ghi khác của T2 đều gate sạch, waits=0 (xem §10). Không có lần ghi nào
    trong cửa. **0 VI PHẠM (F-237-T2-N: KHÔNG CÓ).**
- Bài học F-236-T2-1 đã áp dụng: mọi vòng kiểm gate đều abort thật (exit 1) khi thấy
  marker — lần abort 11:51:5xZ là bằng chứng cơ chế hoạt động (không ghi gì trong
  cửa DECODE).

## §9. Ghi chú sản phẩm + đối chiếu các luồng khác (đã xác minh trên đĩa)

- T2 là luồng đo — không có ghi chú sản phẩm mới. Các kết quả luồng khác T2 xác
  minh trực tiếp trên đĩa (chỉ ghi nhận, không phán thay parent):
  - **T7-237: CA #68 KHÔNG TÍNH** (đề xuất — NHẠY; run 917d0ef6 SUCCEEDED, cf-cuối
    7 s < 60; họ CA GIỮ 53 = 29S/16T/8F; SUCCEEDED chain 0 → 1; chuỗi verdict nhạy
    1 → 2); **OUTAGE không có mới** (tổng GIỮ 18; gap max 1.800,000 s); **(m) #187
    thô 47,496 / 47,565 / 47,601 ms** (→ T2-238 FINAL); (m) #188 SƠ BỘ RỖNG;
    DR VẪN TẮT; F-218 trường hợp 19 → 20, chuỗi 3 → 4; reboot #187→#188 không lên
    kế hoạch, lần thứ 7 liên tiếp.
  - **T5-237: Replay #186 = REPLAY ĐẦY ĐỦ 172/172** (đề xuất CHÍNH THỨC — caveat khe
    797 s trước-cài; chuỗi FULL liên tiếp 2 → 3 đề xuất); **pin-cuối #187 = KHÔNG
    XÁC ĐỊNH ĐƯỢC** (T9+T5 đồng thuận, 31/32 khớp); fold GIỮ #17.
  - **T01-237: survey #188 12/12 nguồn KHỚP; GAP §164/§165**; reboot #187→#188 lần
    thứ 7 liên tiếp.
  - P1/P2/P3/P4/T4/T8/T9/T56/T10 chưa nộp lúc T2 viết LIMITS (chỉ T01/T5/T7 đã nộp —
    kiểm 12:50Z).
- Cờ đã nộp lúc T2 viết LIMITS: **3/12** (T01/T5/T7) + T2 (luồng này) = 4th.

## §10. Self-check — nhật ký marker của MỌI lần ghi (T2-237)

| Thời gian (Z) | File ghi | Gate lúc ghi | Ghi chú |
|---|---|---|---|
| 11:45:35Z | `round237-t2/` (tạo thư mục + copy/adapt 12 script) | sạch (chk trước mỗi lần ghi) | ADAPT DONE |
| 11:45:59Z | gate selftest (stdout, không file) | sạch, waits=0 | selftest A/B/C PASS |
| 11:46:21Z | eperm-probe heartbeat | sạch, waits=0 | probe #154 ok=2 fail=0 |
| 11:46:30Z | `blind237-b1.txt` | sạch | B1 cố định |
| 11:49:53Z | `blind237-gen.log` | sạch, waits=0 | 4 scope |
| 11:50:07Z | `blind237-merged.log` | sạch, waits=0 | 27.696 marks |
| 11:50:12Z | `blind237-content.log` | sạch, waits=0 | UNION-A/B U |
| 11:50:16Z | `blind237-sessions.log` + `sessions-237.txt` | sạch, waits=0 | 288 logs |
| 11:50:18Z | `blind237-witness.log` | sạch, waits=0 | false witness |
| 11:51:5xZ | (ghi sweep — ABORT) | **DECODE HIỆN — ABORT ĐÚNG, 0 byte** | xem §8 |
| 12:29:16Z | điền `__PROBE154_TS__` → `eperm-sweep237.py` | sạch (sau 37 phút chờ) | 3 placeholder |
| 12:34:03Z | `eperm-sweep154.log` | W1 HIỆN lúc đầu — chờ 2 lần, ghi sau khi sạch | waits=2 |
| 12:34:14Z | `evidence-check101.log` + 4 output | sạch, waits=0 | 0/6 |
| 12:44:31Z | `m56-237.log` | sạch, waits=0 | 330 file |
| 12:49:11Z | `hole-recheck34.log` | sạch, waits=0 | NEW=0 (+74 H-U26 cơ học) |
| 12:49:11Z | copy `holerecheck237-all.txt` | sạch | md5 `31de5cc4` khớp |
| 12:51:21Z | ADDENDUM 78 → `m56-237.py` | sạch | gate check 12:51:21Z |
| (giờ ghi LIMITS) | `PHASE9_ROUND237_T2_LIMITS.md` + `.done` + paths | (ghi sau bảng này — xem §13) | qua gate-write wrapper |

## §11. Bàn giao cho T2-238 (đề xuất parent chốt ở §14.2-237)

1. **(m) #56 attempt 79** (tổng đang 222, chuỗi +0 đã 17 lần, đợt 62–78);
   file-based + DB totals + 18 W-counts + token_usage check #14.
2. **Blind #79** (B0 đóng băng 2026-11-21T11:15:18Z; B1 mới = probe #155);
   gaps R/S/T/U đứng: R 1.344 OPEN / S 3.235 OPEN / T 627 CLOSED / U max 43.248 OPEN.
3. **EPERM #155** (sóng đang TẮT 18 lần liên tiếp; probe #155 → sweep cửa sổ
   [probe#154 11:46:21Z, probe#155]).
4. **Hole #35** (0 hole mới kỳ vọng; H-U26 74 file debroot tái kiểm — artefact đứng).
5. **ENOSPC #188 FINAL** (thô → T9-238/T56-238; phán FINAL, fail-closed nếu thiếu dữ kiện).
6. **(m) #187 FINAL** (thô 47,496 / 47,565 / 47,601 ms từ T7-237 — 3 legs, run 917d0ef6
   duy nhất; xác minh độc lập từ muse.db như T2-237 đã làm cho #186 ở §1); xác nhận
   **(m) #187 RỖNG hay không** (→ T7-238: chỉ run 917d0ef6 nằm ngang reboot #187).
7. **(m) #188 FINAL** (sơ bộ RỖNG theo T7-237 — T7-238 xác nhận lại).
8. **Evidence #102** (0/6 kỳ vọng; NEW missing kể từ 227 = 0).
9. **Replay #187 → T5-238; POSTBOOT #188 → T56-238; survey #189 → T01-238.**
10. **Xung đột §14.2-234/235 CHƯA NGÃ NGŨ — GHI LẠI LẦN 4 (xem §0):** agg-234/235 bị
    ghi lại nội dung lật #3 lúc 11:25:17Z/11:25:34Z (md5 không đổi); parent quyết lúc
    đóng 237. T2-238 kiểm lại trạng thái đĩa lúc mở đợt.
11. **(q) chain:** parent quyết framing lúc đóng 237 (tổng điền sẵn 38 theo (r)-236;
    (q) parent-236 = 11 — T2 KHÔNG tự phán). T2-238 dùng (q)-237 do parent viết.

## §12. Nộp cờ

- LIMITS: `repo-1/docs/PHASE9_ROUND237_T2_LIMITS.md` (file này).
- `.done`: `repo-1/docs/PHASE9_ROUND237_T2_LIMITS.md.done` (0 B).
- Paths (NUL-delimited, 2 entry): `repo-1-push/paths-loop/phase9-round237-t2.txt`:
  `docs/PHASE9_ROUND237_T2_LIMITS.md` + `docs/PHASE9_ROUND237_T2_LIMITS.md.done`.
- T2-237 là cờ thứ 4 của đợt 237 (sau T01/T5/T7).

## §13. Kiểm chứng sau khi ghi

- LIMITS lúc ghi lần đầu: **27.578 B / md5 `76366fced8f41515adc0a20810bee06f`**
  (12:57:11Z, gate waits=0; gồm 163 B gate header + 27.415 B nội dung draft).
- `.done`: **0 B**, tạo 12:57:32Z — xác minh `ls -l` (0 B).
- Paths file: **73 B, 2 entry NUL-delimited**, tạo 12:57:32Z — xác minh `od -c`
  (`docs/PHASE9_ROUND237_T2_LIMITS.md\0docs/PHASE9_ROUND237_T2_LIMITS.md.done\0`).
- §13 fill sau (gate-checked 2026-12-05T12:58:02Z); md5/size CUỐI của LIMITS xem
  build-loop-log.md (đo sau khi fill, tránh tự tham chiếu).
- Ghi chú cửa lúc đóng: lúc ghi LIMITS (12:57:11Z) không có cửa nào mở (waits=0);
  cửa DECODE 11:50:36–~12:29:16Z và cửa W1 12:32:03–12:34:03Z đã đóng trước gate check
  12:57:11Z. Lần abort 11:51:5xZ (DECODE — 0 byte, xem §8) — chỉ 1 lần, không vi phạm.
- Cờ nộp ~12:57Z 05/12/2026 (19:57 +07) — trước hạn nộp ~14:00Z, trước hạn cứng
  14:35:51Z. T2-237 là cờ thứ 4 của đợt 237.
- Ổn định sau khi nộp: aggregate-236 VẪN 93.820 B / `414df610` lúc kiểm 2026-12-05T12:58:02Z
  (không lật thêm sau §0).
