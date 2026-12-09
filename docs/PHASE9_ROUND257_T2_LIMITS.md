# [2026-12-08T09:44:53.201Z] GATE257 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND257_T2_LIMITS.md (submit T2-257 LIMITS) (waits=0, final re-check clean)
# PHASE9_ROUND257_T2_LIMITS.md
# T2-257 — (m) / ENOSPC / Replay / Evidence / Blind / EPERM / Hole — ĐỢT 257
# Mở đợt: 08:35:51Z 08/12/2026 (15:35:51 +07). Nộp: 09:44Z 08/12/2026.
# Boot lúc nộp: #222, boot_id 3cd0cb61-0e3c-49c0-b450-638e5da2077b, btime 1796722868 = 09:41:08Z
#   (boot #221 CHẾT 09:41:08Z trong đợt — reboot #41; xem §0).
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-257.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round257-t4);
# mọi lần ghi trong đợt này đều qua gate257.require_clear() ngay trước open(), waits=0 trừ khi ghi rõ.
# Neo parent-256: agg-256 102.606 B / md5 730ab427, ĐỢT SẠCH #37, (q) parent-256 = 47;
# r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752.

## §0. REBOOT #40 LÀ REBOOT THẬT + REBOOT #41 (#221→#222, 09:41:08Z) CŨNG LÀ REBOOT THẬT — BOOT #221 ĐÃ CHẾT TRONG ĐỢT
- Reboot #40: btime #221 1796715626 = 07:40:26Z, boot_id
  `f881ee35-0a9c-43a0-89a6-27e500ad62c3`. #220 sống 7.219 s (05:40:07Z → 07:40:26Z).
  Bằng chứng reboot thật (không phải di chuyển phiên như #38): triple requeue
  @07:41:12Z cho run 0ba28ac4 (xem §1) — đúng chữ ký reboot thật (~46 s sau btime).
- **Reboot #41: btime #222 1796722868 = 09:41:08Z, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b`. #221 sống 7.242 s (07:40:26Z → 09:41:08Z).**
  Bằng chứng (T2 kiểm trực tiếp 09:42:24Z): uptime -s = 09:41:08Z, boot_id MỚI
  (khác f881ee35), `journalctl --list-boots` chỉ còn idx 0 = #222 (first entry
  09:41:25Z), và triple requeue @09:41:53Z cho run d617361b (xem dưới) — đúng
  chữ ký reboot thật (~45 s sau btime). KHÔNG phải di chuyển phiên.
- Triple #222 (kiểm độc lập trên muse.db, python-verified vs btime 1796722868):
  eid 14190 `requeued_after_restart` @09:41:53.283211Z +
  eid 14191 `dispatched` @09:41:53.388094Z +
  eid 14192 `reattached_after_restart` @09:41:53.450567Z,
  run `d617361b-e8c1-4821-9ce9-1b606cd227ed` (run mở đợt 257, job vcut-build-loop).
  Legs: **45,283 / 45,388 / 45,451 ms**. Kèm eid 14193 `reconciled` @09:41:54.024255Z
  (run null) + eid 14194 dispatched / eid 14195 succeeded run 5e04bb4e @09:41:54Z.
- **→ (m) #222 RAW = 1** (triple trên) — T2-258 phán FINAL khi #222 chết.
  Run d617361b restarted trên #222 (started_at_utc 1796722913 = 09:41:53Z),
  vẫn `running` lúc T2 kiểm 09:43Z; CA #89 (run d617361b) vẫn CHƯA PHÁN (T7-258).
