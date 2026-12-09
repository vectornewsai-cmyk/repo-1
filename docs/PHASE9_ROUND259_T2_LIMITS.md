# [2026-12-08T14:42:58.000Z] GATE259 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND259_T2_LIMITS.md (submit T2-259 LIMITS) (waits=0, final re-check clean)
# PHASE9_ROUND259_T2_LIMITS.md
# T2-259 — (m) / ENOSPC / Replay — ĐỢT 259
# Mở đợt: 14:35:51Z 08/12/2026 (21:35:51 +07). Nộp: ~14:43Z 08/12/2026.
# Boot lúc nộp: #225, boot_id ba3acf6f-f3e2-4f26-bbb2-c992b06803ec, btime 1796740064 = 14:27:44Z
#   (boot #224 CHẾT 14:27:44Z trong đợt — reboot #44; xem §0).
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-259.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round259-t4);
# mọi lần ghi trong đợt này đều qua gate259.require_clear() ngay trước open(), waits=0 trừ khi ghi rõ.
# Neo parent-258: agg-258 85.174 B / md5 3bc31f43, ĐỢT SẠCH #39, (q) parent-258 = 51;
# r258 = 14/31/31/30; 204–258 = 692/3.044/2.859/2.815; n (m) 115/134.
# Phạm vi brief T2-259: (m) #223 + #224 FINAL, ENOSPC #223/#224, Replay #223/#224,
# CA #90 (ghi nhận) + CA #91 (theo dõi), đối chiếu T7-259 về (m)/OUTAGE.
# ĐÍNH CHÍNH BRIEF QUAN TRỌNG (xem §2/§5): parent-258 §14.2 (d)/(f)/(h) ĐÃ PHÁN
# (m) #223 = 0 FINAL, Replay #223 = KHÔNG CHẠY, CA #90 = KHÔNG TÍNH — T2-259
# xác minh độc lập + ghi nhận, KHÔNG phán lại ba mục này. Chỉ (m) #224 +
# ENOSPC #223/#224 + Replay #224 là T2-259 phán (đề xuất) trong đợt này.

## §0. REBOOT #44 (#224→#225, 14:27:44Z) LÀ REBOOT THẬT — BOOT #224 ĐÃ CHẾT TRONG ĐỢT
- Btime #225 1796740064 = 14:27:44Z, boot_id
  `ba3acf6f-f3e2-4f26-bbb2-c992b06803ec` (T2 kiểm trực tiếp 14:39Z: `uptime -s` =
  14:27:44Z, boot_id MỚI khác 246141d5). `journalctl --list-boots` chỉ còn
  idx 0 = #225 (first entry 14:28:01Z) — journal #224 ĐÃ MẤT.
- #224 sống 9.895 s (11:42:49Z → 14:27:44Z = 2h44m55s).
- Không có run nào đang chạy lúc reboot #44: run cuối trước reboot là
  7781067f, succeeded 14:15:34.187797Z (eid 14246); dispatch tiếp theo là run
  đợt 259 83213d9b @14:35:51.101Z (eid 14248). 0 event trong [14:27:44Z,
  14:35:51Z) — không có triple sau #44.
- Hệ quả đứng (như #42/#43): dpkg.log/journal/ENOSPC phải đo TRONG đời boot
  (hoặc qua watcher ghi ra /home/hatch) — reboot sau sẽ xóa. dpkg.log #224
  (1.519 dòng, md5 8e203680) nay ĐÃ MẤT khỏi đĩa; bằng chứng replay #224 là
  watcher log + verify/poll2/check-only trên /home/hatch (xem §6).
- (m) #225 RAW = 0 tới lúc kiểm (0 sự kiện recovery kể từ btime #225; xem
  §7) — cho T2-260 phán FINAL khi #225 chết. T2-259 KHÔNG phán (m) #225
  (boot còn sống, ngoài brief).

