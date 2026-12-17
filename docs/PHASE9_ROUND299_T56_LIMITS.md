# PHASE9_ROUND299_T56_LIMITS.md — T56 đợt 299: POSTBOOT / watcher / STALE / O8 / suites

Đợt 299 mở 11:35:51Z 14/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. Neo
aggregate 298 §14.2(g)/(q): T56-299 = POSTBOOT #304 FINAL (PASS quan sát
1.569/269, boot đã chết) + watcher gen kế + O8 cross-check trọn + STALE.
**Hai reboot trong/ngay trước đợt:** #304 a9b2b1fe chết 11:35:01Z (50 s
trước đợt mở) → boot 716b1899 (btime 11:35:01Z) chết 11:43:35Z (sống
514 s, giữa đợt, trước marker DECODE) → boot hiện tại 2675acc6
(btime 11:43:35Z, boot_id 2675acc6-16c3-45bf-9afe-d6b84b92c104; parent
phán số thứ tự/reboot THẬT-KHÔNG, khả năng 716b1899=#305, 2675acc6=#306).
DECODE-299: marker smoke 11:43:52Z (hidden_files + repo-1), driver DAT
11:48:23Z, long OK 11:53:36Z, a 11:58:41Z, b 12:05:46Z, c 12:12:51Z,
d/GO 12:19:08Z (driver-299.log, 5/5 att1). W1 quan sát: attempt1 từ
12:19:33Z, attempt2 từ ~12:28:30Z, marker vắng từ ~12:33Z (số chính thức
thuộc T4/parent). KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi ghi của T56 có gate-check
`gate-check-299t56.sh <label> || exit 1` kiểm MỌI đường marker DECODE/W1 +
biến thể -MEASURING/-ACTIVE (repo-1, hidden_files, /tmp, repo-1/hidden_files,
round299/298/297/...-t4/p3 + lịch sử) trước khi ghi; hai lần gate FAIL
(11:44:38Z DECODE, 12:19:38Z + 12:28:30Z W1) T56 KHÔNG ghi gì. Tự khai:
re-baseline kit 12:28:22Z trong khoảng trống giữa W1 attempt1/2 (gate
PASS 2/2 tại thời điểm ghi); watcher gen65 chết theo reboot 11:43:35Z,
gen66 spawn sau W1; không process ghi nào của T56 trong cửa DECODE/W1.

## §1. TÓM TẮT
- **POSTBOOT #304 = PASS FINAL (đề xuất, parent phán FINAL)**
  (a9b2b1fe, btime 08:35:08Z, chết 11:35:01Z, sống 10.793 s; gen64
  spawn 08:38:19Z pid 7871, 109 poll ghi + 89 poll bỏ ghi (67 DECODE +
  7+7+8 W1), dpkg 1.479→1.556→1.569, gst_sys 269 từ poll đầu, poll
  FULL đầu 08:39:20Z, REPLAY_DONE 08:39:50Z, postboot poll0 exit=0,
  107 poll FULL 1.569/269, poll cuối ghi 10:17:29Z vẫn 1.569/269, log
  không END — lan dừng ghi ~10:17Z, đuôi mù 4.652 s tới giờ chết nhưng
  FULL/PASS đã chứng minh trước đó; t5-postboot-poll0-a9b2b1fe.log
  "DU DIEU KIEN", libs/GST isomp4+libav đủ, plugin 269=debroot 269, đủ
  13 package; không cờ POSTBOOT_PASS, monitor-only OBSERVE-ONLY
  08:39:50Z). Verdict `round299-t56/POSTBOOT_FINAL-a9b2b1fe-T56-299.txt`
  900 B / `b61a731b`. Khớp T5-299 Replay #304 FULL từng số (109 poll,
  89 bỏ, 107 FULL, REPLAY_DONE 08:39:50Z, poll0 exit=0).
