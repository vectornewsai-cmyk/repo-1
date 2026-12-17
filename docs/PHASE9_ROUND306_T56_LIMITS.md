# PHASE9_ROUND306_T56_LIMITS.md — T56 đợt 306: POSTBOOT / watcher / STALE / O8

Đợt 306 mở sched 08:35:51Z 15/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. Neo aggregate 305 §14.2(g)(m)(q) + §12 T56-305: T56-306 =
POSTBOOT #315 ac2d010b khi boot đã chết + watcher gen74 + O8
cross-check trọn gate poll-PASS + STALE 35 + tự khai ứng viên đối
chiếu scan P3. **Hai reboot quanh/giữa đợt:** đầu đợt boot
5f6c474f-f653-4572-99e8-cb144952544f (uptime -s 08:35:00Z,
btime 1797323700; #316 1ae901f7 đã chết trước đó); giữa đợt
reboot sang 86e9300e-f19e-49e9-8e88-bf482dca3e82 (uptime -s
09:34:43Z, btime 1797327283) — số thứ tự boot/reboot parent phán.
DECODE-306: smoke marker 08:48:25Z, driver marker 08:53:22Z,
reboot giữa driver, resume marker 09:37:50Z → GO 10:56:50Z
(driver P3: long att2 OK, a att1 OK, b resume-att2 OK, c
resume-att1 OK, d xong ~10:55Z). W1: chưa quan sát cửa nào tính
tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code
giả/mock, không binary trong batch. Mọi ghi chủ động của T56 có
gate-check `gate-check-306t56.sh <label> || exit 1` kiểm mọi
đường marker DECODE/W1 (bổ sung round306-t4/p3 + giữ lịch sử)
trước khi ghi; watcher tự bỏ ghi trong cửa DECODE; O8 chỉ chạy
SAU GO. Chỉ đề xuất, parent FINAL. Nộp sau FREEZE trước hạn cứng
vì GO muộn 10:56:50Z (reboot giữa DECODE + b resume-att1 không
OK): O8 DONE 11:20:17Z, LIMITS ghi ngay sau.

## §1. TÓM TẮT
- **POSTBOOT #315 ac2d010b = PASS FINAL (đề xuất, parent phán
  FINAL)** (poll0 ~05:40Z 15/12 exit=1 CHUA DU, replay hệ thống
  stall dpkg đóng băng 2 dòng, STALL-OBSERVED 05:48:25Z; repair
  sau GO-305 07:06:07Z → exit=0 07:23:59Z dpkg 889/gst_sys 269;
  poll0b 07:24:11Z exit=0 DU DIEU KIEN đủ 13 package; gen73 poll
  giữ 889/269 tới poll cuối ghi được 07:41:35Z, không END; boot
  chết reboot 07:41:17Z sang 1ae901f7 — poll cuối lệch 18 s so
  mốc reboot, ghi trung thực; sống ghi được 05:27:46→07:41:17Z
  = 8.011 s). PASS qua repair, KHÔNG qua replay hệ thống (dpkg
  889 ≠ 1.569 replay đầy đủ). Verdict
  `POSTBOOT_FINAL-ac2d010b-T56-306.txt` 1.313 B / `9d02d488`.
- **POSTBOOT #316 1ae901f7: KHÔNG CÓ bằng chứng PASS — không
  poll0/poll0b, không watcher trên boot này.** Boot sống
  07:41:17Z (btime 1797320477) tới trước 08:35:00Z; T56-305 đã
  đóng, gen73 chết cùng ac2d010b; dấu vết duy nhất kiểm được là
  T8-305 phase-gate/bootcheck trên 1ae901f7 (BOOT-MISMATCH kỳ
  vọng giả). Không đề xuất PASS FINAL cho #316 — parent phán
  trên bằng chứng các lane khác nếu có.
- **Boot 5f6c474f (đầu đợt): POSTBOOT CHUA DU quan sát** — poll0
  08:45:12Z exit=1 (dpkg 2 dòng đóng băng từ 08:37:17Z, gst_sys
  0, thiếu 13 package, apt-get pid 903 đang chạy replay); boot
  chết giữa DECODE trước khi replay xong (dpkg từng đạt 412/
  gst 2 lúc 09:19:57Z quan sát đọc-only). Không PASS.
- **Boot hiện tại 86e9300e: POSTBOOT PASS quan sát qua replay
  đầy đủ** — dpkg 1.569/gst_sys 269/cache 180/lists 37; watcher
  gen74 respawn sau GO REPLAY_DONE 11:05:30Z check-only exit=0,
  OBSERVE-ONLY 11:05:37Z; poll0b T56 11:05:36Z exit=0 DU DIEU
  KIEN đủ 13 package. FINAL thuộc T56-307 khi boot chết.
