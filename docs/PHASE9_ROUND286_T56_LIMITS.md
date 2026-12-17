# PHASE9_ROUND286_T56_LIMITS.md — T56 đợt 286: POSTBOOT / watcher / STALE / O8 / suites

Đợt 286 mở 17:35:51Z 12/12/2026 (00:35:51 +07 13/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Neo đợt 285: aggregate §14.2 (g) POSTBOOT #279/#280 PASS FINAL, #281 CHƯA PASS/STALL,
STALE GIỮ 32; (m) O8 NOT RUN cả hai lane, GIỮ 21; (q) parent-285 = 103, giao T56-286:
POSTBOOT #281 FINAL/STALL + watcher gen 48 + O8 cross-check trọn + STALE.
Đã đọc LIMITS T56-285 + aggregate 285 §12+§14.
Boot hiện tại: btime 17:33:51Z (120 s trước đợt mở), boot_id
`192c7eb0-a3a7-4c87-9c7a-da60deec0860`, kernel 7.0.0-56-generic GIỮ — khả năng
#282/reboot #101 (#281 chết), parent phán số. Tự xác minh trực tiếp.
DECODE-286 (P3): marker 17:43:49Z, driver 17:46:55Z, GO **18:18:44Z** (5/5 OK att1).
W1: KHÔNG MỞ tính tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự
cùng lệnh; suite/O8 stdout ra /tmp, không ghi log vào cây khi marker lên.

## §1. TÓM TẮT
- **POSTBOOT: #281 = FAIL/STALL FINAL** (chết 17:33:51Z, sống 7.042 s; gen 47
  64/64 poll dpkg 2/gst_sys 0, STALL-OBSERVED 15:51:58Z, không REPLAY_DONE/poll0,
  watcher dừng 16:18:31Z, đuôi mù 4.520 s — FAIL trên quan sát; khớp T5-286 Replay
  #281 FAIL/KHÔNG FULL FINAL-trên-quan-sát);
  **#282 (hiện tại) = CHƯA PASS / STALL quan sát** (gen 48 spawn 17:38:17Z init
  dpkg 2/cache 0/lists 3/gst_sys 0; apt-get update pid 826 chạy từ ~17:35Z nhưng
  0 CPU, dpkg vẫn 2/gst_sys 0 qua 71 poll ghi được tới 18:48:50Z; replay chưa
  hoàn tất tính tới lúc chốt). Boot cũ giữ nguyên (§2.3).
- **Watcher: gen 47** dừng ghi 16:18:31Z trên #281 (không END), chết theo reboot
  khả năng #101; **gen 48** (pid 6880, spawn 17:38:17Z trên #282, gate PASS 2/2,
  ps kiểm trước spawn không watcher nào chạy) đang chạy, END 20:35:51Z.
  Khoảng không-watcher (poll ghi được): gen 47 → gen 48:
  16:18:31Z → 17:38:17Z = **1h19m46s** (4.786 s).
- **O8 cross-check: HOÀN TẤT cả hai lane — KHÔNG FULL PASS (WebKit crash cả hai).**
  T8 harness ALL DONE 18:35:58Z (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0);
  T8 O8 DONE 18:38:17Z webkit1=2 webkit2=2 chromium=0 (21/21).
  T56 O8 DONE 18:48:48Z webkit1=2 webkit2=2 chromium=0 (21/21) — khớp T8 từng số.
  WebKit fail cùng dạng cả 4 attempt hai lane: S1 tắt auto-proxy không đo được
  rect checkbox + `page.setInputFiles: Target crashed`. Chuẩn FULL PASS/chuỗi O8
  thuộc T8/parent phán; T56 không phán chuỗi, không claim PASS.
  Bundle dist `index-CipW6z0L.js` 1.863.611 B / md5 `b1be99bd` (đổi từ 81gEgalN
  đợt 285, flip ~17:43Z trước marker); preview.tsx md5 `412344ed` không đổi.
