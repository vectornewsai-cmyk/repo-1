# [2026-12-08T11:44:00.000Z] GATE258 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND258_T2_LIMITS.md (submit T2-258 LIMITS) (waits=0, final re-check clean)
# PHASE9_ROUND258_T2_LIMITS.md
# T2-258 — (m) / ENOSPC / Replay — ĐỢT 258
# Mở đợt: 11:35:51Z 08/12/2026 (18:35:51 +07). Nộp: 11:44Z 08/12/2026.
# Boot lúc nộp: #223, boot_id 01d82b30-8cbf-4717-8637-dcf1f78bb85f, btime 1796728219 = 11:10:19Z
#   (boot #222 CHẾT 11:10:19Z trong đợt — reboot #42; xem §0).
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-258.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round258-t4);
# mọi lần ghi trong đợt này đều qua gate258.require_clear() ngay trước open(), waits=0 trừ khi ghi rõ.
# Neo parent-257: agg-257 95.228 B / md5 5c22c701, ĐỢT SẠCH #38, (q) parent-257 = 49;
# r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785.
# Phạm vi brief T2-258: chỉ (m) / ENOSPC / Replay #222 + #223 và n (m).
# Không lặp lại blind/evidence/EPERM/hole của T2-257 (§5–§9 đợt 257) — xem §5 ghi chú compaction.

## §0. REBOOT #42 (#222→#223, 11:10:19Z) LÀ REBOOT THẬT — BOOT #222 ĐÃ CHẾT TRONG ĐỢT
- Btime #223 1796728219 = 11:10:19Z, boot_id
  `01d82b30-8cbf-4717-8637-dcf1f78bb85f` (T2 kiểm trực tiếp 11:39Z: `uptime -s` =
  11:10:19Z, boot_id MỚI khác 3cd0cb61). `journalctl --list-boots` chỉ còn
  idx 0 = #223 (first entry 11:10:41Z) — journal #222 ĐÃ MẤT.
- #222 sống 5.351 s (09:41:08Z → 11:10:19Z).
- Khác #40/#41: reboot #42 KHÔNG có triple requeue (~45 s sau btime) — vì
  KHÔNG CÓ run nào đang chạy lúc reboot (xem §4: run d617361b đã SUCCEEDED
  11:09:14Z, 65 s trước reboot; dispatch tiếp theo 11:15:32Z). Vắng triple
  KHÔNG phủ nhận reboot: uptime/boot_id/journal là bằng chứng độc lập.
