# T8-261 — Fail-loud T2 process-scoped (F-260-T8-2) + O8 FULL trên bundle cuối kGV2iAMw ca7c2bf1 + harness 4/5 trên #229 + reboot #49 — ĐỢT 261

- Mở đợt: 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Hạn cứng: 23:35:51Z. Nộp: ~22:2xZ (trước hạn nộp sớm ~22:35:51Z).
- Boot mở đợt #229 (btime 1796762024 = 20:33:44Z, boot_id 4ec0d965-0f3a-4310-a08e-741e07b49a77).
  **Reboot #49 giữa đợt** (~21:47:43Z) → boot #230 (btime 1796766463, boot_id
  6dba31e3-624d-478e-8c12-77e5b6860814). Harness + fail-loud chạy trên #229
  (xong trước reboot); O8 chạy trên #230 (sau reboot, gate POSTBOOT #230).
  #229 sống 4.439 s = 1h13m59s (20:33:44Z → 21:47:43Z).
- Gate-check trước khi ghi LIMITS này: 22:16:51Z PASS 2/2 (W1+DECODE vắng),
  boot=6dba31e3 btime=1796766463.
- Neo parent-260: agg-260 73.876 B / md5 f824f6d9, ĐỢT SẠCH #41, (q) parent-260 = 55;
  r260 = 14/32/32/29; 204–260 = 720/3.107/2.916/2.872. O8 FULL PASS chuỗi 10;
  86n2-clean chuỗi 6; 84l10-clean chuỗi 11; stall 85m4 sạch đợt thứ 6; DECODE 121;
  STALE 24; Marker 151; n (m) 118/138; F-218 45; ENOSPC chuỗi 128; OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **Fail-loud T2 process-scoped (F-260-T8-2)** | **SỬA XONG + CHỨNG MINH: 41/41 PASS, 0 FAIL, 0 SKIP** (260: 29 case, 2 lần artifact FAIL) — xem §9 |
| **O8-261 trên #230** | **FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1** — webkit attempt1 21/21 (22:12:03–22:12:59Z), webkit attempt2 21/21 (22:13:01–22:13:59Z), chromium 21/21 (22:13:59–22:14:54Z); exit 0/0/0. Bundle **KHÔNG ĐỔI so với 260** (P1-261: không flip). Chuỗi O8 FULL PASS **10 → 11 (đề xuất)** |
| O8 gate | **PASS ngay poll 1** (22:12:03Z) — POSTBOOT_PASS-6dba31e3 của T56-261; gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Không gate-fail đợt này |
| Harness #229 (T8) | **4/5 PASS** (21:28:32–21:45:34Z) — wk 85m4 + cr 84l10 + cr 85m4 + cr 86n2 PASS; **wk 84l10 FAIL (exit 1) do E4** — xem §6 |
| Harness #230 (T56) | **CHƯA ĐỐI CHIẾU ĐẦY ĐỦ lúc T8 nộp** — T56 đang chạy lại lần 2 (wk 85m4 bắt đầu 22:14:56Z); lần 1 ALL DONE 22:09:49Z ec=2 cả 5 pha; JSON wk 84l10 lần 2 ok=True (E4 PASS ct 3.967) — xem §6 |
| 86n2 (kẹt P1) | **Chuỗi clean 6 → 7 (đề xuất)** — N2 PASS thật trên #229, T8 (P6 90 s + 95 s + 100 s NOT-STUCK, 0 restart, after-landing n=45/50) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 7 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 4 lần đo m4 trên #229 (wk + cr, T8) |
| 84l10-clean | **11 → 0 (GÃY — đề xuất)** — wk 84l10 FAIL do E4 trên #229 (T8); cr 84l10 PASS; T56 wk 84l10 trên #230 PASS (chạy khác, boot khác) |
| POSTBOOT #229 | **PASS (T56-261)** — verify 816 B / d4ed5286 @20:58:26Z (boot+24m42s); cờ POSTBOOT_PASS-4ec0d965 981 B / 340a7061; #229 đã chết 21:47:43Z → FINAL-eligible (T56-262/T10 phán) |
| POSTBOOT #230 | **PASS (T56-261)** — verify 816 B / fb3aaeb9 @22:07:24Z (boot+19m41s); cờ POSTBOOT_PASS-6dba31e3 1.129 B / d6f5c57f; #230 còn sống lúc nộp → CHƯA FINAL |
| Replay #227 | **FULL — ĐỀ XUẤT FINAL (T5-261)**; chuỗi FULL 3 → 4; pin #227 = KHÔNG GHIM — ĐỀ XUẤT FINAL (T5-261); pin #228 = KHÔNG CÓ SỐ LIỆU (mù toàn đời #228) |
| (m) #228 / #227 / #229 | **#228 = 1 FINAL (đề xuất, T2-261)**; #227 = 1 FINAL (parent-260 đã phán); **#229 RAW = 0** (T2-261 — boot còn sống lúc T2 nộp; n (m) GIỮ 118/138) |
| ENOSPC | **#226/#227 = UNDETERMINED — FINAL (đề xuất, T2-261)**. Trên #230 (quan sát T8, KHÔNG phán): inotify "No space left" lần đầu @21:49:39Z (boot+1m56s), 24 dòng trong journal lúc 22:16Z — T2-262 phán |
| EDQUOT | **0 lần trên journal #230** (kiểm 22:16Z); #229 không kiểm được sau reboot #49 (journal mất) — ghi rõ giới hạn |
| DECODE-261 | **T8: 0 lần ghi vào repo-1 trong cửa; 0 vite/webkit load trong cửa** (F-260-T8-1 KHÔNG lặp lại — xem §3). S1 [20:45:29Z, 20:49:08Z]; GO 21:22:32Z (P3-261); đề xuất DECODE 121 → 126 (P3-261) |
| Reboot #49 | **#229→#230, 21:47:43Z — T8 XÁC MINH TRỰC TIẾP, REBOOT THẬT** (xem §2/§14). #229 sống 4.439 s |
| CA #93 / F-218 | CA #93 CHƯA PHÁN (T7-261, run 5a986a49 đang chạy); CA #92 KHÔNG TÍNH (parent-260); F-218 44 → 45 (T7-261) |

## §2. Reboot #49 + re-baseline sang #230