- **Watcher gen74:** spawn 08:44:58Z pid 5897 trên 5f6c474f
  monitor-only (init dpkg 2/gst 0), bỏ 8 dòng poll trong cửa
  smoke (W1-SKIP-SUMMARY 08:52:31Z), poll cuối ghi được
  08:53:01Z rồi im trong cửa driver + chết cùng boot 5f6c474f,
  không END. Khoảng không-watcher gen73-cuối (07:41:35Z) →
  gen74 spawn (08:44:58Z) = 1h03m23s. **Respawn sau GO**
  11:05:30Z pid 36478 trên 86e9300e (cùng gen74, END 11:35:51Z
  15/12), đang chạy monitor-only, poll hiện 1.569/269. Khoảng
  không-watcher gen74-đầu (08:53:01Z) → respawn (11:05:30Z) =
  2h12m29s (DECODE + reboot).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật (không phải chuẩn F-245).** Gate poll-PASS
  (iii) poll=1 11:09:14Z (file `t5-postboot-poll0-86e9300e.log`,
  gst_so=269 inspect=1624 dpkg=1.569; lock chờ tới 11:09:04Z).
  WebKit **attempt1 exit=0, 21/21** (11:13:54Z), attempt2
  exit=0, 21/21 (11:17:37Z), Chromium **21/21** exit=0
  (11:20:16Z); O8 DONE 11:20:17Z webkit1=0 webkit2=0
  chromium=0; phase-gate kiểm=8 hold=0 mid-window=0. Chuỗi O8
  (305: 7) đề xuất 7 → 8 nếu T8 khớp attempt1 — parent/T8 phán,
  T56 không tự tăng. Bundle `index-Dv4FYc5Y.js` 1.863.604 B /
  md5 `42d07fbf` không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 35** — 08:45:23Z: ACQ 1.838/REL 1.803/orphans
  35, possible-running 0 → thật 35 (orphan mới nhất vẫn
  t56-round302 21:36:26Z 14/12). Prune: **1 xóa**
  (cooldown-t8-round257, mtime 08/12 10:18:46Z trong bounds
  08/12 08:35:51 → 08/12 11:35:51; candidates python=find khớp;
  queue 128 → 127; overdue >168h 37).
- **Suites: KHÔNG CHẠY đợt này** — GO muộn 10:56:50Z + O8 DONE
  11:20:17Z sát hạn cứng 11:35Z; ưu tiên O8 trọn + nộp 3 cờ.
  Ghi trung thực, không suy số suite từ đợt 305.
- **DECODE-306:** smoke marker 08:48:25Z; driver 08:53:22Z →
  reboot giữa driver → resume marker 09:37:50Z → GO 10:56:50Z.
  **Ứng viên tự khai đối chiếu scan P3: 1 file daemon-append** —
  `replay-watch-306-gen74.log` birth 08:44:58Z trước smoke
  marker, watcher bỏ 8 dòng poll trong cửa smoke, ghi
  W1-SKIP-SUMMARY + poll 08:52:31–08:53:01Z ở khe smoke→driver,
  rồi im suốt cửa driver/resume (không ghi), respawn ghi tiếp
  sau GO 11:05:30Z. Mọi ghi chủ động của T56 trước smoke marker
  08:48:25Z (kit/poll0/STALE/prune/verdict 08:42–08:45Z, gate
  PASS ngay trước từng ghi) hoặc sau GO với gate mọi đường
  marker; O8 chỉ sau GO. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #315 ac2d010b PASS FINAL (đề xuất)
- ac2d010b: PASS qua repair (889/269, poll0b exit=0 07:24:11Z),
  replay hệ thống stall — PASS FINAL đề xuất. Verdict 1.313 B /
  `9d02d488`.
### §2.2. #316 1ae901f7 — không bằng chứng PASS
- 1ae901f7: không poll, không watcher; không đề xuất PASS
  FINAL. Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310 PASS
  FINAL, #311 KHÔNG PASS FINAL, #312 PASS FINAL, #313 PASS
  FINAL, #314 PASS FINAL — aggregate 305 §14.2(g)).
### §2.3. 5f6c474f CHUA DU / 86e9300e PASS quan sát
- 5f6c474f: poll0 exit=1, chết giữa DECODE, không PASS.
  86e9300e: replay đầy đủ 1.569/269, poll0b exit=0 11:05:36Z —
  PASS quan sát, FINAL T56-307.

## §3. WATCHER
- **Gen73** (ac2d010b): poll cuối 07:41:35Z, không END.
  **Gen74**: spawn 08:44:58Z pid 5897 trên 5f6c474f, poll cuối
  08:53:01Z, chết cùng boot; respawn 11:05:30Z pid 36478 trên
  86e9300e, đang chạy, END 11:35:51Z 15/12, monitor-only, poll
  hiện 1.569/269. Khoảng không-watcher: gen73→gen74 1h03m23s;
  gen74-đầu→respawn 2h12m29s.

