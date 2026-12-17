# PHASE9_ROUND312_T56_LIMITS.md — T56 đợt 312: POSTBOOT / watcher / STALE / O8

Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. Neo aggregate 311 §14.2(g)(m)(q): T56-312 = POSTBOOT
#328 khi boot đã chết + watcher gen80 + O8 cross-check trọn
gate poll-PASS + STALE 35 + tự khai ứng viên đối chiếu scan.
**Boot mở đợt 8be502ea-dd30-44e9-9f03-391b3f9988a2, uptime -s
08:35:01Z 16/12** (worker mở đợt + T56 kiểm trực tiếp 08:38Z;
#328 9fa6ae32 đã chết). **Reboot giữa đợt:** 8be502ea chết
~09:38:28Z giữa O8 attempt1, boot hiện tại
fa341ec0-d60d-4487-aa79-e5616dd9c125 btime 09:37:57Z (số thứ
tự parent phán). DECODE-312: marker /tmp/DECODE-MEASURING
xuất hiện 08:44:26Z (mtime đổi 08:48:05Z), watcher bỏ 103
dòng poll (summary 09:36:25Z), GO ~09:36Z. KHÔNG push,
KHÔNG release/tag, KHÔNG code giả/mock, không binary trong
batch. Mọi ghi chủ động của lane có gate-check
`gate-check-312t56.sh <label> || exit 1` trước khi ghi; trong
cửa DECODE lane chỉ đọc/chờ GO; O8/repair chỉ chạy SAU GO.
Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #328 9fa6ae32 = PASS FINAL qua replay hệ thống
  đầy đủ quan sát (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-9fa6ae32-T56-312.txt` 1.019 B / md5
  `9fe2bb66` (btime 06:41:02Z 16/12, gen79 respawn 06:42:37Z
  init dpkg 2/gst_sys 0/cache 0/lists 3, REPLAY_DONE
  06:58:25Z dpkg 1.569/gst_sys 269 thư mục thật apt/cache
  180/lists 71, poll0 watcher exit=0 06:58:26Z OBSERVE-ONLY,
  T56-311 poll0 exit=0 06:58:19Z DU DIEU KIEN đủ 13 package,
  O8-GATE-PASS poll=1 07:01:05Z, gen79 poll cuối ghi được
  07:34:35Z dpkg 1.569/gst 269/cache 180/lists 71, không
  END; sống ghi được 06:41:02Z→07:34:35Z = 3.213 s; lý do
  watcher dừng ghi sau 07:34:35Z chưa xác minh, boot chết
  trước 08:35:01Z). PASS qua replay hệ thống, KHÔNG repair.
- **POSTBOOT 8be502ea = PASS FINAL qua replay hệ thống đầy
  đủ quan sát (đề xuất, parent phán FINAL + số thứ tự)** —
  verdict `POSTBOOT_FINAL-8be502ea-T56-312.txt` 888 B / md5
  `14199ab6` (btime 08:35:01Z, gen80 spawn 08:39:59Z pid
  11767 init dpkg 1.569/gst_sys 269/cache 180/lists 37 —
  replay đã xong trước spawn, REPLAY_DONE 08:39:59Z, poll0
  exit=0 08:40:01Z OBSERVE-ONLY, O8-GATE-PASS poll=1
  09:38:25Z gst_so=269 dpkg=1.569 inspect=1.624, gen80 poll
  cuối 09:38:26Z, không END; sống ghi được
  08:35:01Z→09:38:26Z = 3.805 s; reboot cắt O8 attempt1
  ~09:38:28Z).
- **Boot hiện tại fa341ec0: replay hệ thống KHÔNG chạy,
  PASS qua repair quan sát** (gen80 respawn 09:39:17Z pid
  3032 init dpkg 2/gst_sys 0/cache 0/lists 3;
  STALL-OBSERVED 09:52:59Z boot_age 902 s frozen 854 s;
  check-only 09:54:42Z exit=1 CHUA DU; T56 repair
  09:55:07Z→09:59:09Z exit=0 GST symlink debroot 269 +
  apt-get update + cài 13 package, RE-CHECK DU DIEU KIEN;
  poll0 exit=0 09:59:38Z DU DIEU KIEN; poll hiện dpkg
  889/gst_sys 269 symlink/cache 123/lists 75). FINAL thuộc
  T56-313/parent khi boot chết.
- **Watcher gen80:** spawn 08:39:59Z pid 11767 trên
  8be502ea, respawn 09:39:17Z pid 3032 trên fa341ec0, END
  11:35:51Z, monitor-only. Khoảng không-watcher: gen79 poll
  cuối 07:34:35Z → gen80 spawn 08:39:59Z = 65m24s
  (3.924 s); gen80 8be502ea poll cuối 09:38:26Z → respawn
  09:39:17Z = 51 s.
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật (lượt 2 trên fa341ec0).** Lượt 1 trên
  8be502ea: driver start 09:38:23Z, O8-GATE-PASS poll=1
  09:38:25Z (dpkg 1.569), reboot cắt attempt1 ~09:38:28Z
  (log lượt 1 bị lượt 2 ghi đè, bằng chứng gate còn trong
  transcript lane). Lượt 2: driver start 09:59:50Z
  (gate-check PASS 2/2, re-baseline EXPECT_BOOT
  fa341ec0/btime 1797413877, BOOT-CHECK-OK), lock
  t56-round312 acquire 10:00:07Z; **O8-GATE-PASS poll=1
  10:00:08Z** (poll0-fa341ec0 sau repair, gst_so=269
  dpkg=889 inspect=0). WebKit **attempt1 exit=0 21/21**
  10:01:43Z, attempt2 exit=0 **21/21** 10:02:59Z, Chromium
  **21/21** exit=0 10:04:00Z; **O8 DONE 10:04:00Z
  webkit1=0 webkit2=0 chromium=0**; phase-gate kiem=8
  hold=0. Trước FREEZE 10:35Z. Chuỗi O8 (311: 1 → 2 FULL
  attempt1 hai lane) phía T56 đề xuất 2 → 3 nếu T8 cũng
  FULL attempt1 — parent/T8 phán. Bundle FLIP:
  `index-Dv4FYc5Y.js` → `index-DsQD9ZZ3.js` 1.863.699 B /
  md5 `6e67c686` (rebuild 08:41Z bởi lane khác, T56 kiểm
  trực tiếp 09:59Z + 10:04Z); preview.tsx `0160a9e2`
  không đổi.
- **STALE: 35 → 36 (đề xuất, parent FINAL)** (check đầu
  08:40:48Z: ACQ 1.880/REL 1.844/orphans 36, unmatched REL
  0, possible-running 0, orphan mới nhất t8-round311 ACQ
  06:38:25Z port 5490 — holder chết theo reboot 06:41:02Z
  đợt 311, REL kế tiếp 06:52:21Z hold 227 khớp ACQ
  06:48:34Z nên orphan 06:38:25Z thật; re-check stale-only
  10:04:16Z: ACQ 1.888/REL 1.852/orphans 36,
  possible-running 0 → STALE thật 36). Prune: **2 xóa**
  (cooldown-t56-round265 + cooldown-t8-round265; candidates
  python=find khớp; queue 130 → 128; overdue >168h 40).
- **Suites: KHÔNG CHẠY đợt này** — DECODE GO ~09:36Z +
  reboot giữa O8 + chờ stall/repair boot mới; ưu tiên O8
  trọn + nộp 3 cờ trước FREEZE. Ghi trung thực, không suy
  số suite.
- **DECODE-312:** marker xuất hiện 08:44:26Z (mtime
  08:48:05Z); watcher bỏ 103 dòng poll, summary 09:36:25Z;
  GO ~09:36Z. **Ứng viên tự khai đối chiếu scan P3: 1 file
  daemon-append** — `replay-watch-312-gen80.log` birth
  08:39:59Z trước marker, watcher im suốt cửa (không ghi,
  chỉ summary sau khi cửa đóng). Mọi ghi chủ động của T56
  trước marker (kit/spawn gen80/verdict #328/STALE/prune
  08:39–08:40Z) hoặc sau GO với gate-check `|| exit 1`
  (O8 lượt 1+2/respawn/check-only/repair/poll0/verdict
  8be502ea/LIMITS/paths/.done). Trong cửa lane chỉ đọc/chờ.
  P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #328 9fa6ae32 PASS FINAL qua replay đầy đủ (đề xuất)
- REPLAY_DONE 06:58:25Z, poll0 exit=0, dpkg 1.569/gst_sys
  269 thư mục thật. Không repair. Verdict 1.019 B /
  `9fe2bb66`.
### §2.2. 8be502ea PASS FINAL qua replay đầy đủ (đề xuất)
- REPLAY_DONE 08:39:59Z (trước spawn gen80), poll0 exit=0
  08:40:01Z, dpkg 1.569/269. Verdict 888 B / `14199ab6`.
### §2.3. fa341ec0 PASS qua repair quan sát
- STALL-OBSERVED 09:52:59Z, repair exit=0 09:59:09Z, poll0
  exit=0 09:59:38Z DU DIEU KIEN, dpkg 889/gst symlink 269.
  FINAL T56-313 khi boot chết.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310/#312/#313/
  #314/#315/#318/#320/#321 PASS FINAL, #311 KHÔNG PASS
  FINAL, #322 bc0490d0 PASS FINAL, #324 KHÔNG PASS FINAL,
  #325/#326 PASS FINAL qua repair, #327 KHÔNG PASS FINAL —
  aggregate 311 §14.2(g)).

## §3. WATCHER
- **Gen79** poll cuối 07:34:35Z, không END. **Gen80**:
  spawn 08:39:59Z pid 11767 trên 8be502ea, respawn
  09:39:17Z pid 3032 trên fa341ec0, đang chạy, END
  11:35:51Z, monitor-only. Khoảng không-watcher 65m24s +
  51 s.

## §4. KIT round312-t56
- Kit dựng 08:39Z trước marker (copy kit 311, sed
  311→312/gen79→gen80/END 11:35:51Z 16/12, lock
  t56-round312, TMP8 /tmp/t56-312-run; marker 312 bổ sung
  vào gate/marker/phase-gate/watcher/verify; script
  STALE/prune cửa sổ đợt 312 [08:35:51Z, 11:35:51Z) 16/12,
  bounds assert open/close−168h PASS; bash -n + py_compile
  PASS). O8 re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME
  cho từng boot, không sửa kit.

## §5. O8 / BUNDLE
- Bundle FLIP `index-DsQD9ZZ3.js` **1.863.699 B / md5
  `6e67c686`** (từ Dv4FYc5Y 1.863.604 B/`42d07fbf`);
  preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** cả hai lượt (09:38:25Z
  dpkg 1.569 trên 8be502ea — reboot cắt attempt1;
  10:00:08Z gst_so=269 dpkg=889 trên fa341ec0 sau repair);
  WebKit **attempt1 exit=0 21/21**, attempt2 exit=0 21/21,
  Chromium 21/21; O8 DONE 10:04:00Z webkit1=0 webkit2=0
  chromium=0 — FULL attempt1 phía T56; chuỗi O8 đề xuất
  2 → 3 nếu T8 khớp, thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 08:40:48Z: ACQ 1.880/REL 1.844/orphans 36, possible 0 →
  **STALE thật 36 (đề xuất 35 → 36, orphan mới
  t8-round311 06:38:25Z chết theo reboot 311)**; re-check
  10:04:16Z orphans 36 possible 0 → thật vẫn 36.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round265, cooldown-t8-round265]; **DELETED
  2**; overdue 40.

## §7. DECODE-312 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker xuất hiện 08:44:26Z, mtime 08:48:05Z; watcher bỏ
  103 dòng poll, summary 09:36:25Z; GO ~09:36Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; O8/repair sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-312-gen80.log`, birth trước
  marker, im trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#328 9fa6ae32 chết (gen79 poll cuối 07:34:35Z, không
  END), 8be502ea btime 08:35:01Z chết ~09:38:28Z giữa O8
  attempt1, fa341ec0 btime 09:37:57Z hiện tại.** POSTBOOT:
  #328 PASS FINAL qua replay đầy đủ đề xuất; 8be502ea PASS
  FINAL qua replay đầy đủ đề xuất; fa341ec0 PASS qua repair
  quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-fa341ec0.log khớp O8-GATE
  poll=1 cùng boot + repair RE-CHECK DU DIEU KIEN cùng dpkg
  889/gst 269. Verdict #328 khớp log gen79 đợt 311 trên
  đĩa; verdict 8be502ea khớp log gen80 + gate lượt 1.
  Bundle flip DsQD9ZZ3 ổn định qua hai lần kiểm 09:59Z +
  10:04Z, preview.tsx không đổi.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-9fa6ae32 (1.019 B/`9fe2bb66`) +
  POSTBOOT_FINAL-8be502ea (888 B/`14199ab6`) trong
  `round312-t56/`.
- `replay-watch-312-gen80.log` (spawn 8be502ea REPLAY_DONE
  + OBSERVE-ONLY 1.569/269, bỏ 103 dòng DECODE, respawn
  fa341ec0 STALL-OBSERVED, poll dpkg 889/gst 269 sau
  repair); `t5-postboot-poll0-8be502ea.log` exit=0;
  `t5-postboot-checkonly-fa341ec0.log` exit=1 CHUA DU;
  `t5-postboot-repair-fa341ec0.log` exit=0 RE-CHECK DU;
  `t5-postboot-poll0-fa341ec0.log` exit=0 DU DIEU KIEN
  (poll-PASS O8 gate lượt 2).
- O8: gate poll-PASS poll=1 09:38:25Z (lượt 1, reboot cắt)
  + 10:00:08Z gst_so=269 dpkg=889 (lượt 2); webkit
  attempt1=0 (21/21) attempt2=0 (21/21) chromium=21/21;
  bundle DsQD9ZZ3 1.863.699 B/`6e67c686`; preview.tsx
  `0160a9e2`; log `o8-312t56.log`, phase-gate kiem=8 hold=0.
- STALE/prune: queue 130 → 128, xóa 2; stale312-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 10:04:00Z trước FREEZE 10:35Z (GO ~09:36Z, reboot
  giữa O8 lượt 1, repair boot mới). POSTBOOT #328 PASS
  FINAL qua replay đầy đủ đề xuất; 8be502ea PASS FINAL qua
  replay đầy đủ đề xuất; fa341ec0 PASS qua repair quan sát.
- Watcher gen80 spawn 08:39:59Z + respawn 09:39:17Z đang
  chạy; khoảng không-watcher 65m24s + 51 s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL **attempt1**
  (webkit 0/0, chromium 21/21); chuỗi O8 đề xuất 2 → 3 nếu
  T8 khớp, parent/T8 phán.
- STALE đề xuất 35 → 36; prune xóa 2 queue 130 → 128.
  Suites không chạy. DECODE marker 08:44:26Z, GO ~09:36Z;
  watcher bỏ 103 dòng poll; T56 ứng viên tự khai: 1
  daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND312_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round312-t56.txt`.