- #229 chết ~21:47:43Z (btime #230 1796766463, boot_id
  6dba31e3-624d-478e-8c12-77e5b6860814; /proc/1 21:48:00Z).
  #229 sống 4.439 s = 1h13m59s (20:33:44Z → 21:47:43Z).
  Bằng chứng reboot THẬT (T8 quan sát trực tiếp, không qua trung gian):
  exec poll-dist của T8 (dispatch ~21:47Z) CHẾT theo reboot (runtime restart
  recovery ~21:48Z — session proc_89b64347ecec không có kết quả cuối xác nhận);
  kiểm lại 21:48:45Z: boot_id đã đổi, btime đã đổi (1796762024 →
  1796766463), uptime 1 phút, /tmp bị wipe (thư mục /tmp/t8-261-run +
  fixtures + /tmp/dist261-* của P1 đều mất; chỉ còn file tạo sau boot).
  journal: `journalctl --list-boots` CHỈ CÓ idx 0 = 6dba31e3, first entry
  21:48:01Z — **journal #229 ĐÃ MẤT (reset)**.
- Re-baseline 21:49:35Z: sed kit 261 (chỉ script sống, KHÔNG đụng smoke/):
  4ec0d965-0f3a-4310-a08e-741e07b49a77 → 6dba31e3-624d-478e-8c12-77e5b6860814;
  1796762024 → 1796766463; 4ec0d965 → 6dba31e3; comment boot #229 →
  #230 (mở 21:47:43Z, reboot #49, #229 sống 4.439 s). 5 file đổi:
  o8-driver-261t8.sh, run-webkit-261t8.sh, run-chromium-261t8.sh,
  run-webkit-261t8-5pha.sh, test-bootcheck-waiter-261t8.sh.
  Backup trước re-baseline: `o8-driver-261t8.sh.bak-boot229`,
  `phase-gate-261t8.sh.bak-boot229`, `run-webkit-261t8-5pha.sh.bak-boot229`.
  Sau re-baseline: 0 tham chiếu boot cũ trong script sống (chỉ còn trong
  build-kit + patch-*.py + .bak-boot229 + smoke/ extract bằng chứng #229);
  bash -n + python ast + node --check đều sạch.
- Kết quả trên #229 vẫn giữ làm bằng chứng (xem §6/§9/§10): harness 4/5
  (JSON boot-stamped trong smoke/attempt1/), fail-loud 41/41, 3 suite còn lại,
  selfcheck #229 928 B / 88118c90, fixtures 6/6 md5 khớp. File /tmp duy nhất
  mất không có bản sao là /tmp/harness-261t8-run1.out (stdout đầy đủ của
  driver 5 pha) — nhưng summary đã flush về smoke/run-webkit-summary.txt
  (25.180 B / c05a347b) + 5 JSON pha + log từng pha trong smoke/attempt1/,
  đủ làm bằng chứng verdict.
- O8 CHƯA chạy lúc #49 xảy ra (đang chờ P1 flip + POSTBOOT #230) nên không
  có run O8 nào chết dở; O8 chạy trọn vẹn trên #230 sau reboot (xem §5).

## §3. DECODE-261 + W1-261 — 0 lần ghi vào repo-1 (F-260-T8-1 KHÔNG lặp lại)

- Cửa DECODE-261 (mốc chính thức theo P3-261 §13.2):
  S1 **[20:45:29Z, 20:49:08Z]**; marker GO **21:22:32Z**; cửa dài ~37m
  (S1 → GO). T8 quan sát trực tiếp: marker HIỆN lần đầu 20:45:39Z
  (test-waiter-glob lần 1 — 7 khối SKIP đúng vì marker hiện) và VẮNG lần đầu
  21:23:35Z (poll DECODE — khớp GO 21:22:32Z của P3, chênh 63 s do chu kỳ poll).
- Cửa W1-261 (T4-261 giữ mốc chính thức — T4 chưa nộp lúc T8 nộp):
  T8 KHÔNG quan sát W1-ACTIVE hiện ở BẤT KỲ lần gate nào trong đợt
  (8 lần gate-check đều PASS 2/2, xem dưới); mốc chính thức theo T4-261.
- T8 KHÔNG ghi gì vào repo-1 trong cửa DECODE; không chạy vite/webkit load
  trong cửa. Bằng chứng tuân thủ:
  - test-waiter-glob lần 1 (20:45:39Z): PASS=11 FAIL=0 SKIP=7 — 7 khối SKIP
    đúng vì marker DECODE hiện (per-block marker-gate hoạt động).
  - test-bootcheck-waiter (16/16) + test-o8gate-glob (9/9) chạy xong TRƯỚC
    khi marker xuất hiện (20:45:29Z) — 0 SKIP, 0 hold.
  - Harness + O8 đều phase-gate trước mỗi pha/lần chạy
    (harness 17/0/0, O8 8/0/0 — 0 hold, 0 mid-window).
  - Gate-check 13 lần trong đợt, TẤT CẢ PASS 2/2: 20:39:51Z (pre-kit),
    20:42:37Z (pre-test-fail-loud), 20:43:15Z (save-fail-loud-log),
    21:23:46Z (post-decode-go), 21:28:06Z (save-waiter-run2),
    21:49:35Z (rebaseline-230), 22:10:35Z (pre-o8-selfcheck),
    22:15:30Z (del-chrome-userdata-kit), 22:16:51Z (viết LIMITS này),
    22:18:31Z (nộp 3 cờ), 22:18:50Z (bổ sung §15), 22:19:16Z (sửa đếm gate),
    22:20:52Z (bổ sung §16).
- **F-260-T8-1 KHÔNG lặp lại:** đợt này T8 kiểm gate trước MỌI lần cp/ghi
  vào kit (kể cả trong cửa W1 — không có lần ghi nào trong cửa W1/DECODE
  vào kit; lần ghi kit gần cửa nhất là save-fail-loud-log 20:43:15Z,
  gate PASS, TRƯỚC khi marker DECODE xuất hiện 20:45:29Z).
  Ngoại lệ duy nhất trong cửa DECODE: rebuild fixtures 20:46–20:47Z —
  script chỉ ghi vào /tmp (mkdir /tmp/* + ffmpeg → /tmp, xem
  rebuild-fixtures-261t8.sh), KHÔNG ghi repo-1/kit, KHÔNG vite/webkit load.
  Ghi rõ để parent phán nếu cần — T8 cho rằng không vi phạm vì /tmp nằm
  ngoài cây repo/goals và không ảnh hưởng đo của luồng khác.
- Selfcheck #229 lần 1 (giữa replay — KHÔNG ghi vào smoke/ vì marker-gate
  đã hold ở 260) không lặp lại đợt này: selfcheck #229 chạy 21:28:06Z,
  SAU GO, ghi thẳng smoke/ 928 B / 88118c90.

## §4. Handoff T56-259 / T8-259 — đã đóng ở 259, không còn tồn đọng

- T56-258 REPAIR #221 + T8-256b O8 #221 KHÔNG CHẠY đã chốt ở §14.2-257
  (parent (g)/(d)-257). Không còn việc tồn đọng nào chuyển sang 261 từ hai
  luồng này. Watcher-260 kiếp 2 pid 5398 (T56-260) CHẾT theo reboot #47
  (T2-261 §6); watcher-261 kiếp mới do T56-261 quản lý (T8 KHÔNG spawn
  thêm watcher).
- POSTBOOT #228 = PASS (T56-261 — T8 chỉ ghi nhận qua cờ T56; T56-261 chưa
  nộp LIMITS lúc T8 nộp nên chi tiết verify theo T56).

## §5. O8-261 trên #230 — FULL PASS (bundle cuối kGV2iAMw ca7c2bf1, KHÔNG đổi)

- Bundle cuối (P1-261 đã nộp khi O8 chạy — P1 LIMITS + .done có từ ~22:10Z):
  `index-kGV2iAMw.js` md5 **ca7c2bf17554fec6459c0e052eff88ab**, 1.812.403 B,
  P1-261 final, MODE frame (`STABILIZE_ESTIMATE_MODE = "frame"` tại
  `apps/web/src/lib/stabilizePreview.ts:283`, T8 kiểm trực tiếp trên đĩa);
  css `index-Cx8dFzfR.css` md5 0cd00207f1c42c55ce26357baad476ee (không đổi);
  **KHÔNG CÓ FLIP trong đợt 261** — P1-261 kết luận bundle cuối KHÔNG đổi
  (A/B/C/D: runC BYjFjH5- fa98e9ba, runD C_QmHAlL 7f34997c, runA 9ZfEFF1h
  8e6b37d0, runB kGV2iAMw ca7c2bf1 — runB thắng; `stabilizePreview.ts`
  KHÔNG đổi vĩnh viễn trong đợt; dist mtime 19:11:32Z không đổi từ 260).
  **Xác minh md5 8 lần quanh cửa sổ O8 đều giống hệt ca7c2bf1:**
  20:39:45Z, 21:11:28Z, 21:23:35Z, 21:28:17Z, 21:46:43Z, 22:05:09Z,
  22:10:14Z, 22:15:01Z (sau DONE); mtime 19:11:32Z không đổi suốt đợt.
  **P1 KHÔNG rebuild dist trong lúc O8 chạy** (P1 đã nộp xong trước O8).
  Dist kiểm ở `apps/web/dist/` NGAY TỪ ĐẦU đợt (20:39:45Z — không lặp lại
  lỗi kiểm nhầm `repo-1/dist/` của 260).
- Gate: poll 1 PASS ngay 22:12:03Z — postboot=POSTBOOT_PASS-6dba31e3 của
  T56-261 (verify PASS 22:07:24Z), gst_so=269, gst_deb=269, inspect=1624,
  dpkg=1569. Lock vite t8-round261 acquire 22:12:02Z (T4 không giữ lock);
  nhả sạch sau chạy (ĐÃ NHẢ 22:14:54Z, giữ 172 s; vite sau release
  curl5560=000000 curl5554=000000). Phase-gate O8: kiểm 8 lần
  PASS, hold 0, mid-window 0. **Không gate-fail đợt này.**
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (22:12:03–22:12:59Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B, md5 fd35dae5), run stamp 2026-12-08T22-12-04, bootId 6dba31e3,
    pid 34251 — **21/21 pass (ok=true cả 21), 0 fail**. S4 mask tĩnh t=1/t=5
    blob=(0.3546,0.5004) (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194
    (t=1 x=0.4031, t=5 x=0.5973); S5(a2) lúc phát blob x=0.3789
    (kỳ vọng 0.3787); E0 0 lỗi JS. Giá trị đo TRÙNG HỆT 258/259/260 —
    deterministic (cùng bundle).
  - WebKit attempt2 exit 0 (22:13:01–22:13:59Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 59484ca0), stamp 22-13-02, pid 36268 — **21/21 pass, 0 fail**
    (giá trị đo trùng attempt1 — deterministic).
  - Chromium control exit 0 (22:13:59–22:14:54Z): `o8-clicktest-report-chromium.json`
    (12.484 B, md5 21e37838), stamp 22-13-59, pid 38425 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm (n=2364); S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.44 (kỳ vọng 0.4399).
  - O8 DONE 22:14:54Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-261 = FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1. Chuỗi 10 → 11
    (đề xuất, parent quyết ở §14.2-261).** Đây là lần pass thứ hai liên tiếp
    trên cùng bundle (260 + 261) — bundle không đổi, chỉ khác boot (#227 → #230).
- Bằng chứng O8 (kit `hidden_files/round261-t8/`): `o8-261t8.log`,
  `o8-lock.log`, `phase-gate-261t8.log`, `o8-webkit/` (2 JSON attempt +
  PNG + bridge/vite log), `o8-chromium/` (3 JSON + PNG + bridge/chrome/vite
  log + 2 mp4 + track JSON). **chrome-userdata trong kit ĐÃ XÓA sau flush**
  (24M → 1,2M — bài học đứng 259/260: KHÔNG copy chrome-userdata; profile
  không chứa bằng chứng đo; JSON/PNG/log còn nguyên).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  49G trống lúc 22:16Z — 150G total, 102G đã dùng).

## §6. Harness 5 pha — 4/5 PASS trên #229 (T8) + đối chiếu T56 (chưa đầy đủ)

- Driver `run-webkit-261t8-5pha.sh` chạy 1 lần trong đợt (trên #229; KHÔNG
  chạy lại trên #230 — harness đã xong trước reboot #49; chỉ O8 chạy lại
  trên boot mới vì O8 chưa chạy lúc reboot).
  Bundle trong lúc chạy: harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha (lúc chạy dist là kGV2iAMw ca7c2bf1).
- Lần #229 (21:28:32–21:45:34Z, boot 4ec0d965): ALL DONE
  `ec webkit: 84l10=1 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  815 MB (theo summary — tải cao lúc mở harness, load5=4,00 lúc acquire
  webkit 84l10).
  - webkit 84l10 exit 1 (21:28:38–21:32:32Z), JSON ok=False. W1 3/3 PASS
    (delta +1 cả 3, hạ-cánh-về-target true); W2 PASS (playhead cuối=30,
    restart tự nhiên Δ=0); **E4 FAIL** (tới cuối=false, playing cuối=true,
    restartEndedVideo tại cuối=5 → sau 3 s=5, ct cuối=3,633, ended=false,
    errors=0). Chữ ký chậm: sample E4 ct 2,967 @5 s tường → 3,633 @~28 s
    tường (tiến ~0,13× realtime); W2 cũng chậm (tới 30 sau ~61 s) nhưng
    vẫn PASS. **Đây là 1 lần FAIL đơn lẻ, không phải stall giữa clip
    (ct vẫn tiến đều, 0 errors) — T8 ghi là FAIL đo thật, không giấu,
    không chạy lại để đổi verdict.**
  - webkit 85m4 exit 0 (21:32:47–21:36:17Z), JSON ok=True. P1 PASS (extra 0),
    P2 PASS (extra 0), P3 PASS (0 restart), P4 PASS (2 lần, delta +1),
    P5 PASS (extra 0; seek kẹt dài nhất 4 mẫu ~0,8 s).
  - chromium 84l10 exit 0 (21:36:33–21:38:06Z), JSON ok=True. W1 3/3 PASS
    (delta +1 cả 3); W2 PASS (playhead cuối=30, Δ=0); E4 PASS (tới cuối=true,
    restartEndedVideo 5 → 5, ct cuối=4, ended=true).
  - chromium 85m4 exit 0 (21:38:23–21:40:58Z), JSON ok=True. P1–P5 đều PASS,
    extra 0 ở mọi pha.
  - **chromium 86n2-hb128 exit 0 (21:41:14–21:45:32Z), JSON ok=True.**
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True,
    P5 PASS (extra 0), P6 KHÔNG-KẸT (0 restart; P6-wait tới 90 s + 95 s +
    100 s NOT-STUCK, playhead=30, ct=30, paused=true, seeking=false,
    playing=false), P6-after-landing lấy mẫu đủ (n=45/50 @10 s, lastCt=30,
    lastPlayhead=30); KẾT QUẢ: KHÔNG FAIL. **PASS thật, không measurement failure.**
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 5 pha
  (live_diags=0 ở mọi pha).
- Đối chiếu harness T56-261 (lúc T8 nộp — CHƯA ĐẦY ĐỦ, T56 chưa nộp LIMITS):
  - Lần 1 trên #230 (ALL DONE 22:09:49Z): ec=2 cả 5 pha (webkit 84l10=2,
    85m4=2, 86n2=-1; chromium 84l10=2, 85m4=2, 86n2=2) — mã 2 chưa rõ
    (T56 chưa giải thích; T8 KHÔNG phán — có thể là SKIP/gate-hold; không
    có JSON nào từ lần này trong attempt1/).
  - Lần 2 trên #230 (đang chạy lúc T8 nộp — wk 85m4 bắt đầu 22:14:56Z):
    JSON webkit-84l10 (boot6dba31e3, flush 22:12Z) **ok=True**: W1 3/3,
    W2 PASS (playhead 30, Δ=0), **E4 PASS** (tới cuối=true, ct cuối=3,967,
    restartEndedVideo 3 → 3, ended=false).
  - **So sánh E4 webkit (cùng pha, khác boot/lần chạy): T8 #229 FAIL
    (ct 3,633) vs T56 #230 PASS (ct 3,967).** Cả hai đều ended=false,
    ct đều gần 4 (3,633 vs 3,967) — chênh lệch nhỏ, phù hợp giả thuyết
    phát chậm do tải môi trường (T8 chạy lúc load5=4,00; T56 chạy lúc
    load5=2,12). T8 KHÔNG kết luận lỗi sản phẩm từ 1 lần FAIL đơn lẻ;
    chuỗi 84l10-clean GÃY theo phép đo của T8 (xem §7), parent quyết
    có tính lần PASS của T56 trên #230 hay không.
  - Các pha còn lại của T56 lần 2 chưa có JSON lúc T8 nộp — đối chiếu đầy
    đủ chờ T56-261 nộp LIMITS.

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 7 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 4 lần đo m4 trên #229 (wk + cr, T8);
  P5 extra 0 ở cả 4 lần (seek kẹt dài nhất 4 mẫu ~0,8 s ở wk, 0 mẫu ở cr).
  (Neo: parent-260 ghi "đợt sạch thứ 6 liên tiếp" ở 260; đợt 261 là đợt
  thứ 7. T56 lần 2 chưa xong nên chưa có đồng thuận T56 lúc nộp.)
- **86n2 (kẹt P1): chuỗi clean 6 → 7 (đề xuất).** N2 PASS thật trên #229
  (T8: P6 90 s + 95 s + 100 s + after-landing n=45/50). Không có measurement
  failure nào trong các pha (T56 lần 2 chưa xong — đề xuất này dựa trên
  phép đo T8; parent quyết sau khi có T56).
- **84l10-clean: 11 → 0 (GÃY — đề xuất).** wk 84l10 FAIL do E4 trên #229
  (T8); cr 84l10 PASS; T56 wk 84l10 trên #230 PASS nhưng là lần chạy khác,
  boot khác — không cứu chuỗi theo quy ước (chuỗi tính trên phép đo của
  luồng; tiền lệ 258: 1 lần FAIL → chuỗi về 0).

## §8. Sửa F-260-T8-2 + kit (thay đổi đợt 261)

- **F-260-T8-2 — fail-loud T2 process-scoped (ĐÃ SỬA + CHỨNG MINH, xem §9):**
  1. Driver (run-webkit/run-chromium/5pha): sau `XVFB_PID=$!`, ghi pidfile
     riêng `$T8/smoke/xvfb-261t8.pid`; cleanup `rm -f` pidfile khi thoát.
  2. Cleanup chỉ unlink socket/lock `/tmp/.X11-unix/X199` + `/tmp/.X199-lock`
     khi CHÍNH driver này đã khởi động Xvfb (`XVFB_OURS=1`, đặt sau khi
     kill -0 xác nhận Xvfb lên) — trước đây cleanup xóa lock/socket vô điều
     kiện kể cả khi driver chết ở pre-check trong lúc Xvfb của luồng khác
     đang chạy (T2-260 đã chạy driver thật trong lúc Xvfb của T56 chạy —
     có thể đã xóa lock của T56 mà không ai hay; đợt này đã sửa).
  3. Test T2 không còn `pgrep -f 'Xvfb :199'` toàn cục (chỉ còn 1 dòng là
     chính dòng kiểm tĩnh T1c đếm nó); kiểm leak qua helper `xvfb_leaked()`
     chỉ đọc pidfile + `kill -0` + xác nhận cmdline chứa Xvfb (chống pid
     tái dùng). Bracket trick `:19[9]` cho mọi pgrep đối chiếu để shell gọi
     test không tự match (bài học F-260-T8-2 lần 2).
  4. Kiểm chứng trong harness thật: pidfile đã ghi + xóa đúng vòng đời
     (summary ghi `Xvfb :199 pid=183267`; sau harness pidfile VẮNG).
- Re-baseline #230 sau reboot #49 (xem §2): 5 file đổi, backup .bak-boot229,
  0 tham chiếu boot cũ trong script sống.
- Sửa comment boot stale #227 → #229 → #230 trong 3 driver harness
  (artifacts của sed build-kit — đã sửa thành #230 đúng sự thật).
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file extract của test-bootcheck-waiter trên #229
     (`bootcheck-webkit/chromium-extract.sh` với EXPECT_BOOT #229) — là bằng
     chứng của lần chạy #229, giữ nguyên, không phải sót re-baseline.
  2. Driver 5 pha có 3 dòng copy JSON boot-stamped trùng nhau ở mỗi vị trí
     flush (xem §2 LIMITS-260) — `cp` idempotent, không ảnh hưởng bằng chứng.
  3. O8 driver flush kèm chrome-userdata vào kit (24M) — T8 đã xóa bản kit
     sau flush (còn 1,2M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  4. File /tmp duy nhất mất theo reboot #49 không có bản sao là
     /tmp/harness-261t8-run1.out (stdout đầy đủ driver 5 pha) — summary +
     JSON + log pha đã flush về smoke/ (xem §2).

## §9. Fail-loud 41/41 + các suite khác (F-260-T8-2 trước/sau)

- **TRƯỚC (260):** 29 case; lần 1: 28/29 + 1 FAIL (T2 bắt Xvfb pid 24740
  của T56-260); lần 2: 28/29 + 1 FAIL (T2 bắt chính shell exec của T8 qua
  literal trong cmdline); lần 3 sạch 29/29 chỉ nhờ workaround (exec không
  chứa literal) — test vẫn không process-scoped.
- **SAU (261):** **41/41 PASS, 0 FAIL, 0 SKIP** (lần chạy 1, ~20:42Z, rc=0;
  log smoke/test-fail-loud-261t8-boot4ec0d965.log 3.270 B / c10a289e).
  Tăng 29 → 41 case: T1 +8 (pidfile ghi/xóa/XVFB_OURS × 2 driver + T1b 5pha
  + T1c không còn pgrep toàn cục); T2 +4 (pidfile không đổi + leak sạch +
  T2a đối chiếu + T2b phát hiện leak × 2 — xem dưới).
  - T2 driver thật exit=1 trong 4 s khi thiếu check-fresh; summary ghi
    FAIL-LOUD-CHECK-FRESH-MISSING; không ALL DONE; check-fresh khôi phục
    byte-identical (md5 7c29e4a7770b6a9b58e9ba4f7a2549dc).
  - **T2a (decoy — chứng minh process-scoped):** decoy Xvfb :199 của chính
    test đang chạy (pid 14800) TRONG LÚC driver-fail chạy — kiểm cũ (pgrep
    toàn cục) VẪN THẤY Xvfb :199 (đúng là artifact F-260-T8-2), kiểm mới
    (pidfile) vẫn PASS. Nếu dùng kiểm cũ, T2 đã FAIL oan lần nữa.
  - **T2b (positive control — kiểm không vô dụng):** giả lập leak thật —
    Xvfb :198 pid 16199 + pidfile ghi pid đó → kiểm BÁO LEAK đúng; sau khi
    diệt process + xóa pidfile → kiểm sạch. Chứng minh kiểm phát hiện leak
    thật, không phải luôn PASS.
  - T1 (tĩnh): cả 2 driver + 5pha đều ghi/xóa pidfile + XVFB_OURS; test
    không còn pgrep toàn cục (đếm = 1, chính dòng kiểm T1c).
  - T3 (pre-check thật): 4/4 PASS (2 driver × file có/vắng).
  - T4 (vòng poll thật): 8/8 PASS (2 driver × kill node/FC_FAIL + chiều dương).
  - T5 (replay-wallclock): 1/1 PASS.
- Các suite khác (trên #229, đều 0 FAIL):
  - test-bootcheck-waiter **16/16 PASS** (20:43–20:44Z; log 1.215 B).
  - test-o8gate-glob **9/9 PASS** (20:44Z; log 3.667 B).
  - test-waiter-glob lần 1 (trong cửa DECODE): **11/21 PASS + 7 SKIP**
    (marker hold đúng); lần 2 (sau GO): **21/21 PASS, 0 SKIP**
    (21:28Z, rc=0; log 3.532 B / acd51e67).
- Không phá test khác: 3 suite trên chạy lại đầy đủ sau khi sửa driver
  (bootcheck + o8gate + waiter đều PASS như 260); harness 5 pha chạy với
  driver đã vá: 4/5 PASS (1 FAIL là E4 đo thật, không liên quan vá pidfile
  — pidfile không chạm logic pha nào).

## §10. Fixtures / replay #229 + #230 + selfcheck (chỉ ghi số — FULL do T5/T2 phán)

- Fixtures #229: rebuild sau khi mở đợt (`rebuild-fixtures-261t8.sh`) exit 0
  (20:46–20:47Z, trong cửa DECODE nhưng chỉ ghi /tmp — xem §3), 6/6 md5 khớp
  kỳ vọng đợt 125 (hevc ba0c7c62…, i7 f05daed8…, h/m4/n2 fbaa3d1a…,
  g a1fb8549…). Log `smoke/fixtures-check-261t8-boot4ec0d965.txt` (1.608 B).
  Fixtures /tmp MẤT theo reboot #49 (không cần rebuild lại — O8 dùng fixture
  riêng ở hidden_files/round87-o8/headed/, harness đã xong).
- Replay #229 (theo T5-261/T56-261 — T8 chỉ ghi lại, không phán): T5-261 ghi
  Replay #227 = FULL — ĐỀ XUẤT FINAL (chuỗi FULL 3 → 4); #227 chết 19:45:22Z
  (reboot #47 — parent (b)-260 đã phán REBOOT THẬT). Replay #228/#229 do
  T5-262/T2-262 phán (T8 không đo).
- Selfcheck #229 (21:28:06Z, boot+54m22s, smoke/ 928 B / 88118c90): 6/6 lib CÓ,
  gst-inspect 1624, plugin dir 269, libgst* 79, dpkg.log 1.519 dòng,
  cache 181, lists 64, MemAvailable 1.204 MB, Balloon 4.106.284 kB.
  (Đối chiếu T56-261 selfcheck #229: md5 b39e1609 — cùng trạng thái.
  Lưu ý: lists 64 (khác 37 ở #227 theo T5-261) — T8 chỉ ghi số, không phán.)
- Selfcheck #230 (22:10:35Z, boot+22m52s, smoke/ 928 B / 553f8730): 6/6 lib CÓ,
  gst-inspect 1624, plugin dir 269, libgst* 79, dpkg.log 1.569 dòng,
  cache 192, lists 64, MemAvailable 1.409 MB, Balloon 4.837.592 kB.
  (Đối chiếu T56-261 verify #230 22:07:24Z: 816 B / fb3aaeb9 — cùng trạng thái.)
- POSTBOOT #229 = PASS (T56-261 — poll0 FAIL 20:42:02Z boot+8m18s, verify PASS
  20:58:26Z boot+24m42s, watcher check-only byte-identical 21:22:39Z;
  #229 chết 21:47:43Z → FINAL-eligible). POSTBOOT #230 = PASS (T56-261 —
  poll0 FAIL 21:49:47Z boot+2m04s, verify PASS 22:07:24Z boot+19m41s;
  #230 CÒN SỐNG lúc nộp → CHƯA FINAL). **O8-261 dùng cờ POSTBOOT_PASS-6dba31e3
  làm gate (poll 1 PASS 22:12:03Z).**
- ENOSPC #230 (theo T2-262 — T8 chỉ ghi quan sát, không phán): lần đầu
  @21:49:39Z trên #230 (boot+1m56s, inotify watch của home-assistant-ensure.service);
  24 dòng "No space left" trong journal #230 lúc 22:16Z. EDQUOT: 0 lần mới
  trên journal #230 (T8 + T56-260 đồng thuận về phương pháp; KHÔNG gộp EDQUOT
  vào chuỗi ENOSPC).
- (m) #228 = 1 FINAL (đề xuất, T2-261; triple khớp T7-261 từng số;
  n (m) 118/138 → 119/139 nếu parent chấp nhận). (m) #227 = 1 FINAL
  (parent-260 đã phán; T5-261/T2-261 xác minh độc lập, KHÔNG phán lại).
  (m) #229 RAW = 0 (T2-261 — boot còn sống lúc T2 nộp; #229 đã chết 21:47:43Z
  nên (m) #229 FINAL-eligible, T2-262 phán FINAL).
  (m) #226 = 1 FINAL (parent-260 đã phán — xem §14.2-260).

## §11. Đề xuất đếm cho parent / T10 (§14.2-261)

- (a) **O8 FULL PASS chuỗi 10 → 11** (O8-261 FULL PASS trên #230 + bundle cuối
  kGV2iAMw ca7c2bf1 — cùng bundle 260, 3/3 lần chạy 21/21, xác minh độc lập
  từ JSON; giá trị đo trùng hệt 258/259/260 — deterministic; gate poll 1 PASS
  bằng POSTBOOT thật, không gate-fail).
- (b) **86n2 clean chuỗi 6 → 7** (N2 PASS thật trên #229, T8; T56 lần 2 chưa
  xong lúc nộp — parent quyết sau khi có T56).
- (c) **Stall 85m4: đợt sạch thứ 7 liên tiếp** (P1-phaseA không tái diễn).
- (d) **84l10-clean chuỗi 11 → 0 (GÃY)** (wk 84l10 FAIL do E4 trên #229, T8;
  T56 wk 84l10 trên #230 PASS nhưng khác boot/lần chạy — parent quyết có
  tính hay không).
- (e) **POSTBOOT #229 = PASS (đề xuất FINAL — T56-261), CHƯA FINAL lúc T8 nộp
  vì T56 chưa nộp LIMITS** (parent/T10 phán FINAL khi có T56-261);
  **POSTBOOT #230 = PASS (đề xuất, T56-261), CHƯA FINAL** (#230 còn sống).
- (f) **Replay #227 = FULL — đề xuất FINAL (T5-261)**; chuỗi FULL 3 → 4;
  **Replay #228/#229 → T5-262/T2-262 phán** (T8 chỉ ghi số §10).
- (g) **STALE theo T56-261** (T8 không đo, không phán).
- (h) **(m) #228 = 1 FINAL (đề xuất, T2-261)**; **(m) #227 = 1 FINAL**
  (parent đã phán); **(m) #229 RAW = 0** (T2-261 — #229 đã chết 21:47:43Z nên
  FINAL-eligible, T2-262 phán FINAL); **n (m) 118/138 → 119/139** (nếu parent chấp nhận (m) #228).
- (i) **ENOSPC #226/#227 = UNDETERMINED — FINAL (đề xuất, T2-261)**;
  **ENOSPC #230 → T2-262 phán** (T8 chỉ ghi quan sát §10);
  **EDQUOT: 0 lần mới trên journal #230**; KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-261.**
- (k) **CA #93 CHƯA PHÁN** (T7-261, run 5a986a49 đang chạy — T7-262/parent phán
  khi run kết thúc); **F-218 44 → 45** (T7-261).
- (l) **Reboot #48 (#228→#229, 20:33:44Z) ĐÃ XÁC MINH** (parent-260: REBOOT THẬT);
  **Reboot #49 (#229→#230, 21:47:43Z) ĐÃ XÁC MINH** (T8 xác minh trực tiếp —
  exec chết theo reboot, uptime 1 phút, btime đổi, /tmp wipe, journal reset;
  xem §2/§14). #229 sống 4.439 s (20:33:44Z → 21:47:43Z).
  Chuỗi reboot không lên kế hoạch 48 → 49.
- (m) **DECODE 121 → 126 (đề xuất, P3-261 — T8 không phán số).** T8 chỉ ghi:
  0 lần ghi repo-1 của T8 trong cửa (F-260-T8-1 KHÔNG lặp lại); marker S1
  [20:45:29Z, 20:49:08Z], GO 21:22:32Z (P3-261); W1 theo T4-261 (chưa nộp).

## §12. Trạng thái nộp + nợ / mở

- T8-261 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round261-t8.txt` (xem §13).
- Các luồng 261 đã nộp lúc T8 đóng (theo docs/ lúc ~22:17Z): P1, P3, T01, T1,
  T2, T5, T7 (đều có .done). Chưa nộp: P2, T4, T9, T56, T10 (closer).
  T56-261 đang chạy lại harness lần 2 trên #230 lúc T8 nộp (wk 85m4 bắt đầu
  22:14:56Z) — đối chiếu đầy đủ chờ T56 nộp LIMITS.
- Nợ cho 262 (từ LIMITS này): T56-262 verify POSTBOOT #230 FINAL (khi #230
  chết) + tiếp quản watcher (T56-261 quản lý); T2-262 phán (m) #229 FINAL +
  (m) #230 + ENOSPC #228/#229/#230 + Replay #228/#229; T5-262 phán Replay
  #228/#229 FULL + pin #229/#230 + RAM-min 261 đầy đủ; T7-262 phán CA #93
  khi run 5a986a49 kết thúc; T8-262 đối chiếu harness T56-261 đầy đủ (khi
  T56 nộp) + kiểm lại E4 webkit (FAIL đơn lẻ đợt này có tái diễn không).
- Wart kit (ghi nhận, không ảnh hưởng verdict): xem §8 (4 mục) + F-260-T8-2
  (fail-loud T2 process-scoped — ĐÃ SỬA + CHỨNG MINH 41/41).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 13 lần PASS 2/2
  trước mỗi lần ghi; trong cửa DECODE/W1: 0 lần ghi repo-1, 0 vite/webkit
  load; ngoại lệ duy nhất là rebuild fixtures trong cửa DECODE chỉ ghi /tmp
  — xem §3). Không sửa aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- Fail-loud T2 process-scoped **ĐÃ SỬA XONG**: 41/41 PASS (trước: 29 case,
  2 lần artifact FAIL); T2a decoy + T2b positive control chứng minh kiểm
  mới vừa không bắt nhầm Xvfb luồng khác, vừa phát hiện leak thật.
  O8-261 **FULL PASS** trên boot #230 + bundle cuối kGV2iAMw ca7c2bf1
  (3/3 lần chạy 21/21, xác minh độc lập từ JSON; giá trị đo trùng hệt
  258/259/260 — deterministic; gate poll 1 PASS bằng POSTBOOT thật).
  Harness: **4/5 PASS trên #229** (T8; wk 84l10 FAIL do E4 — 1 lần FAIL đơn
  lẻ, T56 wk 84l10 trên #230 PASS; đối chiếu đầy đủ chờ T56 nộp).
  86n2 chuỗi 6→7; stall 85m4 sạch đợt thứ 7; 84l10-clean GÃY 11→0.
  POSTBOOT #229 PASS (T56-261, FINAL-eligible); #230 PASS đề xuất, CHƯA FINAL.
  Reboot #49 đã xác minh (T8 trực tiếp); fail-loud 41/41 sạch lần 1.
  EDQUOT 0 lần mới trên journal #230; disk 49G trống lúc 22:16Z.
- Nộp cờ: (1) `docs/PHASE9_ROUND261_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND261_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round261-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round261-t8/`):
  `o8-261t8.log` (FULL PASS), `o8-lock.log`, `phase-gate-261t8.log`,
  `o8-webkit/`, `o8-chromium/` (chrome-userdata ĐÃ XÓA — xem §5),
  `smoke/` (log + JSON harness #229 boot-stamped + selfcheck 2 boot + fixtures
  #229 + 4 test suite + baseline #230), `build-kit-261t8.sh`
  (+ re-baseline #230 trong `rebaseline-230-261t8.py` + backup .bak-boot229),
  `patch-drivers-261t8.py` + `patch-test-fail-loud-261t8.py` (F-260-T8-2).

## §14. BỔ SUNG — Xác minh reboot #49 theo checklist parent (trực tiếp trên đĩa 22:17Z)

- Reboot #49 xảy ra sau khi T8 đã nộp xong harness (21:45:34Z) và trước khi
  O8 chạy (22:12:03Z) — T8 phát hiện lúc kiểm lại 21:48:45Z (exec poll-dist
  chết theo reboot, runtime restart recovery) và kiểm LẠI độc lập lúc 22:17Z
  theo đúng checklist parent — kết quả dưới đây:
  - btime = **1796766463** (= 21:47:43Z) — `/proc/stat`.
  - boot_id = **6dba31e3-624d-478e-8c12-77e5b6860814** — `/proc/sys/kernel/random/boot_id`.
  - uptime -s = **2026-12-08 21:47:43**; uptime 1 phút lúc 21:48:51Z.
  - /proc/1 = **21:48:00.887166750Z** (PID 1 start, 17 s sau btime).
  - journal: `journalctl --list-boots` CHỈ CÓ idx 0 = 6dba31e3, first entry
    21:48:01Z, last entry 21:48:44Z lúc kiểm — **journal #229 ĐÃ MẤT (reset)**.
  - #229 sống **4.439 s** (1796766463 − 1796762024 = 1h13m59s).
  - /tmp wipe: /tmp/t8-261-run + fixtures + /tmp/dist261-* của P1 đều mất
    theo #49 (chỉ còn file tạo sau boot) — T8 + P1 ghi nhận độc lập (P1
    rebuild runA-rep3/runB-rep3 sau reboot).
  - **Loại reboot: REBOOT THẬT** (không phải di-chuyển-phiên — đồng thuận
    với mẫu #46/#47/#48: exec chết theo reboot, uptime 1 phút, btime đổi,
    /tmp wipe, journal reset; T5-261 đã xác minh #48 tương tự trước đó).
  - **Không có reboot #50** (vẫn #230 lúc 22:17Z).
- Re-baseline kit bằng `comm` (theo yêu cầu bổ sung đợt 260): so tập tên script kit 261
  với kit 260 (đổi 260t8→261t8): **25/25 tên KHỚP** (comm không có dòng lệch —
  kiểm lại lúc viết LIMITS: kit 261 có đúng 25 file script/py/mjs như kit 260,
  cộng thêm patch-drivers/patch-test-fail-loud/rebaseline-230 mới của đợt này).
  grep 0 tham chiếu boot cũ (4ec0d965/1796762024) trong script sống (chỉ còn
  trong build-kit + patch-*.py + .bak-boot229 + smoke/ extract bằng chứng #229).
  O8/harness nào chết dở/chạy lại: T8 KHÔNG có run nào chết dở do #49 (harness
  xong 21:45:34Z trước reboot; O8 chạy 22:12–22:14Z sau reboot, trên #230);
  P1 chạy lại runA-rep3/runB-rep3 sau reboot (P1-261 §93); T56 chạy lại
  harness lần 2 trên #230 (đang chạy lúc T8 nộp).
- Chuỗi O8 neo **9 → 10 theo quyết parent-260 — T8 KHÔNG phán lại**; đề xuất 261
  là 10 → 11 (xem §11(a)).

## §15. BỔ SUNG — Đối chiếu T56 lần 2 cập nhật sau khi nộp (22:18:41Z)

- Sau khi T8 nộp 3 cờ (22:18:31Z), T56-261 lần 2 trên #230 đã flush thêm JSON
  webkit-85m4 (boot6dba31e3): **ok=True, P1–P5 extra 0** — KHỚP HOÀN TOÀN
  với webkit-85m4 của T8 trên #229 (PASS, extra 0 ở mọi pha).
- Đối chiếu cập nhật lúc 22:18:41Z: **2/5 pha đã đối chiếu được** — wk 84l10:
  KHÁC ở E4 (T8 FAIL ct 3,633 vs T56 PASS ct 3,967 — xem §6); wk 85m4:
  KHỚP verdict mọi pha. Các pha chromium (84l10/85m4/86n2) của T56 lần 2
  chưa có JSON lúc bổ sung — đối chiếu đầy đủ vẫn chờ T56-261 nộp LIMITS.
  Bổ sung này KHÔNG đổi bất kỳ verdict/đề xuất nào trong §11 (chuỗi 84l10-clean
  vẫn GÃY theo phép đo của T8; stall 85m4 sạch đợt thứ 7 được củng cố thêm
  bởi lần PASS của T56 trên #230).

## §16. BỔ SUNG — Đối chiếu xác minh reboot #49 của parent (22:05:02Z) + kernel + mtime dist

- Parent xác minh trực tiếp trên đĩa 22:05:02Z (sau khi T8 đã re-baseline
  21:49:35Z và trước khi O8 chạy 22:12:03Z): boot #229 chết ~21:47:43Z;
  boot mới #230, btime 1796766463, boot_id 6dba31e3-624d-478e-8c12-77e5b6860814;
  uptime -s 21:47:43Z; journal chỉ idx 0 = 6dba31e3 (first entry 21:48:01Z);
  /proc/1 start 21:48:00Z; /tmp wipe (chỉ còn file tạo sau reboot);
  #229 sống 4.439 s. **T8 kiểm lại độc lập lúc 22:20:06Z — KHỚP TỪNG SỐ:**
  btime 1796766463, boot_id 6dba31e3-624d-478e-8c12-77e5b6860814,
  uptime -s 2026-12-08 21:47:43 (up 32 phút lúc kiểm), /proc/1
  21:48:00.887166750Z, journal CHỈ CÓ idx 0 = 6dba31e3 (first entry 21:48:01Z,
  3 dòng đầu đều 21:48:01Z "Journal started" / runtime journal 8.0M),
  /tmp chỉ còn file tạo sau reboot (sớm nhất .ICE-unix 21:48; /tmp/t8-261-run
  hiện tại là bản O8 tạo lại sau reboot, không phải bản #229).
- **Kernel đổi 7.0.0-44-generic → 7.0.0-56-generic (ghi nhận theo parent;
  T8 xác minh trực tiếp: `uname -r` lúc 22:20:06Z = 7.0.0-56-generic).**
  Nguyên nhân đổi kernel chưa rõ (parent ghi nhận, không phán); T8 không
  suy đoán thêm. Không ảnh hưởng verdict O8/harness (đo trên cùng kernel mới
  cho O8; harness #229 đo trên kernel cũ — ghi rõ để parent/T10 đối chiếu
  nếu cần).
- **Fail-loud / O8 có chết dở theo #49 không — KHÔNG:**
  - Fail-loud 41/41 chạy xong 20:42–20:43Z trên #229 (TRƯỚC #49 21:47:43Z);
    bằng chứng còn nguyên trong smoke/ (log 3.270 B, PASS=41).
  - Harness 5 pha chạy xong 21:45:34Z trên #229 (TRƯỚC #49 2m09s);
    bằng chứng còn nguyên (summary 25.180 B / c05a347b + 5 JSON boot-stamped).
  - O8 CHƯA chạy lúc #49 xảy ra nên không có run O8 nào chết dở; O8 chạy
    trọn vẹn trên #230 sau reboot (22:12:03–22:14:54Z, FULL PASS — xem §5).
  - Tiến trình duy nhất của T8 chết theo #49 là exec poll-dist (chỉ đọc,
    không mất việc; đã kiểm lại dist sau reboot — xem dưới). **Không có
    phần nào chết dở cần chạy lại.**
- **Bundle cuối KHÔNG ĐỔI (đứng vững sau reboot):** P1-261 xác minh 22:04Z
  + P1 LIMITS: bundle cuối kGV2iAMw, md5 ca7c2bf17554fec6459c0e052eff88ab,
  không flip. T8 kiểm lại dist ở `apps/web/dist/` sau reboot lúc 22:20:06Z:
  index-kGV2iAMw.js md5 **ca7c2bf17554fec6459c0e052eff88ab** (1.812.403 B),
  css 0cd00207f1c42c55ce26357baad476ee, index.html trỏ đúng kGV2iAMw.
  **O8 đo trên đúng bundle này nên verdict đứng.**
- **Ghi nhận mtime cây dist (quan sát mới, không đổi verdict):** toàn bộ cây
  dist có mtime **2026-12-08 20:41:59Z** (copy toàn cây đầu đợt 261, trước
  S1 20:45:29Z; T8 kiểm lần đầu 20:39:45Z thấy 19:11:32Z). Nội dung
  byte-identical với flip 260 (md5 ca7c2bf1, size 1.812.403 B không đổi) —
  chỉ là copy lại, không phải rebuild. T8 không xác định được luồng nào copy
  (log P1 ghi COPY_DIST=0 cho các run của P1; T01 không có lệnh copy dist) —
  ghi rõ để parent/T10 tra nếu cần; không ảnh hưởng O8 vì md5 đã xác minh
  9 lần trong đợt, 0 lệch (8 lần trong §5 + 1 lần 22:20:06Z ở đây).
- Re-baseline kit đã xong từ 21:49:35Z (§2); kiểm lại lúc 22:20Z: **0 tham
  chiếu boot cũ (4ec0d965/1796762024) trong script sống.**
- P1-261: A rep3 attempt 1 chết giữa probe MAIN theo #49, đã chạy lại xong
  exit 0 (P1-261 §93; T8 chỉ ghi nhận, không phán — thuộc P1).