## §4. KIT round306-t56
- Copy scripts từ round305-t56; re-baseline EXPECT_BOOT
  5f6c474f/btime 1797323700 lúc dựng, sau GO re-baseline
  86e9300e/btime 1797327283 (o8-driver + run-webkit/chromium);
  END watcher 11:35:51Z 15/12; bounds prune OPEN 15/12 08:35:51,
  CLOSE 15/12 11:35:51, LO/HI 08/12 08:35:51 / 08/12 11:35:51
  (assert open/close-168h OK); gate/marker bổ sung
  round306-t4/p3 + giữ lịch sử (marker-gate vá thêm 306/305/304
  vì bản copy chỉ tới 303 — tự khai); o8-driver glob POSTBOOT
  bổ sung round306-t56/t5 + giữ lịch sử; lock O8 t56-round306,
  TMP8 /tmp/t56-306-run. Kit dựng 08:42–08:44Z trước smoke
  marker 08:48:25Z; bash -n OK.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) 11:09:14Z** gst_so=269 inspect=1624
  dpkg=1.569; WebKit **attempt1 exit=0 21/21**, attempt2 exit=0
  21/21, Chromium 21/21; O8 DONE 11:20:17Z webkit1=0 webkit2=0
  chromium=0 — FULL trọn attempt1; chuỗi O8 đề xuất 7 → 8 nếu
  T8 khớp attempt1, thuộc T8/parent.
- Suites không chạy (GO muộn + hạn cứng) — xem §1.

## §6. STALE / PRUNE
- 08:45:23Z: ACQ 1.838/REL 1.803/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**.
- Prune: bounds OK; queue 128 → 127; candidates python=find=
  [cooldown-t8-round257]; **DELETED 1**; overdue 37.

## §7. DECODE-306 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Smoke marker 08:48:25Z; driver 08:53:22Z; reboot giữa driver;
  resume marker 09:37:50Z; GO 10:56:50Z. W1: chưa quan sát cửa
  nào tới lúc chốt.
- T56: mọi ghi chủ động trước smoke marker hoặc sau GO, gate
  mọi đường marker `|| exit 1`; O8 sau GO. **Ứng viên tự khai:
  1 file daemon-append** (`replay-watch-306-gen74.log`, birth
  trước marker, ghi summary/poll 08:52:31–08:53:01Z ở khe
  smoke→driver, im trong cửa driver/resume, ghi tiếp sau GO) —
  P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **1ae901f7 (#316) chết trước 08:35:00Z** (boot đầu đợt
  5f6c474f btime 08:35:00Z); **5f6c474f chết giữa DECODE, boot
  mới 86e9300e btime 09:34:43Z**. POSTBOOT: #315 PASS FINAL đề
  xuất (qua repair); #316 không bằng chứng PASS; 5f6c474f CHUA
  DU không PASS; 86e9300e PASS quan sát qua replay đầy đủ
  1.569/269.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- DECODE khung khớp driver P3 trên đĩa (smoke/driver/resume/GO).
  Poll-PASS file t5-postboot-poll0-86e9300e.log (watcher respawn
  check-only) khớp poll0b T56 cùng boot DU DIEU KIEN. Bundle
  không flip qua hai reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-ac2d010b (1.313 B/`9d02d488`) trong
  `round306-t56/`.
- `replay-watch-306-gen74.log` (spawn 5f6c474f + respawn
  86e9300e, bỏ 8 dòng DECODE smoke);
  `t56-postboot-poll0-5f6c474f.log` exit=1,
  `t56-postboot-poll0b-86e9300e.log` exit=0,
  `t5-postboot-poll0-86e9300e.log` exit=0 (poll-PASS O8 gate).
- O8: gate poll-PASS 11:09:14Z gst_so=269 dpkg=1.569; webkit
  attempt1=0 (21/21) attempt2=0 (21/21) chromium=21/21; bundle
  Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`; log
  `o8-driver-out.log`.
- STALE/prune: queue 128 → 127, xóa 1; stale306-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 11:20:17Z sau FREEZE 10:35Z trước hạn cứng 11:35Z
  (GO muộn 10:56:50Z vì reboot giữa DECODE). POSTBOOT #315
  PASS FINAL đề xuất (qua repair 889/269); #316 không bằng
  chứng PASS; 5f6c474f CHUA DU; 86e9300e PASS quan sát qua
  replay đầy đủ 1.569/269.
- Watcher gen74 spawn 08:44:58Z trên 5f6c474f, chết cùng boot,
  respawn 11:05:30Z trên 86e9300e đang chạy; khoảng
  không-watcher 1h03m23s + 2h12m29s.
- O8 T56 CHẠY TRỌN FULL **attempt1** gate **poll-PASS thật**
  (webkit 0/0, chromium 21/21) trên 86e9300e; chuỗi O8 đề xuất
  7 → 8 nếu T8 khớp attempt1, parent/T8 phán.
- STALE GIỮ 35; prune xóa 1 queue 128 → 127. Suites không chạy
  (GO muộn). DECODE GO 10:56:50Z; W1 chưa quan sát tới chốt;
  T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND306_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round306-t56.txt`.
