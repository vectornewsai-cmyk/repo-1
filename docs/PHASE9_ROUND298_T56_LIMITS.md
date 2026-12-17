# PHASE9_ROUND298_T56_LIMITS.md — T56 đợt 298: POSTBOOT / watcher / STALE / O8 / suites

Đợt 298 mở 08:35:51Z 14/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Neo
aggregate 297 §14.2(g)/(q): T56-298 = POSTBOOT #302 FINAL (replay
1.770/119 chưa pass, boot đã chết) + watcher gen kế + O8 cross-check trọn
+ STALE (brief mở rộng thêm #303 + boot hiện tại + STALE seek). Boot mở đợt
a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883 btime 08:35:08Z (43 s trước đợt mở,
khả năng #304/reboot #123; #303 ae1de9bb chết cùng giây đó). Không reboot
trong đợt tới lúc chốt (~09:43Z, kiểm trực tiếp boot_id/btime 1797237308).
DECODE-298: marker smoke 08:41:25Z (hidden_files + repo-1 + /tmp), driver
DAT 08:44:33Z, long OK 08:49:46Z, a 08:57:33Z, b 09:03:50Z, c 09:08:53Z,
d/GO 09:15:27Z (driver-298.log). W1: không thấy marker W1 ở mọi đường
kiểm tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi ghi của T56 có gate-check
`gate-check-298t56.sh <label> || exit 1` kiểm MỌI đường marker DECODE/W1 +
biến thể -MEASURING/-ACTIVE (repo-1, hidden_files, /tmp, repo-1/hidden_files,
round298/297/296/...-t4/p3 + lịch sử) trước khi ghi. Tự khai process
redirect stdout còn sống khi marker lên 08:41:25Z: watcher gen64 (pid 7871,
log tự nuốt trong cửa DECODE/W1, 67 dòng poll bỏ ghi); waiter suite chạy dở
bị marker cắt (17/0/4 SKIP, chạy lại trọn sau GO); không process ghi nào
khác của T56 trong cửa.

## §1. TÓM TẮT
- **POSTBOOT #302 = KHÔNG PASS FINAL (đề xuất, parent phán FINAL)**
  (428fff07, btime 02:34:56Z, chết 07:31:52Z, sống 17.816 s; gen63 116 poll
  ghi + 65 bỏ ghi DECODE, dpkg 2→1.770/gst_sys 0→119/cache 180/lists 37,
  REPLAY_DONE 03:57:54Z ở 1.770/119 nhưng postboot poll0 exit=1 — FAIL GST
  "thiếu isomp4=0 libav=1", thiếu gstreamer1.0-plugins-bad +
  gstreamer1.0-libav; đóng băng 1.770/119 tới poll cuối ghi được
  04:08:27Z, log gen63 không END và không ghi thêm sau đó dù END dự kiến
  05:35:51Z và boot sống tới 07:31:52Z; không poll-PASS/POSTBOOT_PASS ở
  mọi đường round297-t56/t5/t8). Verdict
  `round298-t56/POSTBOOT_FINAL-428fff07-T56-298.txt` 794 B / `dbb2ef60`.
  Khớp T5-298 Replay #302 FAIL/KHÔNG FULL từng số (116 poll, 1.770/119,
  poll0 exit=1, đuôi mù sau 04:08Z).
- **POSTBOOT #303 (ae1de9bb, btime 07:31:52Z, chết 08:35:08Z, sống
  3.796 s) = KHÔNG PASS / KHÔNG QUAN SÁT FINAL-trên-quan-sát (đề xuất):**
  không watcher nào trên boot này (gen63 dừng ghi 04:08:27Z trên #302,
  gen64 spawn 08:38:19Z trên boot hiện tại), 0 poll, không bằng chứng
  dpkg/gst nào trên đĩa (grep ae1de9bb chỉ thấy aggregate 297 + T1/T4
  LIMITS 297 + parent-close); không REPLAY_DONE/poll-PASS/POSTBOOT_PASS.
  Verdict `POSTBOOT_FINAL-ae1de9bb-T56-298.txt` 617 B / `6d8a123a`. Khớp
  T5-298 Replay #303 KHÔNG QUAN SÁT + T01/T2-298 đời #303 3.796 s.