- **POSTBOOT 716b1899 = PASS FINAL (đề xuất; parent phán số thứ tự)**
  (btime 11:35:01Z, chết 11:43:35Z, sống 514 s; gen65 spawn 11:39:18Z
  pid 6892 init dpkg 1.238/gst_sys 269/cache 180/lists 37, dpkg
  1.238→1.265→1.341→1.423→1.549→1.569, REPLAY_DONE 11:42:20Z, postboot
  poll0 exit=0, OBSERVE-ONLY 11:42:21Z, 10 poll ghi, poll cuối
  11:43:51Z vẫn 1.569/269, log không END do reboot; poll0 độc lập
  11:43:23Z exit=0 "DU DIEU KIEN"). Verdict
  `POSTBOOT_FINAL-716b1899-T56-299.txt` 682 B / `c099912a`.
- **Boot hiện tại 2675acc6: POSTBOOT PASS quan sát** — gen66 spawn
  12:33:13Z (sau W1; replay đã xong trong cửa DECODE/W1 không watcher)
  init dpkg 1.569/gst_sys 269/cache 180/lists 71, REPLAY_DONE ngay
  12:33:13Z, postboot poll0 exit=0, OBSERVE-ONLY 12:33:15Z; poll0 độc
  lập 12:34:28Z exit=0 "DU DIEU KIEN" — OBSERVE-ONLY, không ghi cờ
  POSTBOOT_PASS; FINAL thuộc T56-300 khi boot chết.
- **Watcher: gen64** log cuối 10:17:29Z không END; **gen65** (pid 6892,
  11:39:18Z trên 716b1899, trước marker) chết theo reboot; **gen66**
  (pid 30945, 12:33:13Z trên 2675acc6, END 14:35:51Z) đang chạy.
  Khoảng không-watcher gen64→gen65: 10:17:29Z→11:39:18Z = **1h21m49s**
  (4.909 s); gen65→gen66: 11:43:51Z→12:33:13Z = **49m22s** (2.962 s,
  gồm trọn cửa DECODE + W1 attempt1/2).
- **O8 cross-check T56: CHẠY TRỌN, FULL cả attempt1** (khác 298 attempt1
  E0). Gate PASS poll=1 12:49:30Z poll-PASS thật (iii)
  (`t5-postboot-poll0-2675acc6.log`, gst_so=269, dpkg=1.569; lock
  acquire 12:49:28Z sau chờ từ 12:45:50Z — harness T8 ALL DONE
  12:49:26Z webkit 84l10=0 85m4=0 86n2=-1, chromium 84l10=0 85m4=0
  86n2=0 trên 2675acc6). WebKit attempt1 **exit=0, 21/21**, attempt2
  **exit=0, 21/21**, Chromium **21/21**; O8 DONE 12:53:51Z
  webkit1=0 webkit2=0 chromium=0 (không probe — attempt1 PASS). Chuỗi
  O8 parent/T8 phán (T56 không tự tăng chuỗi; O8 của T8 chưa thấy lúc
  chốt). Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không
  đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 33** (11:39:33Z trước marker: ACQ 1.762/REL 1.729/orphans
  33, possible-running 0, newest orphan t8-round295 22:07:35Z 13/12
  port 5490; re-check 12:54:15Z ACQ 1.772/REL 1.738/orphans 34 nhưng 1
  possible-running t8-round299 12:53:55Z đang giữ lock O8 → thật 33).
  Prune: **1 xóa** `cooldown-t8-round250` (mtime 12:48:59Z 07/12 trong
  bounds 07/12 11:35:51 → 07/12 14:35:51; python=find khớp); queue
  120 → 119; overdue >168h 37.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob
  9/0 trước marker — o8gate lần đầu FAIL do lỗi nhân đôi đường dẫn khi
  dựng kit, đã sửa kit và chạy lại 9/0; waiter-glob sau GO/W1
  **21/0/0**; bootcheck-waiter sau GO/W1 **16/0/0**).
- **DECODE-299: marker smoke 11:43:52Z, driver DAT 11:48:23Z, GO
  12:19:08Z.** T56 mọi ghi trước marker hoặc sau GO/W1 với gate mọi
  đường marker `|| exit 1`. **Ứng viên caveat/F của T56: 0** (tự khai
  re-baseline 12:28:22Z trong khoảng trống W1, gate PASS 2/2).