- **STALE: GIỮ 32** (17:38:27Z trước marker: ACQ 1.658/REL 1.626/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282` 06:53:48Z
  port 5560; ACQ/REL cùng +6 so với 285). Prune-149: **0 candidate, 0 xóa**
  (python = find; bounds 05/12 17:35:51 → 05/12 20:35:51; queue 104 → 104;
  overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 sau
  khi sửa danh sách dir thứ hai trong o8-driver (lần đầu 8/1 G5b — hai danh sách
  không đồng nhất do chèn round285 một phía) + waiter-glob 21/0/0 trước marker;
  bootcheck-waiter bị marker cắt 17:44:13Z (11/0/4 SKIP marker-hold), chạy lại
  sau GO: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 18:35:58Z, xem §5.2).
- **DECODE-286: marker 17:43:49Z, driver 17:46:55Z, GO 18:18:44Z (5/5 OK).**
  T56: mọi ghi trước marker hoặc sau GO; bootcheck hoãn sau GO; watcher gen 48
  log bị nuốt trong cửa (70 dòng skipped). **Ứng viên caveat/F của T56: 0**
  (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #281 — FAIL/STALL FINAL (chết 17:33:51Z)
- btime 1797089789 = 15:36:29Z; boot_id `8f7fdd54-5585-4ae5-a80b-2292bd30a20b`;
  sống 7.042 s; kernel GIỮ. Gen 47 spawn 15:46:56Z init dpkg 2/md5 `f0105c1a`/
  cache 0/lists 5/gst_sys 0, apt không chạy; STALL-OBSERVED 15:51:58Z
  (boot_age 929 s, frozen 880 s, MONITOR-ONLY); 64/64 poll dpkg_lines=2/
  gst_sys=0 tới poll cuối 16:18:31Z, không END/REPLAY_DONE/poll0; đuôi mù
  4.520 s tới giờ chết. Khớp T5-286 từng số (Replay #281 FAIL/KHÔNG FULL).
- Verdict: **FAIL/STALL FINAL** (trên quan sát; đuôi mù ghi rõ).
  `round286-t56/POSTBOOT_FINAL-8f7fdd54-T56-286.txt` 835 B / `fcf4b627`.
### §2.2. Boot #282 (hiện tại) — CHƯA PASS, STALL quan sát
- btime 1797096831 = 17:33:51Z; boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`;
  kernel GIỮ. Gen 48 spawn 17:38:17Z init dpkg 2/md5 `f172a5b3`/cache 0/lists 3/
  gst_sys 0; apt-get update pid 826 chạy từ ~17:35Z nhưng 0 CPU tích lũy
  (kiểm 18:20Z: elapsed 44m45s, TIME 0) — replay treo ở bước update;
  log bị nuốt trong cửa DECODE (70 dòng skipped); 71 poll ghi được, mọi poll
  dpkg 2/gst_sys 0/cache 0/lists 3 tới 18:48:50Z. Selfcheck 18:42:55Z:
  lib 0/6, gst-inspect VẮNG, plugin 0, dpkg 2, cache 0, lists 3,
  Balloon 4.987.440 kB. #282 còn sống — FINAL thuộc T56-287.
### §2.3. Boot cũ — giữ nguyên
- #280/#279 PASS FINAL, #278 PASS FINAL, #277/#276 KHÔNG PASS FINAL,
  #275 KHÔNG PASS FINAL, #274/#273 PASS FINAL, #272/#271 PASS FINAL,
  #270 FAIL/STALL FINAL, #269 PASS FINAL, #268 KHÔNG PASS FINAL,
  #267 FAIL/STALL FINAL (aggregate 285 §14.2 (g)). Không phán lại.

## §3. WATCHER
- **Gen 47** (pid 8143, #281): poll cuối 16:18:31Z, không END — dừng giữa đời
  boot, chết theo reboot khả năng #101 17:33:51Z.
- **Gen 48** (pid 6880, spawn 17:38:17Z trên #282, gate PASS 2/2): START
  init_lines=2 cache=0 lists=3 gst_sys=0; W1-SKIP-SUMMARY 70 dòng trong cửa
  DECODE; đang chạy; END 20:35:51Z. Log `round286-t56/replay-watch-286.log`.
- Khoảng không-watcher: gen47→48 **1h19m46s** (4.786 s).

## §4. KIT round286-t56
- Copy scripts từ round285-t56 (chỉ scripts; watcher lấy bản 285b làm nền gen 48);
  re-baseline EXPECT_BOOT #282 ở o8-driver + run-webkit/chromium/5pha; giờ mở
  17:35:51, FREEZE 19:35:51, hạn cứng 20:35:51. Gate-check/phase-gate/marker-gate/
  wait-gate/watcher W1_PATHS bổ sung round286 bên cạnh round285 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round286-t56/t5 + giữ round285-t56/t5 (hai danh
  sách đồng nhất sau khi sửa phía thứ hai — o8gate-glob lần đầu bắt G5b 8/1,
  sửa rồi 9/0); đường summary harness trong o8-driver sửa round284/283-t8 →
  round286-t8 (attempt1 + smoke) sau lần chạy đầu poll postboot=0 (kill, lock
  nhả sạch qua trap, giữ 244 s); header watcher gen 48; waiter deadline 20:35;
  lock O8 t56-round286, TMP8 /tmp/t56-286-run.
  Bounds prune-149: OPEN 12/12 17:35:51, CLOSE 12/12 20:35:51,
  LO/HI 05/12 17:35:51 / 05/12 20:35:51 + find-strings khớp, assert qua
  (LO sửa một lần trước khi chạy prune — chưa xóa gì).
  bash -n + py_compile OK. Kit dựng ~17:38Z, trước marker 17:43:49Z;
  mọi sửa kit đều gate PASS 2/2 trước ghi. Nhãn gate-check in "284T56" (chuỗi
  cứng trong script) nhưng danh sách marker đã là round286/285 — chỉ nhãn.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — HOÀN TẤT, KHÔNG FULL PASS (WebKit crash cả hai lane)
- Bundle: `index-CipW6z0L.js` **1.863.611 B / md5 `b1be99bd`** (đổi từ
  81gEgalN 1.863.861 B đợt 285); preview.tsx `412344ed` không đổi.
- T8: harness ALL DONE 18:35:58Z; O8-GATE PASS 18:36:18Z (harness-6/6-on-boot,
  gst_so=269 debroot, inspect=0, dpkg=2); webkit att1/att2 exit=2, chromium
  21/21; O8 DONE 18:38:17Z webkit1=2 webkit2=2 chromium=0.
- T56: O8-GATE PASS 18:43:08Z (cùng chuẩn harness-6/6-on-boot, summary kit T8,
  gst_so=269, inspect=0, dpkg=2); webkit att1 exit=2 18:43:20Z, S1-probe exit=5,
  att2 exit=2 18:47:40Z, chromium 21/21 exit=0 18:48:47Z;
  **O8 DONE 18:48:48Z webkit1=2 webkit2=2 chromium=0 — khớp T8 từng số.**
- Dạng fail WebKit giống hệt cả 4 attempt: S1 tắt auto-proxy
  `không đo được rect checkbox tự tạo proxy` + `page.setInputFiles: Target
  crashed`. **T56 không claim PASS**; chuỗi O8 thuộc T8/parent phán.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 18:35:58Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (summary round286-t8, trên #282).
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO)
- fail-loud **29/0/0** (17:38Z, trước marker); o8gate-glob lần đầu **8/1**
  (G5b hai danh sách dir không đồng nhất — lỗi kit T56 khi chèn round285 một
  phía), sửa danh sách thứ hai, chạy lại **9/0**; waiter-glob **21/0/0**
  (boot test=192c7eb0, xong 17:42:48Z); bootcheck-waiter chạy 17:43:12Z,
  **marker DECODE lên giữa suite** — marker-hold tự chặn ghi, 11 PASS / 0 FAIL /
  4 SKIP, chỉ in stdout — chạy lại sau GO: **16/0/0** (xong 18:20:24Z).
  Tổng **75/0/0**. Stdout suites ra /tmp (bài học F-277 đã áp).

## §6. STALE / PRUNE-149
- 17:38:27Z (trước marker): ACQ 1.658/REL 1.626/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 GIỮ**.
- Prune-149: bounds OK (05/12 17:35:51 → 05/12 20:35:51); queue 104 → 104;
  candidates 0 (python = find); overdue 36; DELETED 0.

## §7. DECODE-286 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 17:43:49Z, driver 17:46:55Z, long OK 17:52:10Z, a 17:57:42Z,
  b 18:05:01Z, c 18:12:26Z, d/GO **18:18:44Z** (5/5 OK att1, P3-286).
- T56: mọi ghi đều trước marker 17:43:49Z hoặc sau GO 18:18:44Z; bootcheck bị
  marker-hold chặn ghi và chạy lại sau GO; watcher gen 48 log bị nuốt trong cửa
  (70 dòng). **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#101 (khả năng): #281 → #282, 17:33:51Z 12/12** (120 s trước đợt mở;
  #281 sống 7.042 s; boot_id 192c7eb0…; kernel giữ; giết watcher gen 47 vốn
  dừng từ 16:18:31Z). Nhịp #100→#101? 1h57m22s. Nguyên nhân chưa xác minh.
  Không reboot giữa đợt tính tới lúc chốt (boot giữ nguyên qua DECODE + O8).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp** (P1/P3/T01/T1/T2/T5/T7/T9; còn
  P2/P4/T4/T8 chưa thấy cờ lúc chốt — T8 harness/O8 đã xong trên đĩa).
  T8 harness/O8 khớp §5 từng số; T5 Replay #281 FAIL + #281 sống 7.042 s +
  gen 47 dừng 16:18:31Z khớp §2/§3/§8; P3 DECODE/GO + bundle CipW6z0L khớp
  §5.1/§7. Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-8f7fdd54 (835 B/`fcf4b627`) trong `round286-t56/`.
- `replay-watch-286.log` gen 48 (71 poll dpkg 2/gst_sys 0, 70 dòng skipped
  trong cửa DECODE); selfcheck-192c7eb0 lib 0/6 plugin 0 inspect VẮNG.
- O8: T8 DONE 18:38:17Z + T56 DONE 18:48:48Z, cả hai webkit1=2 webkit2=2
  chromium=0 (21/21); `o8-286t56.log` + `o8-lock.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 104 → 104, 0 xóa);
  stale284-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-286-run/; log smoke/ còn trên đĩa).
- Bundle CipW6z0L 1.863.611 B/`b1be99bd`; preview.tsx `412344ed`.

## §11. SỐ NỘP
- Nộp trước FREEZE 19:35Z. POSTBOOT #281 FAIL/STALL FINAL (64 poll dpkg 2/gst 0,
  mù 4.520 s); #282 CHƯA PASS/STALL (apt update treo 0 CPU, dpkg 2/gst_sys 0).
- Watcher gen 47 dừng giữa đời #281; gen 48 đang chạy trên #282;
  khoảng không-watcher 1h19m46s.
- O8 cross-check HOÀN TẤT cả hai lane, KHÔNG FULL PASS (WebKit crash 4/4 attempt
  hai lane, chromium 21/21 cả hai) — không claim PASS.
- STALE GIỮ 32; prune-149 0 xóa queue 104 → 104. Suites 75/0/0.
  DECODE GO 18:18:44Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND286_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round286-t56.txt`.