- **Boot #221 ĐÃ CHẾT → (m) #221 / ENOSPC #221 / Replay #221 đều FINAL-eligible
  trong đợt này** (theo brief: nếu #221 chết trong đợt, phán FINAL). Reboot #38 =
  DI CHUYỂN PHIÊN (parent-256 đã giải quyết): btime một mình không chứng minh boot
  chết — phán (m) phải đối chiếu bằng chứng requeue trên muse.db (đã làm ở §1).

## §1. (m) #221 = 1 — FINAL (ĐỀ XUẤT; boot đã chết, cửa sổ đầy đủ đã đóng)
- Cửa sổ ĐẦY ĐỦ [07:40:26Z, 09:41:08Z) qua muse.db (`scheduler.events` —
  journal #221 đã mất sau reboot #41 nên chỉ dùng muse.db, ghi rõ nguồn).
- Triple (kiểm độc lập ~08:40Z, 09:21Z, 09:37Z — KHỚP parent từng số; kiểm lại
  cửa sổ đầy đủ 09:43Z):
  eid 14166 `requeued_after_restart` @07:41:12.208971Z +
  eid 14167 `dispatched` @07:41:12.260654Z +
  eid 14168 `reattached_after_restart` @07:41:12.31881Z,
  run `0ba28ac4-2970-4577-a82a-ae8851ac5c1c` (run đợt 256, job vcut-build-loop).
  Legs python-verified vs btime 1796715626: **46,209 / 46,261 / 46,319 ms**.
- Truy vấn toàn cửa sổ đầy đủ [07:40:26Z, 09:41:08Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (0ba28ac4).
  Không có recovery nào khác trong cửa sổ. Các `dispatched` khác trong cửa sổ
  thuộc job heartbeat/feed-pulse (không phải recovery). Max eid 14189 lúc 09:21Z
  và 09:37Z (không đổi); 6 eid mới 14190–14195 đều ≥09:41:53Z, thuộc #222.
- Run 0ba28ac4: sched 1796708151, started 1796715672 (07:41:12Z, trên #221),
  claimed 1796718284, finished 1796718296, status `succeeded`
  (eid 14178 `succeeded` @08:24:56.179498Z). CA #88 đã được parent-256 quyết
  KHÔNG TÍNH (cf 12 s) — T2 KHÔNG phán lại.
- Ledger all-jobs (biến động TRONG đợt — compaction purge đang chạy):
  09:21Z **33 requeued + 31 reattached = 64** (31 cặp + 2 lone requeue eid 12887
  run 210e4d88 + eid 13269 run 68223e3e); 09:37Z **32 + 31 = 63** (eid 12887
  ĐÃ BỊ PURGE khỏi muse.db giữa 09:21Z và 09:37Z — T2 xác minh trực tiếp:
  query eid 12887/13269 chỉ còn 13269); 09:43Z **33 + 32 = 65** (thêm cặp
  triple #222). Cuối đợt: 32 cặp cân bằng + 1 lone requeue (eid 13269).
  Cùng mẫu purge exec-log (§7: 724 → 668 → 659) và mailbox/resume_projection (§5).
- **→ (m) #221 = 1 FINAL (đề xuất). n (m) 113/131 → 114/132.**
  T2-258 kiểm lại khi cần; (m) #222 RAW = 1 chờ FINAL (xem §0).

## §2. ENOSPC #220 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-256, `round256-t9/driver.out`, boot #220 c913aebb):
  relaunch-255 = **0** @05:43:48Z; open-256 = **0** @05:44:06Z;
  mid-256 = **43** @07:10:13Z (enospc = inotify = failed = 43).
  Phương pháp driver: `journalctl -b 0 | grep -c 'No space left on device'`
  (+ 2 biến thể inotify/failed — cả 3 bằng nhau ở mọi điểm).
- **close-256 ~08:30Z: KHÔNG ĐO ĐƯỢC** — driver T9-256 chết cùng reboot #40
  (07:40:26Z), trước mốc close; journal #220 ĐÃ MẤT (`journalctl --list-boots`
  lúc T2 kiểm chỉ còn idx 0 = #221). Cùng mẫu close-255 trên #218 (parent-255)
  và close-254 trên #216.
- Giá trị cuối đo được trên #220 = **43** (@07:10:13Z); giá trị lúc chết không
  xác định được → verdict UNDETERMINED theo tiền lệ #215/#216/#217/#218/#219.
- **Chuỗi 122 → 123; set 67 → 68; consecutive 57 → 58.**
  (Tự tính từ neo parent-256 sau #219: chuỗi 122 / set 67 / consecutive 57.)

## §3. ENOSPC #221 = UNDETERMINED — FINAL (ĐỀ XUẤT; boot đã chết)
- Boot #221 đã chết 09:41:08Z (reboot #41, xem §0) → FINAL-eligible.
  Tiền lệ đứng (T2-255 §3 với ENOSPC #217): boot còn sống thì chỉ chốt điểm đo;
  boot chết mà không có điểm close thì UNDETERMINED.
- Điểm đo độc lập của T2 (cùng phương pháp driver T9, `journalctl -b 0`,
  @08:41:11Z trên boot #221): **enospc = 11, enospc-inotify = 11,
  enospc-failed = 11.** df /home/hatch còn 48G trống (69% dùng).
  11 dòng, toàn `home-assistant-ensure.service: Failed to add control inotify
  watch descriptor ... No space left on device`: 10 dòng 07:53:55–08:04:07Z
  (cadence ~70 s) + 1 dòng 08:40:35Z (gap 36m28s không có dòng nào).
- Đối chiếu: T9-257 driver.out (`round257-t9/driver.out`) chỉ có
  open-257 = **11 @08:40:48Z** — KHÔNG có mid-257/close-257 (driver chết cùng
  reboot #41); T01 **10 @08:40:39Z**; T56 **12 @08:42:26Z**; T56 **47 @09:22:03Z**
  (điểm cuối cùng đo được trên #221).
- **close-257: KHÔNG ĐO ĐƯỢC** — journal #221 ĐÃ MẤT sau reboot #41
  (`journalctl --list-boots` lúc T2 kiểm 09:42Z chỉ còn idx 0 = #222). Giá trị
  cuối đo được trên #221 = **47** (@09:22:03Z, T56); giá trị lúc chết
  (09:41:08Z) không xác định được → UNDETERMINED theo tiền lệ #215–#220.
- EDQUOT 07:49:20–07:51:44Z KHÔNG tính vào ENOSPC (parent-256 đã quyết:
  EDQUOT không gộp vào chuỗi ENOSPC): `Disk quota exceeded` = 0 dòng trong
  journal hiện tại; 11 dòng trên đều là `No space left on device` (inotify).
- **Chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59.**
  (Từ §2 sau #220: chuỗi 123 / set 68 / consecutive 58.)

## §4. Replay #221 = FULL — FINAL (ĐỀ XUẤT; boot đã chết, replay hoàn tất trên #221)
- Bối cảnh: dpkg.log #221 (T2 kiểm trực tiếp 08:42:00–08:42:21Z):
  **1.786 dòng, md5 `85b385ff`**, `status installed` 263 dòng, cache 179 .deb,
  lists 75, history.log tồn tại (60.084 B, sửa 08:41Z). Không còn tiến trình
  apt/dpkg nào chạy lúc 08:42:21Z.
- **Sóng 1 — system replay (os-intent):** 07:59:56–08:07:31Z, 1.679 dòng
  (2 startup 07:41:16Z + 38+204+88+29+35+805+342+114+22 dòng cài đặt).
  Mọi lệnh history.log trong sóng 1 đều mang wrapper os-intent
  (`DPkg::Post-Invoke` → `/var/lib/hatch/os-intent/dpkg-state.txt`).
  Entry dpkg đầu 07:41:16Z (boot+50s, 2 dòng `startup packages configure`);
  install đầu 07:59:56Z (boot+19m30s). Ổn định 1.679 dòng từ 08:08:10Z.
- **Sóng 1 CHƯA ĐỦ (bằng chứng độc lập):** T56-256b poll1 @~08:37Z
  (`round256-t56b/t56-postboot-poll1-f881ee35.log`, mtime 08:37Z): FAIL libs
  (thiếu libEGL.so.1), FAIL apt (chưa cài 4 package: gstreamer1.0-plugins-bad,
  gstreamer1.0-gl, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer), gst_sys 119.
  Không có hoạt động apt/dpkg nào 08:08–08:41:22Z (dpkg.log im lặng 33 phút) —
  replay hệ thống đã dừng ở 1.679 dòng với 4 package thiếu.
- **Sóng 2 — T56-256b postboot REPAIR 08:41:21–08:41:31Z:** sau poll1 FAIL
  @08:37:03Z, T56-256b chạy `apt-get update` rồi `apt-get install -y
  --no-install-recommends gstreamer1.0-plugins-bad gstreamer1.0-gl
  libwebkitgtk-6.0-4 libgtk-4-media-gstreamer` (lệnh trần, KHÔNG wrapper
  os-intent — xem `round257-t56/t56b-repair-f881ee35.log`, mtime 08:42:43Z:
  `REPAIRED apt: đã cài: ...` + RE-CHECK libs/GST/apt đều PASS).
  +107 dòng dpkg (→ 1.786); kéo theo libegl-mesa0 + libegl1 (automatic);
  libEGL.so.1 nay TỒN TẠI (T2 xác minh trực tiếp).
- **Xác nhận hoàn tất (2 nguồn độc lập):** watcher-257 (T56-257, pid 103311,
  start 08:41:14Z): init 1.679/md5 c5a22ef7/gst 119 → poll 08:41:44Z 1.786/
  md5 85b385ff/gst 269/apt=[] → **REPLAY_DONE 08:42:15Z** (dpkg 1.786, gst 269,
  cache 179, lists 75) → poll 08:42:45Z 1.786 ổn định. T5-257 check-only poll0
  (`round257-t56/t5-postboot-poll0-f881ee35.log`): PASS libs (đủ libevent/
  libEGL/libavif/libdw/libevdev), PASS GST (269 plugin), PASS apt (đủ 13
  package), KẾT LUẬN đủ điều kiện chạy WebKit, exit=0 lúc 08:42:15Z.
- **Ổn định tới lúc #221 chết:** watcher-257 poll mỗi 30 s tới 09:41:33Z —
  dpkg 1.786 / md5 85b385ff / gst 269 / cache 179 / lists 75 KHÔNG ĐỔI ở mọi
  poll, kể cả poll cuối trước chết 09:41:03Z (5 s trước btime #222). Replay
  hoàn tất trên #221 và giữ nguyên tới lúc boot chết.
- **→ Replay #221 = FULL — FINAL (đề xuất).** Caveat trung thực: FULL chỉ đạt
  được nhờ T56-256b REPAIR (sóng 2); replay hệ thống (sóng 1) một mình dừng ở
  1.679 dòng với 4 package thiếu (poll1 FAIL @08:37:03Z). Chuỗi FULL: 1 → 2 **NẾU** #220 FULL
  (thuộc T5-257 — T2 KHÔNG cộng bước của #220; sau #219 chuỗi = 0 theo parent-256;
  T5-257 đề xuất #220 FULL FINAL — parent quyết).

## §5. (m) #56 attempt 96 = +0 — TỔNG GIỮ 222, STILL CONDITIONAL (lần 35 liên tiếp, các đợt 62–96)
- DB (muse.db, truy vấn ~08:44–08:45Z 08/12/2026 trên boot #221 f881ee35, btime
  1796715626): **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection;
  W = [1795203200, 1795203217)).
- Tổng (kiểm TRƯỚC W-counts, theo F-202-T2-2): thread_actions 11.732 → 11.801
  (+69); message_threads 998 → 1.006 (+8); spaces.user_state 4 (=);
  embedding_models 1; client_rendering 1; null_state_seed 1;
  chat_preferences 1; message_mailbox 4.626 → 4.670 (+44); token_usage 0 (=
  — wipe lần 2 vẫn giữ); agent_message_token_usage 2.600 → 2.601 (+1);
  resume_projection 78.486 → 78.108 (−378, purge/compaction — cùng mẫu
  mailbox/amtu/ledger đợt này; W vẫn 0).
- Min/max: thread_actions 2026-10-17T10:01:08Z → 2026-12-08T08:38:48Z (max
  đứng yên ở 02:37:19Z nay đã đi tiếp — hoạt động mới ngoài W);
  message_threads max created 2026-12-08T08:44:10Z; token_usage min/max NULL;
  message_mailbox max accepted_at 2026-12-08T08:44:22Z; amtu max 1796719450;
  resume_projection max created_at 1796719450, max updated_at 2026-12-08T08:44:22Z.
- File-based (m56-257.log, 51.626 B trong kit = 51.433 B stdout + 193 B gate
  header, gate-write 09:23:37Z): (vii) 330 file mtime trong D, danh sách
  byte-identical với đợt 256 (diff 0 dòng body, chỉ khác gate header + dòng
  DONE 257 vs 256); (viii) 0 exec-log trong D; max mtime trong D
  2026-11-20T20:15:33.130Z; (vii-b)/(vii-c) trống.
- ADDENDUM 96 đã append vào m56-257.py (gate-checked, 09:35:02Z; file nay 87.250 B).

## §6. Evidence #119 = 0/6
- 41-list: present 0 / MISSING 41, NEW vs 227/245–256 = 0.
- 349-list: present 0 / MISSING 349, NEW 0.
- Survivor #100 `proc_34889a901a7e` vẫn MISSING; `proc_e606d7b4f921` +
  `proc_e0c4ed13d7cd` missing.
- (evidence-check257.log 3.139 B + 4 file txt trong kit round257-t2 — 4 file txt
  đã ghi gate-checked 08:46:14Z, TRƯỚC khi S1 mở; log gate-write 09:23:37Z.)

## §7. Blind #96 — KHÔNG CÓ HOLE MỚI (segments không đổi so với 256)
- B0 = 2026-11-21T11:15:18Z (1795259718), B1 = 2026-12-08T09:21:16Z
  (1796721676), cửa sổ 1.461.958 s. Danh sách: repo-1 **15.643**;
  hidden_files **57.668**; outside **86.881** (stderr 1 dòng: Permission denied
  `/home/hatch/.stagged-uploads`); tmp **812**; fifthscope **34** (256: 35, −1).
  Second-mark hợp nhất (unique) **39.109** (256: 38.344, +765).
- Segments (file): R OPEN (max gap 1.344 s), S OPEN (3.235 s), T CLOSED
  (627 s), U OPEN (43.248 s). UNION-A: R OPEN 1.222 s, S CLOSED 817 s,
  T CLOSED 38 s, U OPEN. UNION-B: R OPEN 1.211 s, S CLOSED 591 s, U OPEN.
  R VARIANT UNION-B OPEN 1.211 s. Mọi max gap Y HỆT đợt 256.
- Sessions: **765** exec-log trong cửa sổ (256: 724, +41); 60 marker
  own-session bị skip (256: 61, −1); jump witness #64 = 1, #65–#86 = 22×2
  (mục thêm là proc_cc0669893c83 = exec-log blind256-gen của chính T2-256,
  content B0..06:51:27Z — tự sinh, không phải hoạt động mới). U-tail
  [09:02:09–09:21:16Z]: repo-1=0 / hidden_files=14 / outside=1.345 / tmp=5 /
  fifthscope=0. R-tail repo-1=2/hidden_files=51; S-tail 0/38; T-tail
  repo-1=1/hidden_files=42/outside=1.
- Witness: 765 exec-log; 60 quote-marker skip; **84** dòng jump-witness
  (256: 84, =), 58×3 + 26×4 (cc0669893c83 thêm vào tất cả; 26 dòng có đủ 4 proc
  do content ranges chồng nhau). sessions-257.txt: 71 dòng, md5
  `f29ac2d7a403556a0daf194fd2889a3f` (sessions-256.txt 49 dòng, md5
  `1daa007126d35035471c6973556d6b64` — khác như kỳ vọng).
- Re-walk B1-256 (sessions-rewalk256.py, chạy ~09:27Z, sessions-rewalk256.txt
  trong kit): exec-log **668** vs 724 lúc blind-256 (−56); kiểm độc lập bằng
  find lúc 09:33:44Z và 09:33:54Z: **659** (−9 nữa trong ~6 phút) — compaction
  đang purge exec-log cũ (cùng mẫu purge ledger muse.db §1: eid 12887 mất
  giữa 09:21Z và 09:37Z; mailbox/resume_projection §5). Jump witness #64–#86
  KHÔNG ĐỔI (mỗi btime đúng 1 proc proc_b566fa11c6e0.log, content
  2026-11-14T18:01:32..2026-12-07T17:01:53, mtime 2026-12-07T11:41:06 — y hệt
  sessions-256.txt); R-gap 0; U-gap 0; head/tail R/S/T y hệt blind-257
  (R-tail 2/51, S-tail 0/38, T-tail 1/42/1). Drift CHỈ ở số đếm exec-log
  (purge), không ở cấu trúc witness/gap → KHÔNG có hole mới từ re-walk.

## §8. EPERM #172 — SÓNG VẪN TẮT (lần 36 liên tiếp, các đợt 137–172)
- Probe **09:23:40Z**, boot f881ee35 (#221), btime 1796715626, ok=2 fail=0;
  heartbeat n=172 đã ghi; shared log append kèm dòng đổi boot (c913aebb #220 →
  f881ee35 #221, reboot #40).
- Sweep cửa sổ [probe#171 06:45:05Z, probe#172 09:23:40Z], epochs
  **[1796712305, 1796721820]** (epoch 1796721820 verify bằng cả python và
  `date -d`). **396** file *.log, 8 file có hit, **118** lần xuất hiện,
  **0× "sóng EPERM vẫn bật"**. Mọi hit đều lành: log run-A/B/C của P1 toàn
  "CẢNH BÁO" video (spot-check proc_f25990dbcac2.log — cảnh báo shaky720
  `ct ≠ playhead`); eperm-sweep256.log là quote-of-quote (8 CẢNH BÁO +
  1 'Operation not permitted' + 4 'sóng EPERM đã tắt').

## §9. Hole #52 — KHÔNG CÓ HOLE MỚI
- hole-recheck257.py chạy 09:31:24–09:31:25Z (gate-checked): known merged marks
  21.111; known #88 base 557; whole-tree file mtime trong union range
  **193.694** (256: 189.574, +4.120); find stderr 2 dòng (vite.lock No such
  file + .stagged-uploads Permission denied).
- 35/36 hole NEW=0; **H-U26 NEW=74** (cùng file known.deb, packaging mtime
  2026-11-27T18:55:00Z — y hệt đợt 256, KHÔNG phải hoạt động thật).
  H-E1-88 inside=323 float-trap=323 NEW=0. Các hole còn lại inside=float-trap,
  NEW=0 (H-S3/H-U2/H-U3/H-U9/H-U11/H-S4/H-T2/H-U12/H-U13/H-U14/H-U15/H-U16/
  H-U23 — chi tiết trong hole-recheck257.log; holerecheck257-all.txt 193.694
  dòng trong kit).

## §10. DECODE — TỰ QUÉT CỦA T2 + PHÂN LOẠI F CỦA P3 (repo-1 = 0 mọi cửa)
- Scan P3 (`round257-p3/decode-scan257-out.txt`, quét 09:21:27Z, 377.491 file):
  **ABORTED [08:48:21Z, 08:49:35Z] 7 file; S1 [08:50:56Z, 08:53:53Z] 12 file;
  G1 [08:53:53Z, 08:54:08Z] 4 file; D1 [08:54:08Z, 09:19:34Z] 14 file.**
  Tất cả là file của P3 (round257-p3/round257-t4/round257-p1); repo-1 = 0,
  dist = 0. Epochs đã verify bằng python + `date -d`: ABORTED (1796719701,
  1796719775), S1 (1796719856, 1796720033), G1 (1796720033, 1796720048),
  D1 (1796720048, 1796721574).
- Tự quét của T2 (mtime-only, strict bounds, decode-selfscan257.txt trong kit):
  ABORTED **4**, S1 **11**, G1 **1**, D1 **13**; repo-1 = 0 mọi cửa. Chênh lệch
  với P3 giải thích đầy đủ từng file: **6 file birth-only** (driver-257-nohup.out,
  early-rate257.log, driver-257.log — birth 08:48:21Z, mtime sau đó: P3 đếm ở
  ABORTED, T2 đếm ở D1 theo mtime; probe-257-longA-normal-long.log birth
  08:54:08Z: P3 đếm ở G1, T2 đếm ở D1) + **3 file biên** (probe-257-longA-normal-
  smoke.log mtime 08:53:53Z = biên S1-end/G1-start: P3 inclusive đếm 2 lần ở cả
  S1 và G1, T2 strict đếm 1 lần ở G1; driver-257-nohup.out +
  orchestrator257-recovery.log mtime 08:54:08Z = biên G1-end/D1-start: P3 đếm
  ở G1, T2 đếm ở D1; driver-257.log mtime 09:19:34Z = biên D1-end: P3 inclusive
  đếm ở D1, T2 strict loại).
- Khác tên gọi: T56-257 gọi [08:48:21Z, 08:49:35Z] là "S1"; scan P3 gọi là
  ABORTED và gọi [08:50:56Z, 08:53:53Z] là S1. D1 thống nhất. Scan P3 là chuẩn
  cho các cửa.
- W1 attempt1 (T4-257, yên #122) mở **08:47:15Z**; scan W1 của T4
  (scan-windows-257-w1-out.txt, 09:30Z, quét 395.114 mtime / 395.116 birth):
  W1-1-attempt1 [08:47:15Z–08:50:42Z], mtime repo-1=0 (trừ dist=0),
  hidden_files (trừ round257-t4) = 6 (4 log render P2 + orchestrator257.log +
  early-rate-watcher257-nohup.out của P3), birth = 21. Marker W1-ACTIVE còn
  lúc kiểm 08:48:14Z, hết lúc kiểm 09:14:54Z. Cả 6 marker sạch lúc 09:21:03Z
  và kiểm lại 09:23:29Z.
- **Sự cố W1 + smoke retry:** lần smoke 1 của P3 (08:48:06Z) chết do W1
  (exit=3, không tính vào S1); S1 đo thật là lần retry [08:50:56Z, 08:53:53Z],
  exit=0. Cửa ước tính ban đầu (S1 ~08:48:06–08:51:11Z, D1 ~08:51:27Z–09:20:21Z)
  LỆCH do sự cố W1 attempt1 đẩy smoke thật muộn ~3 phút và D1 muộn ~3–7 phút —
  cửa thật trên đây lấy bằng marker thật trên đĩa (P3 §13.1).
- **Phân loại F (P3 LIMITS §13.2, nộp 09:38Z — parent/T10 phán): đề xuất DECODE
  99 → 101 (2 F: F-257-T4-1, F-257-P1-1 — 1 F mỗi nhóm, tiền lệ 255).**
  Lưu ý: cửa ABORTED cũng có 2 file T4 nhưng không đổi tổng F (T4 đã có 1 F từ
  S1); P3 KHÔNG gán số F. **G1 = 0 F** (tiền lệ 254/255); **D1 = 0 F ngoài P3.**
- **(A) 257 (P3 §13.1):** marker DECODE đầu (smoke S1 retry) 08:50:56Z =
  +15m05s sau mở đợt, SAU mốc 10 phút (08:45:51Z) 5m05s — KHÔNG SỚM.
  RMS=0 (A) 2 mẫu đơn lẻ [c 712, d 648], 0 chuỗi ≥3 → **(A) KHÔNG ĐẠT;
  đề xuất chuỗi (A) GIỮ 0** (đã 0 sau 256). Cơ chế: khoang đói tick 1,56–1,93 s,
  playhead đóng băng ở ph 290,533 (cùng vùng hold với 256: ph 290,333); tải
  nhẹ (load1 0,36 ở pass d) nhưng cpuBusy% vọt 85–94% — nghiêng về Chrome
  main-thread scheduling hơn tải hệ thống (P3 §13.1, parent phán).

## §11. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối 09:43Z)
- **P3-257 (nộp 09:38Z, 46.990 B):** §13.1 (A) KHÔNG ĐẠT, chuỗi giữ 0 (xem §10);
  §13.2 DECODE đề xuất 99 → 101 (2 F: F-257-T4-1, F-257-P1-1); G1 0 F; D1 0 F
  ngoài P3; P3 tự kiểm 0 vi phạm; kit kiểm `comm` 26/26 KHỚP; sampler v2 KHÔNG
  CHẠY do early-rate 0/16 ≤ 15% (không phải lỗi kit).
- **T1-257:** backfill vẫn NULL (đọc #6, 08:40Z); Phantom 21; sub-60 26/236;
  CA #87 đính chính (run 31ae1aea cf 64 — "fa6949e4 cf 7" của T1-256 SAI);
  run 268 vẫn chưa có row.
- **T01-257:** survey #221 12/12; #220 sống 7.219 s (KHỚP T2/T5 — T4-256 §7 ghi
  "7.208 s" SAI số học); ENOSPC 10 @08:40:39Z (đối chiếu §3: T2 11 @08:41:11Z,
  T9 11 @08:40:48Z, T56 12 @08:42:26Z — cùng cadence ~70 s); Marker 146 → 147
  đề xuất (chỉ +#221); #220 KHÔNG thêm (chưa từng survey 12/12); GAP §184
  append 09:21Z (GAP 2.120.167 B / `081404e988393b53173ec679b19210f2`, 3.398 dòng).
  T01 §3 "CELL ĐÃ REPLAY XONG" VỘI (T5-257 đính chính: đo 08:40:39Z, trước
  repair 08:41:21Z; libEGL + 4 package vẫn thiếu lúc đó).
- **T56-257:** POSTBOOT #221 PASS (đề xuất, chưa FINAL); POSTBOOT #220 PASS FINAL
  (parent-256); STALE 21 → 22 (1 orphan mới t8-round256 07:34:58Z port 5560 do
  reboot #40); prune 126 (1 ứng viên, 1 xóa, queue 62 → 61, backlog 35);
  O8 driver pid 12664 CHẾT + wait-gate pid 3786 CHẾT; watcher-257 pid 103311
  chạy (poll tới 09:41:33Z — dpkg 1.786 ổn định qua reboot #41, xem §4);
  ENOSPC 47 @09:22:03Z; EDQUOT không tái phát; lists #221 = 75 (vs 71
  chuẩn); cache 172 → 179.
- **T5-257:** Replay #220 = FULL đề xuất FINAL (chuỗi FULL 0 → 1); (m) #220 = 1
  đề xuất FINAL (n giữ 113/131 — nay T2 cập nhật 114/132 sau (m) #221 FINAL,
  xem §1); (m) #221 = 1 đề xuất RAW (legs KHỚP T2/parent — nay T2 phán FINAL,
  xem §1); Pin #220 = KHÔNG GHIM đề xuất FINAL (0 CEIL, max bal 86,13% CEIL);
  Pin #221 observe-only; E-247 không pin mới, tổng 11; RAM-min 256 full =
  415.120 main / 397.512 live — BẰNG số frozen (không thay thế); B2 #66 = 537
  spikes; Live-check #74 = KHÔNG ĐẠT (116 mẫu, tổng live 7.846); daemon dừng
  ~59–62 s trước btime #221 (2 giả thuyết: freeze ngắn vs reboot shutdown;
  journal mất, không phân biệt được).
- **T7-257:** CA #88 KHÔNG TÍNH (parent đã quyết); CA #89 (run d617361b) CHƯA
  PHÁN (vẫn running lúc T2 kiểm lại 09:43Z — run đã restart trên #222, xem §0);
  OUTAGE không mới (gap max 1.799,922 s < ngưỡng 1.900 s); tổng outage giữ 23;
  (m) #221 raw legs KHỚP; n (m) giữ 113/131 (nay T2 cập nhật 114/132, xem §1);
  backfill vẫn reverted; Phantom 21; sub-60 26/236; F-218 40 → 41 (case #41 =
  0ba28ac4, đã adopt); (c2) giữ 11; DR vẫn OFF. T7 tự đính chính: bản nháp
  appendix ghi sai finished/claimed của 0ba28ac4 (+400 s), đã sửa trước S1;
  cf = 12 s không đổi.
- **P1/P2/P4/T4/T8/T9:** chưa nộp LIMITS lúc T2 chốt (kiểm lần cuối 09:43Z) —
  §10 (DECODE) và §3 (ENOSPC) dùng số đo độc lập của T2 + file trên đĩa
  (T9 driver.out, T4 scan-windows, P3 decode-scan); phân loại F của P3 (§13.2)
  đã có (xem §10), parent/T10 phán.
- **Chuỗi thẩm quyền Replay #221:** T5-257 §1c hoãn phán Replay #221 cho
  T56-257/T5-258; T56-257 §1 gọi mode (A) "đã tới nhưng chưa đủ" → T5 phán.
  Nhưng brief của parent giao Replay #221 cho T2-257 → T2 phán ở §4
  (FULL FINAL đề xuất); parent quyết FINAL ở §14.2-257.

## §12. KIT + CỜ NỘP
- Kit `hidden_files/round257-t2/` (chọn lọc): m56-257.py 87.250 B (đã append
  ADDENDUM 96, 09:35:02Z); m56-257.log 51.626 B; evidence-check257.log 3.139 B
  + 4 file txt (41missing 4.018 B / 349 34.202 B / missing 34.202 B /
  newmissing 1 B); sessions-257.txt 8.095 B md5
  `f29ac2d7a403556a0daf194fd2889a3f`; sessions-rewalk256.txt 4.421 B;
  blind257-{merged,content,sessions,witness}.log (13.062 / 34.636 / 10.144 /
  51.427 B, đã verify body md5 khớp /tmp); blind257-{repo-1,hidden_files,
  outside,tmp,fifthscope}.txt (1.925.372 / 7.952.658 / 17.020.521 / 67.982 /
  2.012 B); eperm-probe257.py 3.010 B; eperm-sweep257.log 1.382 B;
  eperm-sweep257.py 3.567 B; hole-recheck257.log 10.010 B;
  holerecheck257-all.txt 31.200.631 B (193.694 dòng, body md5 `3274fd19`);
  holerecheck257-find-stderr.txt 415 B; decode-selfscan257.txt 4.980 B;
  gate257.py 4.017 B; gate-write-257.py 7.161 B.
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND257_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round257-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Ghi chú cho parent (không thuộc brief T2-257, parent xử lý ở main chat):
  append mục đợt 257 vào nhật ký ngày + goal tracking; MEMORY.md giữ ngân sách
  20.000 B — mục 257 ghi dạng NGẮN.