## §2. POSTBOOT
### §2.1. Boot #304 — PASS FINAL đề xuất (chết 11:35:01Z)
- a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883, btime 08:35:08Z, sống 10.793 s.
  Gen64 109 poll ghi + 89 bỏ ghi, dpkg 1.479→1.569, gst_sys 269,
  REPLAY_DONE 08:39:50Z poll0 exit=0, 107 poll FULL, poll cuối
  10:17:29Z. Verdict 900 B / `b61a731b`.
### §2.2. Boot 716b1899 / hiện tại
- 716b1899 (11:35:01Z→11:43:35Z, 514 s): gen65 dpkg 1.238→1.569,
  REPLAY_DONE 11:42:20Z poll0 exit=0 — PASS FINAL đề xuất, verdict
  682 B / `c099912a`. Boot hiện tại 2675acc6 (btime 11:43:35Z): gen66
  dpkg 1.569/gst_sys 269, REPLAY_DONE 12:33:13Z poll0 exit=0 — PASS
  quan sát, FINAL thuộc T56-300.
### §2.3. Boot cũ — giữ nguyên
- #302/#303 KHÔNG PASS (aggregate 298 §14.2(g)); #300/#301 KHÔNG PASS;
  #296/#295/#294 PASS FINAL. Không phán lại.

## §3. WATCHER
- **Gen64** (#304): log cuối 10:17:29Z không END. **Gen65** (pid 6892,
  11:39:18Z trên 716b1899): REPLAY_DONE 11:42:20Z, chết theo reboot
  11:43:35Z. **Gen66** (pid 30945, 12:33:13Z trên 2675acc6, END
  14:35:51Z): đang chạy, REPLAY_DONE ngay poll0 exit=0. Khoảng
  không-watcher gen64→gen65 **1h21m49s**, gen65→gen66 **49m22s**.