- **Boot hiện tại a9b2b1fe (khả năng #304): POSTBOOT PASS quan sát** —
  gen64 init dpkg 1.479/gst_sys 269/cache 180/lists 39 (08:38:19Z), dpkg
  →1.569, REPLAY_DONE 08:39:50Z, postboot poll0 **exit=0** (libs đủ, GST
  đủ isomp4 + libav, plugin hệ thống 269 = debroot 269, đủ 13 package,
  "KET LUAN: DU DIEU KIEN") — OBSERVE-ONLY, không ghi cờ POSTBOOT_PASS
  (monitor-only); FINAL thuộc T56-299 khi boot chết.
- **Watcher: gen63** log cuối 04:08:27Z không END; **gen64** (pid 7871,
  spawn 08:38:19Z trên a9b2b1fe trước marker, END 11:35:51Z) đang chạy,
  67 dòng bỏ ghi trong DECODE. Khoảng không-watcher gen63→gen64:
  04:08:27Z→08:38:19Z = **4h29m52s** (16.192 s; gồm đuôi #302 + trọn đời
  #303 không watcher).
- **O8 cross-check T56: CHẠY TRỌN, khớp T8 từng số — STALE seek hết.**
  Gate PASS poll=1 09:33:38Z poll-PASS thật (iii)
  (`t5-postboot-poll0-a9b2b1fe.log`, gst_so=269, dpkg=1.569; harness T8
  ALL DONE 5/5 09:33:23Z trên a9b2b1fe trước khi T56 acquire lock — không
  lặp deadlock đợt 297). WebKit attempt1 **exit=1, 20/21** (S1 PASS,
  S4(c)/S5(a)/S5(a2)/S7 PASS hết — 4 fail STALE seek đợt 297 không tái
  hiện; fail duy nhất E0 WebSocket ws://127.0.0.1:5560/ connection
  refused ×3), probe exit=0, attempt2 **exit=0, 21/21**, Chromium
  **21/21**. O8 DONE 09:38:24Z webkit1=1 webkit2=0 chromium=0. T8:
  webkit1=1 20/21 (E0 WebSocket refused y hệt), probe 0, webkit2=0
  21/21, chromium 21/21, O8 DONE 09:42:50Z — hai lane khớp tuyệt đối;
  attempt2 + Chromium FULL cả hai lane, attempt1 chỉ E0 hạ tầng HMR;
  chuỗi O8 parent/T8 phán (T56 đề xuất ghi nhận FULL-trên-attempt2,
  không tự tăng chuỗi). Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 33** (08:39:23Z trước marker: ACQ 1.752/REL 1.719/orphans
  33, possible-running 0, newest orphan t8-round295 22:07:35Z 13/12 port
  5490; re-check 09:29:31Z orphans 34 nhưng 1 possible-running t8-round298
  đang giữ lock → thật 33; re-check cuối 09:43:43Z ACQ 1.759/REL 1.726
  orphans 33, possible-running 0). Prune: **1 xóa** `cooldown-t8-round249`
  (mtime 09:56:57Z 07/12 trong bounds 07/12 08:35:51 → 07/12 11:35:51;
  python=find khớp); queue 119 → 118; overdue >168h 37.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob
  9/0 trước marker; waiter-glob sau GO **21/0/0** — lần dở trong cửa
  17/0/4 SKIP, lần sau GO đầu bị timeout tự đặt 240 s cắt ở W8c (suite
  cần ~248 s do 3 case deadline 60 s), chạy lại timeout 400 trọn 21/0/0;
  bootcheck-waiter sau GO **16/0/0**).
- **DECODE-298: marker smoke 08:41:25Z, driver DAT 08:44:33Z, GO
  09:15:27Z.** T56 mọi ghi trước marker hoặc sau GO với gate mọi đường
  marker `|| exit 1`; watcher gen64 tự nuốt log trong cửa (67 dòng).
  **Ứng viên caveat/F của T56: 0.**

## §2. POSTBOOT
### §2.1. Boot #302 — KHÔNG PASS FINAL đề xuất (chết 07:31:52Z)
- 428fff07-6846-4a84-8cb0-b5ad27c3e683, btime 02:34:56Z, sống 17.816 s.
  Gen63 spawn 02:37:49Z init dpkg 2/gst_sys 0; 116 poll ghi dpkg 2→1.770,
  gst_sys 0→119; REPLAY_DONE 03:57:54Z nhưng postboot poll0 exit=1 (thiếu
  libav + plugins-bad/libav), đóng băng 1.770/119 tới poll cuối 04:08:27Z,
  log không END. Verdict 794 B / `dbb2ef60`.
### §2.2. Boot #303 / hiện tại
- #303 ae1de9bb (07:31:52Z→08:35:08Z, 3.796 s): không watcher, 0 poll,
  không bằng chứng trạng thái — đề xuất KHÔNG PASS/KHÔNG QUAN SÁT. Boot
  hiện tại a9b2b1fe khả năng #304 (btime 08:35:08Z): gen64 dpkg
  1.479→1.569, gst_sys 269, REPLAY_DONE 08:39:50Z postboot exit=0 —
  PASS quan sát, FINAL thuộc T56-299.
### §2.3. Boot cũ — giữ nguyên
- #300/#301 KHÔNG PASS (aggregate 297 §14.2(g)); #297/#298/#299 KHÔNG
  PASS; #296/#295/#294 PASS FINAL. Không phán lại.

## §3. WATCHER
- **Gen63** (#302): log cuối 04:08:27Z không END. **Gen64** (pid 7871,
  08:38:19Z trên a9b2b1fe, trước marker): đang chạy, END 11:35:51Z, 67
  dòng bỏ ghi trong DECODE, REPLAY_DONE 08:39:50Z poll0 exit=0. Khoảng
  không-watcher gen63→gen64 **4h29m52s**.

## §4. KIT round298-t56
- Copy scripts từ round297-t56 (26 file .sh/.py/.mjs); re-baseline
  EXPECT_BOOT a9b2b1fe + btime 1797237308 ở o8-driver + run-webkit/
  chromium/5pha + bootcheck extracts; END watcher 11:35:51Z 14/12; bounds
  prune OPEN 14/12 08:35:51, CLOSE 14/12 11:35:51, LO/HI 07/12 08:35:51 /
  07/12 11:35:51; gate-check + watcher W1_PATHS + prune script bổ sung
  round298 + giữ round297 + lịch sử; o8-driver glob POSTBOOT round298-t56/t5
  + giữ round297/296/..., summary harness bổ sung round298-t8; lock O8
  t56-round298, TMP8 /tmp/t56-298-run. bash -n + py_compile OK. Kit dựng
  08:38:09–08:38:55Z, trước marker 08:41:25Z, mọi ghi gate-check `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — CHẠY TRỌN (khớp T8 từng số)
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Gate: poll-PASS thật (iii) cho a9b2b1fe (`t5-postboot-poll0-a9b2b1fe.log`
  "DU DIEU KIEN") + harness T8 ALL DONE 5/5 09:33:23Z (webkit 84l10=0
  85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0, BOOT-CHECK-OK a9b2b1fe)
  + selfcheck T56 boot a9b2b1fe (09:29:25Z, lib 6/6, plugin dir 269,
  dpkg 1.569) → O8-GATE-PASS poll=1 09:33:38Z gst_so=269/dpkg=1.569.
  T56 chờ harness T8 trọn rồi mới acquire lock (09:33:38Z, wait 0 s) —
  không deadlock như đợt 297.
- WebKit attempt1 exit=1 20/21 (fail duy nhất E0 WebSocket refused ×3;
  S4(c)/S5(a)/S5(a2)/S7 PASS — STALE seek đợt 297 hết), probe exit=0,
  attempt2 exit=0 21/21, Chromium 21/21. T8 cùng kết quả từng số
  (20/21 E0 y hệt, 21/21, 21/21) — chuỗi O8 thuộc T8/parent.
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  sau GO **21/0/0** (lần dở trong cửa 17/0/4 SKIP); bootcheck-waiter sau
  GO **16/0/0**. Tổng **75/0/0** (stdout /tmp/t56-298-run/).

## §6. STALE / PRUNE
- 08:39:23Z (trước marker): ACQ 1.752/REL 1.719/orphans 33,
  possible-running 0 → **STALE thật 33 (GIỮ 33)**. Re-check 09:29:31Z:
  1.757/1.723/34 với 1 possible-running (t8-round298) → thật 33; cuối
  09:43:43Z: 1.759/1.726/33, possible-running 0.
- Prune: bounds OK (07/12 08:35:51 → 07/12 11:35:51); queue 119 → 118;
  candidates python=find=[cooldown-t8-round249]; **DELETED 1**; overdue 37.

## §7. DECODE-298 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker smoke 08:41:25Z (hidden_files + repo-1 + /tmp), driver
  DAT 08:44:33Z, long OK 08:49:46Z, a 08:57:33Z, b 09:03:50Z, c 09:08:53Z,
  d/GO 09:15:27Z (driver-298.log, 5/5 att1).
- T56: mọi ghi trước marker 08:41:25Z hoặc sau GO 09:15:27Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; watcher gen64 tự nuốt log trong
  cửa (67 dòng). **Ứng viên ghi-trong-cửa của T56: 0.**
- W1: không thấy W1-ACTIVE/-MEASURING ở /tmp, repo-1, hidden_files,
  round298-t4 tới lúc chốt ~09:43Z; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#302→#303 07:31:52Z** (aggregate 297, #302 sống 17.816 s). **#303→boot
  hiện tại a9b2b1fe 08:35:08Z**, 43 s trước đợt mở (#303 sống 3.796 s,
  khả năng reboot #123/boot #304). Không reboot trong đợt 298 tới lúc
  chốt. POSTBOOT: #302 KHÔNG PASS FINAL đề xuất; #303 KHÔNG PASS/KHÔNG
  QUAN SÁT đề xuất; a9b2b1fe PASS quan sát (poll0 exit=0, 1.569/269).

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt ~09:43Z)
- **7/12 lane còn lại đã có LIMITS** (T01/T1/T2/T5/T7/T9/P3; P1/P2/P4/T4/T8
  chưa thấy LIMITS, nhưng harness + O8 của T8 đã xong trên đĩa). O8: T56
  (1/0 + 21/21, attempt1 20/21 E0) khớp T8 (1/0 + 21/21, attempt1 20/21
  E0 y hệt); POSTBOOT/Replay #302/#303 khớp T5 từng số; đời #303 khớp
  T01/T2.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-428fff07 (794 B/`dbb2ef60`) +
  POSTBOOT_FINAL-ae1de9bb (617 B/`6d8a123a`) trong `round298-t56/`.
- `replay-watch-298-gen64.log` (spawn 08:38:19Z, 67 dòng bỏ ghi DECODE,
  REPLAY_DONE 08:39:50Z poll0 exit=0, dpkg 1.569/gst_sys 269);
  `t5-postboot-poll0-a9b2b1fe.log`; selfcheck a9b2b1fe (`smoke/`).
- O8: gate PASS poll=1 09:33:38Z poll-PASS gst_so=269 dpkg=1.569;
  webkit1=1 (20/21, E0 ws refused) probe=0 webkit2=0 (21/21)
  chromium=21/21; bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx
  `0160a9e2`; log `o8-298t56.log`.
- STALE/prune: queue 119 → 118, xóa 1; stale298-check.txt (33 orphans).
- Suites 29/21/9/16 = 75/0/0.

## §11. SỐ NỘP
- Nộp trước FREEZE 10:35Z. POSTBOOT #302 KHÔNG PASS FINAL đề xuất (replay
  1.770/119, postboot exit=1); #303 KHÔNG PASS/KHÔNG QUAN SÁT đề xuất (0
  watcher/poll); a9b2b1fe PASS quan sát (1.569/269, poll0 exit=0).
- Watcher gen63 cuối 04:08:27Z; gen64 08:38:19Z đang chạy; khoảng
  không-watcher 4h29m52s.
- O8 T56 CHẠY TRỌN (webkit 1/0, chromium 21/21; STALE seek hết, attempt1
  chỉ E0 ws refused) khớp T8 từng số; chuỗi O8 parent/T8 phán.
- STALE GIỮ 33; prune xóa 1 queue 119 → 118. Suites 75/0/0. DECODE GO
  09:15:27Z; T56 ứng viên ghi-trong-cửa: 0.
- 3 cờ: (1) `docs/PHASE9_ROUND298_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round298-t56.txt`.