## §1. (m) #224 = 1 — FINAL (ĐỀ XUẤT; boot đã chết, cửa sổ đầy đủ đã đóng)
- Cửa sổ ĐẦY ĐỦ [11:42:49Z, 14:27:44Z) qua muse.db (`scheduler.events` —
  journal #224 đã mất nên chỉ dùng muse.db, ghi rõ nguồn).
- Triple (kiểm độc lập, KHỚP TỪNG SỐ với T5-258 §1f + T7-258 §7 + T8-258 §13
  + T9-258 + parent (d)-258):
  eid 14219 `requeued_after_restart` @11:43:45.510058Z +
  eid 14220 `dispatched` @11:43:45.613666Z +
  eid 14221 `reattached_after_restart` @11:43:45.661835Z,
  run `f07ed8aa-8649-4d67-90c0-c38ed206bd59` (run mở đợt 258, job vcut-build-loop).
  Legs python-verified vs btime 1796730169: **56,510 / 56,614 / 56,662 ms**
  (tính trực tiếp từ timestamp muse.db: 56,510.058 / 56,613.666 /
  56,661.835 ms — làm tròn theo quy ước đứng).
- Truy vấn toàn cửa sổ đầy đủ [11:42:49Z, 14:27:44Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (f07ed8aa).
  Không có sự kiện recovery MUỘN nào cho run f07ed8aa sau eid 14221 (kiểm
  lại toàn cửa sổ tới lúc #224 chết). Các `dispatched`/`succeeded` khác trong
  cửa sổ đều là run ngắn succeeded trong vài chục ms (84b8a475 @11:45:34Z,
  7781067f @14:15:34Z — không phải recovery).
- Dãy eid trong cửa sổ đợt 258 [11:35:51Z, 14:35:51Z): 14212 → 14246, liên
  tục 35 event, KHÔNG hole (T2 đếm trực tiếp — xem §8).
- Run f07ed8aa: dispatched eid 14213 @11:35:51.098332Z (sched 1796729751);
  triple 11:43:45Z (restart trên #224); **succeeded, finished 1796737355
  (= 13:42:35Z), claimed 1796737308, cf-final 47 s** (T2 kiểm trực tiếp
  `scheduler.job_runs` — KHỚP T1-259 §3 + parent (h)-258 từng số).
  CA #90 (run f07ed8aa) thuộc parent — T2 KHÔNG phán (xem §7).
- **→ (m) #224 = 1 FINAL (đề xuất). n (m) 115/134 → 116/135.**

## §2. (m) #223 = 0 — FINAL: PARENT-258 ĐÃ PHÁN Ở (d); T2-259 XÁC MINH ĐỘC LẬP, KHÔNG PHÁN LẠI
- **Đính chính brief:** brief T2-259 giao "T2-259 phán FINAL cho #223" —
  KHÔNG còn đúng: parent-258 §14.2 (d) ĐÃ PHÁN **(m) #223 = 0 FINAL** và đếm
  vào n (m) 114/132 → **115/134** (lý do: #223 đã chết 11:42:49Z →
  FINAL-eligible; (m) = 0 đã đo chắc chắn; tiền lệ 254/256 đếm FINAL = 0 vào
  mẫu số). T2-259 KHÔNG tự nhận mình là người phán #223 FINAL.
- **Xác minh độc lập của T2-259 (truy vấn mới trong đợt này):** toàn cửa sổ
  đầy đủ [11:10:19Z, 11:42:49Z): **0** sự kiện `requeued_after_restart` /
  `reattached_after_restart` — KHỚP T2-258 §4 + T5-258 §1e + T7-258 §7 +
  parent (d)-258 từng số. Không có run nào đang chạy lúc 11:10:19Z
  (d617361b succeeded 11:09:14Z; f07ed8aa dispatch 11:35:51Z).
- **→ (m) #223 = 0 FINAL (parent đã phán; T2-259 đồng thuận sau khi kiểm
  độc lập). n (m) GIỮ 115/134 sau #223** (đã đếm trong 115/134 của parent-258).
- Ghi chú quyền (tiền lệ sai cần tránh): T7-258 §7 viết "T2-258 quyết FINAL
  (= 0)" — SAI, parent (p)(9)-258 đã đính chính (T2-258 ghi RAW = 0, parent
  phán FINAL). T2-259 không lặp lại lỗi gán quyền này.

## §3. ENOSPC #223 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-258, `round258-t9/driver.out`, boot #223 01d82b30):
  relaunch-258 = **4** @11:40:13Z (enospc = inotify = failed = 4).
  T2-258 đo độc lập trên #223: enospc = **6** @11:42:47Z (toàn inotify),
  EDQUOT = 0, df /home/hatch còn 51G trống.
- **close: KHÔNG ĐO ĐƯỢC** — #223 chết 11:42:49Z, chỉ 2 s sau điểm đo cuối
  của T2-258; driver chết/mất cùng reboot #43 trước mốc close; journal #223
  ĐÃ MẤT (`journalctl --list-boots` lúc T2 kiểm chỉ còn idx 0 = #225).
  Giá trị cuối đo được trên #223 = **6** (@11:42:47Z); giá trị lúc chết
  (11:42:49Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #215/#216/#217/#218/#219/#220/#221/#222.
- **Chuỗi 125 → 126; set 70 → 71; consecutive 60 → 61.**
  (Từ neo parent-258 (e) sau #222: chuỗi 125 / set 70 / consecutive 60.)
- Headroom #223: probe-once.py (cap 30.000) ghi **headroom = 0** @11:40:13Z
  (ceiling 64.256) — xem §4 về trần.

## §4. ENOSPC #224 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-258, `round258-t9/driver.out`, boot #224 246141d5):
  open = **3** @11:47:45Z (T5-258/T9-258) → **21** @12:23:50Z (T5/T56) →
  relaunch-258-224 = **24** @12:29:23Z (enospc = inotify = failed = 24;
  driver start 12:23:37Z bị DEFER 4× vì W1-ACTIVE, gate-clear 12:29:23Z) →
  mid-258-224 = **53** @13:10:05Z (enospc = inotify = failed = 53).
  T2-259 kiểm lại `driver.out` trực tiếp: file KẾT THÚC ở mid @13:10:05Z,
  không có dòng close nào; grep toàn `round258-t9/` + `round259-t9/` không
  thấy điểm đo nào sau 13:10:05Z.
- **close: KHÔNG ĐO ĐƯỢC** — #224 chết 14:27:44Z (reboot #44), TRƯỚC mốc
  close ~14:30Z ~2 phút; driver chết cùng #44; journal #224 ĐÃ MẤT. Cùng
  mẫu close-257-222 (driver chết trước mốc close ~6 phút) và close-256-220.
  Giá trị cuối đo được trên #224 = **53** (@13:10:05Z); giá trị lúc chết
  không xác định được → UNDETERMINED theo tiền lệ.
- **Chuỗi 126 → 127; set 71 → 72; consecutive 61 → 62.**
  (Sau #223 ở §3: chuỗi 126 / set 71 / consecutive 61.)
- **Headroom / trần inotify (đính chính brief):** headroom-log T9-258 ghi
  **headroom = 0, cap = 30.000, ceiling = 64.256** ở CẢ 4 điểm đo
  (relaunch-258 11:40:13Z, relaunch-258-224 12:23:37Z + 12:29:23Z,
  mid-258-224 13:10:05Z). probe-once.py đo headroom = số watch inotify
  thêm được trước khi gặp ENOSPC (tối đa 30.000) → **headroom = 0 nghĩa là
  pool watch ĐÃ ĐẦY, không thêm được watch nào** — đúng bản chất ENOSPC
  (mỗi ENOSPC = 1 lần thêm watch thất bại). **Trần đo được = 64.256
  (`/proc/sys/fs/inotify/max_user_watches`, kiểm trực tiếp trên #225 lúc
  14:39Z vẫn 64.256) — brief ghi "trần 63.756" KHÔNG KHỚP đĩa.** Số 63.756
  trong MEMORY.md ("trần inotify 63.756 (~61k watch giữ ngoài cell...)")
  có vẻ là số watch đang giữ ngoài cell bị nhầm thành trần, hoặc giá trị cũ
  của host khác; giá trị đo được trên đĩa là thẩm quyền: **64.256**.
- EDQUOT: 0 lần mới trên #223/#224 (T2 đo trực tiếp 11:42:47Z; T8-258 +
  T56-258 đồng thuận cho đợt 258). Disk /home/hatch 51G trống (67%) lúc
  14:39Z — KHÔNG ĐỔI so với 12:25:07Z đợt 258.

## §5. Replay #223 = KHÔNG CHẠY — PARENT-258 ĐÃ QUYẾT Ở (f); T2-259 GHI NHẬN, KHÔNG PHÁN LẠI
- Parent-258 (f): "Replay #223 KHÔNG CHẠY (chết cùng #43)". Bằng chứng
  T2-259 kiểm lại trên đĩa: poll0-223 `t56-postboot-poll0-01d82b30.log`
  (1.146 B / `edf15b74`, exit 1) FAIL @11:39:49Z (boot+29m30s, libs 0/5,
  apt 0/13, GST absent, replay live — apt-get update pid 878); dpkg.log
  chỉ 2 dòng `startup packages configure` @11:35:46Z (boot+25m27s — bắt
  đầu MUỘN); bị #43 giết 11:42:49Z sau ~7 phút.
- Hệ quả chuỗi FULL (ghi rõ để parent phán — parent-258 (f) không ghi số
  chuỗi): #223 KHÔNG CHẠY → chuỗi FULL 3 → 0 theo tiền lệ #217/#219
  (T5-258 §1c đề xuất); #224 FULL → 0 → 1 (xem §6).

## §6. Replay #224 = FULL — ĐỀ XUẤT FINAL (T5-259 LÀ THẨM QUYỀN PHÁN; T2 KIỂM ĐỘC LẬP)
- **Quyền:** brief giao T5-259 phán Replay #224. Lúc T2 chốt (~14:43Z),
  T5-259 CHƯA NỘP LIMITS (chỉ có kit `round259-t5/t5-259-analyze-258full.*`
  đang làm). Dưới đây là kiểm độc lập của T2 — KHỚP T56-258/T8-258 từng số;
  nếu T5-259 phán khác, parent lấy T5-259 làm chuẩn.
- **Bracket (boot+1m01s, boot+14m14s]:** apt-get update pid 838 bắt đầu
  11:43:50Z (boot+1m01s); dpkg.log đóng băng ở **1.519 dòng, md5
  `8e203680`** từ **11:57:03Z** (boot+14m14s — watcher-258 INIT_MTIME).
  poll0-224 FAIL @11:44:18Z (boot+1m29s, 1.146 B / `08701200`, libs 0/5,
  GST absent, apt 0/13 — replay live) → verify PASS @12:23:26Z (T56-258).
- **Sóng 1 — system replay, KHÔNG repair:** dpkg 2 dòng → **1.519 dòng,
  md5 `8e203680`**; cache 181 → 181; lists 3 → 32; gst 0 → 269.
- **Xác nhận hoàn tất (3 nguồn độc lập, byte-identical):**
  T56-258 verify `t56-postboot-verify-246141d5.log` (816 B, md5
  `66a96618`, PASS 12:23:26Z) = poll2 `t56-postboot-poll2-246141d5.log`
  (816 B, `66a96618`) = watcher check-only
  `t5-postboot-poll0-246141d5.log` (816 B, `66a96618`, 12:23:41Z).
  T2 md5sum trực tiếp cả 3 file — KHỚP. Cờ `POSTBOOT_PASS-246141d5` có
  trên đĩa (`round258-t56/`, T56-258).
- **Ổn định sau hoàn tất:** watcher-258 pid 24590 (spawn 12:23:41Z):
  REPLAY_DONE 12:23:41Z + **159 poll** 12:23:41Z → 13:50:31Z, TẤT CẢ giống
  hệt nhau — dpkg 1.519 / `8e203680` / gst 269 / cache 181 / lists 32,
  apt=[] apt2=[] dpkg=[] (0 hoạt động apt/dpkg ở mọi poll). T2 đếm trực
  tiếp `grep -c "poll dpkg_lines"` = 159; log 166 dòng tổng cộng.
- **CAVEAT TRUNG THỰC — watcher-258 DỪNG POLL SỚM:** poll cuối 13:50:31Z;
  log mtime 13:50; KHÔNG có dòng END/STOP/RESTART/NEWBOOT nào; END dự kiến
  14:35:51Z. T2 kiểm: không còn marker tồn đọng nào trong 13 đường marker
  của watcher (kể cả round257-t4/round258-p3/round259-t4) có thể giải thích
  việc log() bỏ qua poll (cửa W1/DECODE đều đã đóng trước 13:50Z) — watcher
  chết lặng ~13:50:31Z, nguyên nhân KHÔNG XÁC ĐỊNH ĐƯỢC. Hệ quả: **mù 37
  phút 13:50:31Z → 14:27:44Z** (lúc #224 chết) — trạng thái replay cuối
  cùng quan sát được là ỔN ĐỊNH lúc 13:50:31Z, không phải lúc chết. Caveat
  này KHÔNG đổi verdict FULL (hoàn tất đã verify + 159 poll ổn định), nhưng
  parent ghi nhận: khác #222 (watcher poll tới 11:24:40Z, sát lúc chết).
  T56-259 đã spawn watcher-259 mới (pid 5219, 14:40Z, trên #225).
- **→ Replay #224 = FULL — ĐỀ XUẤT FINAL (chờ T5-259 phán chính thức).
  Chuỗi FULL: 0 → 1** (sau khi #223 KHÔNG CHẠY reset 3 → 0 — xem §5;
  parent phán số chuỗi).

## §7. CA #90 (GHI NHẬN — PARENT ĐÃ PHÁN) + CA #91 (CHƯA PHÁN) + (m) #225 (QUAN SÁT)
- **CA #90 = KHÔNG TÍNH (parent-258 (h) đã phán — T2-259 KHÔNG phán lại):**
  run f07ed8aa SUCCEEDED, sched 1796729751, claimed 1796737308, finished
  1796737355, **cf-final = 47 s < 60** (luật CA đứng: cf ≥ 60 mới TÍNH).
  Chuỗi nhạy 2 → 3; chuỗi SUCCEEDED 13 → 14; họ CA GIỮ 57 = 32S/17T/8F;
  **F-218 42 → 43** (case #43 = f07ed8aa); (c2) GIỮ 11 (cf 47 s ngoài
  khoảng 5..9 s). T2 kiểm lại trực tiếp `scheduler.job_runs` — KHỚP
  parent (h)-258 + T1-259 §3 từng số.
- **CA #91 = CHƯA PHÁN:** run đợt 259 `83213d9b-0d64-4c8f-b163-2eb090206984`
  (sched 1796740551 = 14:35:51Z) ĐANG CHẠY lúc T2 kiểm (started = claimed =
  sched, finished NULL, status `running`); không có run vcut-build-loop nào
  khác finish trong đợt 259. Theo tiền lệ CA #88/#89/#90 (T7 ghi CHƯA PHÁN
  khi run còn chạy) — T7-259/parent phán khi run kết thúc. T1-259 §4 KHỚP
  (run 259 đang chạy; T1 KHÔNG phán CA nào).
- **(m) #225 RAW = 0 (quan sát, cho T2-260):** 0 sự kiện recovery kể từ
  btime #225 14:27:44Z tới lúc kiểm; không run nào đang chạy lúc #44 nên
  test (m) KHÔNG ĐO ĐƯỢC theo cách này (cùng mẫu #223 ở §2).

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~14:42Z)
- **T1-259 (đã nộp, LIMITS + .done):** backfill claimed VẪN REVERT (lần đọc
  #8, 14:40Z — cả 3 run trio vẫn NULL); Phantom 20 → 19 (run 7fd9227a ĐÃ BỊ
  PRUNE — không phải lật trạng thái); sub-60 W259 = **28 run / tổng cf
  333** (mới thêm f07ed8aa cf 47; 286 + 47 = 333, 27 + 1 = 28 — KHỚP);
  `claimed = finished` = 0 hàng toàn bảng; run 268 vẫn 0 hàng. Mọi số về
  f07ed8aa/83213d9b KHỚP T2 từng số (xem §1/§7). T1 KHÔNG phán CA nào.
- **T7-259 (CHƯA NỘP lúc T2 chốt — thư mục round259-t7 mới tạo, còn trống):**
  đối chiếu (m)/OUTAGE chưa làm được trực tiếp. **T2 tự kiểm OUTAGE chéo
  (không thay quyền T7):** cửa sổ đầy đủ đợt 258 [11:35:51Z, 14:35:51Z),
  35 event eids 14212 → 14246 liên tục, gap max **1.799,994 s** (eid 14243 →
  14244) < ngưỡng 1.900 s; top-3 gap 1.799,994 / 1.799,940 / 1.799,926 s
  (mẫu heartbeat 30 phút); gap tới cuối cửa sổ 1.216,812 s → **OUTAGE KHÔNG
  MỚI** theo kiểm chéo của T2 (tổng GIỮ 23 nếu T7/parent đồng thuận).
  T7-259 là thẩm quyền phán OUTAGE/F-218/(c2).
- **T5-259 (CHƯA NỘP lúc T2 chốt — kit analyze đang làm):** phán Replay
  #224 + pin #224 + RAM-min 258 đầy đủ + B2 #68 / live #76. T2 chỉ đối
  chiếu Replay #224 (xem §6); pin/RAM-min/B2/live thuộc T5-259/T9-259.
- **T56-259 (đang chạy):** tiếp quản watcher-258 (END 14:35:51Z) — watcher-259
  pid 5219 spawn 14:40Z trên #225; poll0-225 `t56-postboot-poll0-ba3acf6f.log`
  (1.146 B, exit=1) FAIL @14:27:44Z (libs 0/5, GST 0, apt 0/13 — replay
  #225 live, thuộc T56-259); POSTBOOT #224 FINAL thuộc T56-259.
- **T9-259 (đang chạy):** pin #224 + RAM-min 258 đầy đủ + close-258-224 —
  close KHÔNG ĐO ĐƯỢC (xem §4; T9-259 không thể đo lại sau khi #224 chết).
- **T01-259 / T4-259 / T8-259:** thư mục đã tạo, chưa nộp LIMITS lúc T2 chốt.
- **Ghi chú cho T2-260:** ENOSPC #225 mở = **4** @~14:39Z (T2 đo trực tiếp
  `journalctl -b 0 | grep -c 'No space left on device'` trên #225; toàn
  inotify); disk 51G trống (67%); (m) #225 RAW = 0 (xem §7).

## §9. KIT + CỜ NỘP
- Kit `hidden_files/round259-t2/` (chọn lọc): gate259.py (gate 6 marker,
  round259-t4); m224-verify259.log (log xác minh: triple muse.db, legs,
  watcher parse, ENOSPC, OUTAGE gap).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND259_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round259-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Ghi chú cho parent (không thuộc brief T2-259, parent xử lý ở main chat):
  (a) brief giao T2-259 phán FINAL #223 — parent-258 (d) ĐÃ PHÁN từ trước;
  T2-259 chỉ xác minh độc lập + đồng thuận (xem §2). (b) Trần inotify đo
  được 64.256, brief ghi 63.756 là SAI — parent sửa neo nếu cần (xem §4).
  (c) Watcher-258 dừng poll sớm 13:50:31Z, mù 37 phút trước khi #224 chết
  (xem §6). (d) n (m) sau đợt này 116/135 nếu parent chấp nhận (m) #224 = 1
  FINAL; chuỗi ENOSPC 127 / set 72 / consecutive 62 nếu parent chấp nhận cả
  hai UNDETERMINED; chuỗi FULL 0 → 1 nếu parent chấp nhận Replay #224 FULL
  (chờ T5-259 phán chính thức).