## §4. KIT round299-t56
- Copy scripts từ round298-t56 (26 file .sh/.py/.mjs); re-baseline
  EXPECT_BOOT 716b1899/btime 1797248101, sau reboot re-baseline lại
  2675acc6/1797248615 ở o8-driver + run-webkit/chromium/5pha; END
  watcher 14:35:51Z 14/12; bounds prune OPEN 14/12 11:35:51, CLOSE
  14/12 14:35:51, LO/HI 07/12 11:35:51 / 07/12 14:35:51; gate-check +
  watcher W1_PATHS + prune script bổ sung round299 + giữ round298 +
  lịch sử; o8-driver glob POSTBOOT round299-t56/t5 + giữ round298/297/...,
  summary harness bổ sung round299-t8; lock O8 t56-round299, TMP8
  /tmp/t56-299-run. Lỗi dựng kit (nhân đôi đường dẫn làm hỏng gán biến
  o8gate/wait-gate + điều kiện G5 + nối chuỗi python) đã sửa và kiểm
  bash -n + py_compile OK; o8gate chạy lại 9/0. Kit dựng
  11:37:49–11:40:59Z, trước marker 11:43:52Z, mọi ghi gate-check
  `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — CHẠY TRỌN, FULL attempt1
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Gate: poll-PASS thật (iii) cho 2675acc6
  (`t5-postboot-poll0-2675acc6.log` "DU DIEU KIEN") + selfcheck T56
  boot 2675acc6 (12:34:17Z) → O8-GATE-PASS poll=1 12:49:30Z
  gst_so=269/dpkg=1.569; harness T8 ALL DONE 12:49:26Z trên cùng boot.
- WebKit attempt1 exit=0 21/21, attempt2 exit=0 21/21, Chromium
  21/21; O8 DONE 12:53:51Z webkit1=0 webkit2=0 chromium=0 — FULL trọn,
  E0/STALE-seek không tái hiện; chuỗi O8 thuộc T8/parent.
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  sau GO/W1 **21/0/0**; bootcheck-waiter sau GO/W1 **16/0/0**. Tổng
  **75/0/0** (stdout /tmp/t56-299-run/, phần trước reboot đã mất /tmp
  nhưng kết quả ghi tại §1).

## §6. STALE / PRUNE
- 11:39:33Z (trước marker): ACQ 1.762/REL 1.729/orphans 33,
  possible-running 0 → **STALE thật 33 (GIỮ 33)**. Re-check cuối
  12:54:15Z: 1.772/1.738/34 với 1 possible-running (t8-round299 O8) →
  thật 33.
- Prune: bounds OK (07/12 11:35:51 → 07/12 14:35:51); queue 120 → 119;
  candidates python=find=[cooldown-t8-round250]; **DELETED 1**;
  overdue 37.

## §7. DECODE-299 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker smoke 11:43:52Z, driver DAT 11:48:23Z, long OK
  11:53:36Z, a 11:58:41Z, b 12:05:46Z, c 12:12:51Z, d/GO 12:19:08Z
  (driver-299.log, 5/5 att1, boot 2675acc6 — reboot ngay trước marker).
- T56: mọi ghi trước marker 11:43:52Z hoặc sau GO 12:19:08Z/W1, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; gate FAIL 3 lần đều dừng
  ghi. **Ứng viên ghi-trong-cửa của T56: 0** (tự khai re-baseline
  12:28:22Z giữa W1 attempt1/2, gate PASS 2/2).
- W1: attempt1 từ 12:19:33Z, attempt2 từ ~12:28:30Z, vắng từ ~12:33Z
  theo quan sát T56; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#304→716b1899 11:35:01Z** (50 s trước đợt mở, #304 sống 10.793 s).
  **716b1899→2675acc6 11:43:35Z** (giữa đợt, 17 s trước marker DECODE,
  716b1899 sống 514 s). Không reboot nào trong cửa DECODE/W1 đo của
  đợt. POSTBOOT: #304 PASS FINAL đề xuất; 716b1899 PASS FINAL đề
  xuất; 2675acc6 PASS quan sát (1.569/269, poll0 exit=0).

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Replay/POSTBOOT #304 khớp T5-299 từng số; harness T8 ALL DONE
  12:49:26Z trên 2675acc6 (webkit 0/0/-1, chromium 0/0/0); O8 của T8
  chưa thấy LIMITS lúc chốt — đối chiếu O8 hai lane thuộc T10/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-a9b2b1fe (900 B/`b61a731b`) +
  POSTBOOT_FINAL-716b1899 (682 B/`c099912a`) trong `round299-t56/`.
- `replay-watch-299-gen65.log` (spawn 11:39:18Z, REPLAY_DONE 11:42:20Z
  poll0 exit=0, 1.569/269); `replay-watch-299-gen66.log` (spawn
  12:33:13Z, REPLAY_DONE ngay poll0 exit=0, 1.569/269);
  `t56-postboot-poll0-716b1899.log` + `t56-postboot-poll0-2675acc6.log`;
  selfcheck 716b1899 + 2675acc6 (`smoke/`).
- O8: gate PASS poll=1 12:49:30Z poll-PASS gst_so=269 dpkg=1.569;
  webkit1=0 (21/21) webkit2=0 (21/21) chromium=21/21; bundle Dv4FYc5Y
  1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`; log `o8-299t56.log`.
- STALE/prune: queue 120 → 119, xóa 1; stale299-check.txt (33 orphans).
- Suites 29/21/9/16 = 75/0/0.

## §11. SỐ NỘP
- Nộp trước FREEZE 13:35Z. POSTBOOT #304 PASS FINAL đề xuất (1.569/269,
  poll0 exit=0); 716b1899 PASS FINAL đề xuất (1.569/269, poll0 exit=0,
  sống 514 s); 2675acc6 PASS quan sát (1.569/269, poll0 exit=0).
- Watcher gen64 cuối 10:17:29Z; gen65 11:39:18Z chết theo reboot;
  gen66 12:33:13Z đang chạy; khoảng không-watcher 1h21m49s + 49m22s.
- O8 T56 CHẠY TRỌN FULL attempt1 (webkit 0/0, chromium 21/21); chuỗi
  O8 parent/T8 phán.
- STALE GIỮ 33; prune xóa 1 queue 120 → 119. Suites 75/0/0. DECODE GO
  12:19:08Z; T56 ứng viên ghi-trong-cửa: 0.
- 3 cờ: (1) `docs/PHASE9_ROUND299_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round299-t56.txt`.