- Bất thường ghi nhận (KHÔNG ảnh hưởng verdict): watcher replay của T56-257b
  (pid 15967, start 09:59:28Z trên #222) vẫn poll tới 11:24:40Z — QUA reboot
  #42 — và vẫn thấy dpkg.log #222 (1.519 dòng) tới poll cuối. Watcher này
  phải chạy ngoài cell bị reboot (hoặc đọc một view còn sống của overlay);
  T2 KHÔNG dùng sự sống sót của watcher làm bằng chứng chống reboot.
  Watcher dừng 11:24:40Z, trước end dự kiến 11:35:51Z — lý do dừng chưa rõ.
- Gốc rễ (T2 xác minh): `/` là overlay, upperdir trên tmpfs
  `/run/hatch/overlay/upper` → root fs reset theo boot; `/home/hatch` là
  btrfs persistent (`/dev/mapper/rv`, 150G, 51G trống 11:42Z). Hệ quả đứng:
  dpkg.log/journal/ENOSPC phải đo TRONG đời boot (hoặc qua watcher ghi ra
  /home/hatch) — reboot sau sẽ xóa.
- dpkg.log #222 (1.519 dòng, md5 30d2945c) nay ĐÃ MẤT khỏi đĩa: file hiện tại
  chỉ có 2 dòng `startup packages configure` @11:35:46Z (replay #223 bắt đầu,
  boot+25m27s — MUỘN hơn hẳn #221/#222 là boot+~50s). Reset xảy ra giữa
  11:24:40Z (poll watcher cuối) và 11:35:46Z; cơ chế chưa xác định (có thể
  wrapper os-intent bắt đầu sạch, hoặc overlay reset tới muộn). Nội dung
  #222 được chứng thực bằng md5 trong watcher log + file POSTBOOT_PASS (xem
  §3), không dựa vào file đã mất.

## §1. (m) #222 = 1 — FINAL (ĐỀ XUẤT; boot đã chết, cửa sổ đầy đủ đã đóng)
- Cửa sổ ĐẦY ĐỦ [09:41:08Z, 11:10:19Z) qua muse.db (`scheduler.events` —
  journal #222 đã mất nên chỉ dùng muse.db, ghi rõ nguồn).
- Triple (kiểm độc lập, KHỚP TỪNG SỐ với T2-257 §0):
  eid 14190 `requeued_after_restart` @09:41:53.283211Z +
  eid 14191 `dispatched` @09:41:53.388094Z +
  eid 14192 `reattached_after_restart` @09:41:53.450567Z,
  run `d617361b-e8c1-4821-9ce9-1b606cd227ed` (run mở đợt 257, job vcut-build-loop).
  Legs python-verified vs btime 1796722868: **45,283 / 45,388 / 45,451 ms**.
  Kèm eid 14193 `reconciled` @09:41:54.024255Z (run null).
- Truy vấn toàn cửa sổ đầy đủ [09:41:08Z, 11:10:19Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (d617361b).
  Không có recovery nào khác trong cửa sổ. Các `dispatched` khác trong cửa sổ
  đều là run ngắn succeeded trong vài trăm ms (e58580e3 09:45:34Z, aa8ae34a
  10:15:34Z, 102ec133 10:41:54Z, 1c41a881 10:45:34Z — không phải recovery).
- Run d617361b: dispatched eid 14180 @08:35:51.218061Z (sched 1796718951);
  triple 09:41:53Z (restart trên #222); **succeeded eid 14208
  @11:09:14.340075Z** — 65 s trước khi #222 chết. T1-258 đối chiếu độc lập:
  sched 1796718951, started 1796722913 (= 09:41:53Z), claimed 1796728104,
  finished 1796728154 (= 11:09:14Z), succeeded, attempt 1, cf 50,
  worker_boot_generation cron_boot_484f95bf1d3d40418216f26e77f26a69.
  CA #89 (run d617361b) thuộc parent/T7 — T2 KHÔNG phán.
- **→ (m) #222 = 1 FINAL (đề xuất). n (m) 114/132 → 115/133.**
  (m) #223 RAW = 0 — xem §4 (đính chính brief: brief ghi RAW = 1, đo được 0).

## §2. ENOSPC #222 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-257, `round257-t9/driver.out`, boot #222 3cd0cb61 —
  driver này chạy TRÊN #222 sau reboot #41; T9-258 chỉ đo #223, xem dưới):
  relaunch-257 = **2** @09:44:17Z (boot+3m09s);
  mid-257-222 = **14** @10:10:18Z (enospc = inotify = failed = 14).
  Phương pháp driver: `journalctl -b 0 | grep -c 'No space left on device'`
  (+ 2 biến thể inotify/failed — cả 3 bằng nhau ở mọi điểm).
- **close: KHÔNG ĐO ĐƯỢC** — driver.out kết thúc ở mid @10:10:18Z
  (file 411 B, mtime 10:10Z); driver chết/mất cùng reboot #42 (11:10:19Z)
  trước mốc close; journal #222 ĐÃ MẤT (`journalctl --list-boots` lúc T2
  kiểm chỉ còn idx 0 = #223). Cùng mẫu close-256 trên #220 và close-257
  trên #221.
- Giá trị cuối đo được trên #222 = **14** (@10:10:18Z); giá trị lúc chết
  (11:10:19Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #215/#216/#217/#218/#219/#220/#221.
- **Chuỗi 124 → 125; set 69 → 70; consecutive 59 → 60.**
  (Từ neo parent-257 sau #221: chuỗi 124 / set 69 / consecutive 59.)
- Lưu ý brief: "dùng số đo T9-258 (close/mid)" KHÔNG áp dụng cho #222 —
  T9-258 chạy trên #223 (driver.out: relaunch-258 = **4** @11:40:13Z,
  boot 01d82b30). Điểm #223 để T2-259 dùng; T2 đo độc lập trên #223:
  enospc = **6** @11:42:47Z (toàn inotify), EDQUOT = 0, df /home/hatch
  còn 51G trống (67% dùng). Chuỗi ENOSPC #222 không bị ảnh hưởng.

## §3. Replay #222 = FULL — FINAL (ĐỀ XUẤT; boot đã chết, replay hoàn tất trên #222)
- Bối cảnh: dpkg.log #222 nay đã mất khỏi đĩa (xem §0) — mọi số dưới đây lấy
  từ file chứng thực đương thời trên /home/hatch (POSTBOOT_PASS-3cd0cb61 +
  poll logs + watcher log), không phải từ file dpkg.log hiện tại.
- **Sóng 1 — system replay (os-intent), KHÔNG repair:** dpkg 2 dòng
  @09:41:57Z (boot+49s) → **1.519 dòng, md5 `30d2945c`** @09:57:23Z
  (libc-bin cuối); cache 179 → 181; lists 3 → 37; gst 0 → 269.
  Khác #221: replay #221 dừng ở 1.679 dòng với 4 package thiếu và phải nhờ
  T56-256b REPAIR (+107 dòng → 1.786); replay #222 tự hoàn tất, KHÔNG repair.
- **Xác nhận hoàn tất (2 nguồn độc lập, cùng kết luận):**
  T56-257b verify (`t56b-postboot-verify-3cd0cb61.log`, 816 B, md5
  e8e82731fd5e37bc9b156a80dbc8bbab): exit 0 @09:57:47Z (boot+16m39s) — PASS
  libs (đủ 5: libevent/libEGL/libavif/libdw/libevdev), PASS GST (269 plugin,
  đủ isomp4 + libav), PASS apt (đủ 13 package WebKit/GST). T5 poll0
  (`t5-postboot-poll0-3cd0cb61.log`): PASS y hệt, cùng kết luận đủ điều kiện
  chạy WebKit. Trước đó poll0 @09:47:05Z FAIL (libs 0/5, GST missing,
  apt 0/13, replay live, apt-get update pid 838) — replay đang chạy lúc đó.
- **Ổn định tới lúc #222 chết:** watcher-257b (T56-257b, pid 15967, start
  09:59:28Z, poll mỗi 30 s): **169 poll** 09:59:28Z → 11:24:40Z, TẤT CẢ
  giống hệt nhau — dpkg 1.519 / md5 30d2945c / gst 269 / cache 181 /
  lists 37, apt=[] apt2=[] dpkg=[] (0 hoạt động apt/dpkg ở mọi poll).
  Poll cuối TRƯỚC chết 11:10:08Z (11 s trước btime #223). Max gap 90 s
  (1 lần duy nhất, 10:38:34Z → 10:40:04Z); các gap còn lại ≤ 31 s.
  REPLAY_DONE ghi 09:59:28Z (postboot check-only exit 0 cùng lúc).
- **Caveat trung thực:** 1.519 dòng ÍT HƠN #221 (1.786) và lists 37 ÍT HƠN
  75 — replay #222 cài ít dòng log hơn; nhưng mọi check chức năng đều PASS
  ở cả 2 nguồn độc lập và trạng thái ổn định tới lúc chết, nên FULL theo
  tiêu chuẩn đứng (postboot check-only exit 0 + dpkg ổn định + không thiếu
  package). Chênh lệch dòng/lists là khác biệt phạm vi replay giữa các boot,
  không phải thiếu package.
- **→ Replay #222 = FULL — FINAL (đề xuất). Chuỗi FULL: 2 → 3**
  (sau #220/#221 FULL FINAL ở 257).

## §4. (m) #223 RAW = 0 — ĐÍNH CHÍNH BRIEF (brief ghi RAW = 1; đo được 0)
- Truy vấn toàn [11:10:19Z, 11:40:00Z): **0** sự kiện `requeued_after_restart`
  / `reattached_after_restart`. Mọi event sau reboot #42 chỉ có 5:
  eid 14209 `reconciled` @11:15:32.955347Z (run null);
  eid 14210 `dispatched` + eid 14211 `succeeded` run
  `32cc80b8-4bb3-4944-a90c-93c9d0d3fdf8` @11:15:32.980172Z / 11:15:33.026771Z
  (run ngắn, succeeded trong 47 ms);
  eid 14212 `reconciled` @11:35:51.044026Z;
  eid 14213 `dispatched` run `f07ed8aa-8649-4d67-90c0-c38ed206bd59`
  @11:35:51.098332Z (run mở đợt 258 — dispatch MỚI, không phải requeue).
  Max eid lúc kiểm: 14213, dãy eid 14208 → 14213 liên tục, không có hole.
- Không có run nào đang chạy lúc reboot #42: run cuối trước reboot là
  d617361b, succeeded 11:09:14Z (eid 14208, 65 s trước reboot); các run ngắn
  aa8ae34a / 102ec133 / 1c41a881 đều succeeded trong ngày 10:15–10:45Z.
  Không có gì để requeue → không có triple → (m) #223 = 0 tới thời điểm này.
- Đối chiếu độc lập (T1-258 §3): run f07ed8aa sched 1796729751 = 11:35:51Z,
  started = sched, claimed = sched+1, finished NULL (đang chạy) — khởi động
  mới, không liên quan trio. T1 cũng ghi d617361b finish 11:09:14Z, cf 50.
- Hệ quả: giá trị này đã cố định ở 0 — triple boot-start chỉ xảy ra lúc boot
  bắt đầu; không có sự kiện nào trong đời #223 có thể thêm triple. T2-259
  phán FINAL khi #223 chết (theo mẫu: RAW ở đợt mở, FINAL ở đợt sau).
- **→ (m) #223 RAW = 0 (đề xuất; chưa FINAL vì #223 còn sống).**

## §5. COMPACTION / PURGE — KHÔNG CÓ HOLE MỚI TRONG LEDGER (m)
- Ledger `scheduler.events`: requeued **33**, reattached **32** — Y HỆT lúc
  09:43Z đợt 257 (33 + 32 = 65). Không thêm, không mất event recovery nào
  kể từ đó. eid 12887 (lone requeue run 210e4d88, bị purge đợt 257) VẪN
  absent; eid 13269 (lone requeue run 68223e3e) VẪN present. Max eid 14213.
- Không có hole mới trong các hàng recovery của muse.db. Việc /var/log +
  journal #222 biến mất là hệ quả reboot (overlay reset, xem §0), KHÔNG
  phải compaction purge.
- Ngoài phạm vi brief đợt này nên T2-258 KHÔNG lặp lại blind/evidence/EPERM/
  hole-recheck của T2-257; các mục đó thuộc T2-259 nếu brief giao.

## §6. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối 11:43Z)
- **T1-258 (đã nộp, 10.700 B):** backfill claimed KHÔNG ĐỔI (lần đọc #7);
  sub-60 27 run, mới thêm d617361b cf 50 (finish sau lần đọc T1-257);
  trio không đổi; CA #89 thuộc parent, T1 không phán; f07ed8aa đang chạy
  bình thường. Mọi số về d617361b/f07ed8aa KHỚP T2 từng số (xem §1/§4).
- **T56-258 (chưa nộp LIMITS):** poll0 #223 FAIL @11:39:49Z (boot+29m30s),
  libs 0/5, apt 0/13, GST absent, replay-live (apt-get update pid 878) —
  replay #223 vẫn đang chạy lúc T2 chốt; T2-259 theo dõi.
- **T9-258 (chưa nộp LIMITS):** driver.out relaunch-258 = 4 @11:40:13Z
  (boot 01d82b30); T2 đo độc lập 6 @11:42:47Z — cùng cadence ~70 s.
- **T5/T7/T01/T8/P1/P2/P3/P4-258:** chưa nộp LIMITS lúc T2 chốt (11:43Z) —
  các phán CA #89, POSTBOOT #222/#223, DECODE/W1, (A), O8 thuộc các luồng
  đó / parent; T2 chỉ ghi số đo trực tiếp của mình.
- Replay #223 / POSTBOOT #223: chưa đủ điều kiện phán (poll0 FAIL, replay
  live) — T2-259 xử lý.

## §7. KIT + CỜ NỘP
- Kit `hidden_files/round258-t2/` (chọn lọc): gate258.py (gate 6 marker,
  round258-t4); m222-verify258.log (log xác minh: triple muse.db, legs,
  watcher parse, ENOSPC).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND258_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round258-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Ghi chú cho parent (không thuộc brief T2-258, parent xử lý ở main chat):
  (m) #223 RAW = 0 là đính chính brief (brief ghi 1); n (m) sau đợt này
  115/133 nếu parent chấp nhận (m) #222 = 1 FINAL.
