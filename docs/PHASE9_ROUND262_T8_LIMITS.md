# T8-262 — Harness 5/5 trên #232 + O8 FULL trên bundle cuối kGV2iAMw ca7c2bf1 + E4 webkit KHÔNG tái diễn + reboot #51 giữa đợt — ĐỢT 262

- Mở đợt: 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). Hạn cứng: 02:35:51Z. Nộp: ~01:2xZ (trước hạn nộp sớm ~01:35:51Z).
- Boot mở đợt #231 (btime 1796772843 = 23:34:03Z, boot_id d958ab63-1583-47fc-94fe-8807e119545d).
  **Reboot #51 giữa đợt** (~23:54:06Z) → boot #232 (btime 1796774046, boot_id
  f0926429-392a-43d9-b74e-780ad611928a). Harness + O8 chạy trên #232
  (sau re-baseline kit; xem §2). #231 sống 1.203 s = 20m03s (23:34:03Z → 23:54:06Z).
  **T8 KHÔNG phán #51 THẬT/KHÔNG** — chỉ ghi bằng chứng trực tiếp (§2/§14);
  T2-262/T5-262 cũng chỉ ghi nhận, parent quyết (xem §11(l)).
- Gate-check trước khi ghi LIMITS này: 01:19:17Z PASS 2/2 (W1+DECODE vắng),
  boot=f0926429 btime=1796774046.
- Neo parent-261: agg-261 103.059 B / md5 a51f51d0, ĐỢT SẠCH #42, (q) parent-261 = 57;
  r261 = 14/26/26/25; 204–261 = 734/3.133/2.941/2.897. O8 FULL PASS chuỗi 11;
  86n2-clean chuỗi 7; 84l10-clean 0 (GÃY 11 → 0 ở 261); stall 85m4 sạch đợt thứ 7;
  DECODE 127; STALE 24; Marker 152; n (m) 119/140; F-218 46; ENOSPC chuỗi 130;
  OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **Harness #232 (T8)** | **5/5 PASS** (00:44:45–00:59:11Z) — wk 84l10 + wk 85m4 + cr 84l10 + cr 85m4 + cr 86n2 đều exit 0; phase-gate 17/0/0; live_diags=0; WATCHDOG-137 0 — xem §6 |
| **Harness #232 (T56)** | **5/5 PASS** (01:01:36–01:16:38Z) — đối chiếu KHỚP HOÀN TOÀN với T8 trên cả 5 pha (xem §6); phase-gate 17/0/0 |
| **E4 webkit (84l10)** | **KHÔNG tái diễn** — T8 wk 84l10 PASS (ct=4, ended=true, restart 3→3); T56 wk 84l10 PASS (ct=4, ended=true, restart 4→4); 261 FAIL đơn lẻ (ct 3,633) đã khép — xem §6 |
| **O8-262 trên #232** | **FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1** — webkit attempt1 21/21 (01:10:12–01:11:10Z), webkit attempt2 21/21 (01:11:10–01:12:04Z), chromium 21/21 (01:12:04–01:12:55Z); exit 0/0/0. Bundle **KHÔNG ĐỔI so với 260/261** (P1-262: không flip). Chuỗi O8 FULL PASS **11 → 12 (đề xuất)** |
| O8 gate | **PASS ngay poll 1** (01:10:12Z) — POSTBOOT_PASS-f0926429 của T56-262; gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Không gate-fail đợt này |
| 86n2 (kẹt P1) | **Chuỗi clean 7 → 8 (đề xuất)** — N2 PASS thật trên #232, cả T8 lẫn T56 (P6 KHÔNG-KẸT, 0 restart) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 8 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 8 lần đo m4 trên #232 (wk + cr, T8 + T56) |
| 84l10-clean | **0 → 1 (đề xuất — chuỗi mới sau GÃY 261)** — wk 84l10 PASS trên #232, cả T8 (owner) lẫn T56 |
| POSTBOOT #232 | **PASS (T56-262)** — verify + cờ POSTBOOT_PASS-f0926429 1.080 B (00:39:57Z); O8 dùng cờ này làm gate (poll 1 PASS). #232 còn sống lúc nộp → CHƯA FINAL |
| POSTBOOT #230 | **PASS FINAL (T56-262 xác nhận — theo T5-262 trích; chi tiết cờ theo T56-262 LIMITS khi nộp)**; POSTBOOT #231 → T56-262 (poll0 trên #231 FAIL libs/GST — boot tối thiểu, xem §10) |
| Reboot #51 | **#231→#232, 23:54:06Z — T8 GHI BẰNG CHỨNG TRỰC TIẾP, KHÔNG PHÁN** (xem §2/§14). #231 sống 1.203 s |
| DECODE-262 | **T8: 0 lần ghi vào repo-1 trong cửa; 0 vite/webkit load trong cửa** (F-260-T8-1 KHÔNG lặp lại — xem §3). S1 [23:46:08Z, 23:49:23Z]; G1 [23:49:23Z, 23:49:33Z]; D1a [23:49:46Z, 23:54:08Z] (bị #51 ngắt); D1b [23:56:05Z, 00:27:10Z]; GO 00:27:10Z (P3-262) |
| W1-262 | **2 cửa, SẠCH, 0 sự kiện** (T4-262). T8 bị gate BLOCKED 1 lần đúng luật ở W1-1 (00:30:13Z) — không ghi gì |
| (m) #230 / #231 | **#230 = 1 FINAL (đề xuất, T2-262)**; #231 RAW = 1 (T2-262/T5-262 — T2-263 phán FINAL); n (m) 119/140 → 120/141 (nếu parent chấp nhận #230) |
| ENOSPC | **#232: 52 dòng "No space left" trong journal** (lần đầu @23:55:57Z, boot+1m51s — T2-262 phán); **EDQUOT: 0 lần** trên journal #232 |
| CA #94 / F-218 | CA #94 CHƯA PHÁN (T7-262, run 31032eed đang chạy); CA #93 KHÔNG TÍNH (parent-261); F-218 46 (parent-261) |

## §2. Reboot #51 + re-baseline sang #232 (bằng chứng trực tiếp — KHÔNG phán)

- #231 chết ~23:54:06Z (btime #232 1796774046, boot_id
  f0926429-392a-43d9-b74e-780ad611928a; /proc/1 23:54:24.649Z).
  #231 sống 1.203 s = 20m03s (23:34:03Z → 23:54:06Z).
  Bằng chứng T8 quan sát trực tiếp lúc 23:55:27Z (boot+1m21s), kiểm lại 00:30:13Z:
  exec sleep của T8 (dispatch ~23:50Z) CHẾT theo reboot (runtime restart recovery —
  session proc_62f22e9f115e không có kết quả cuối xác nhận; T8 kiểm lại trạng thái
  trực tiếp sau đó — lệnh chờ đó chỉ là chờ, không mất việc);
  kiểm lại: boot_id đã đổi, btime đã đổi (1796772843 → 1796774046),
  uptime 1 phút, /tmp bị wipe (chỉ còn thư mục tạo sau boot: .ICE-unix, .X11-unix,
  .XIM-unix, .font-unix 23:54 + round262-p1 23:55 — P1 đã hoạt động lại trên #232).
  journal: `journalctl --list-boots` CHỈ CÓ idx 0 = f0926429, first entry
  23:54:24Z ("Journal started", runtime journal 8.0M) — **journal #231 ĐÃ MẤT (reset)**.
  /proc/1 start 23:54:24.649Z (+18 s sau btime — cùng mẫu #46/#47/#49: +17 s).
  Kernel KHÔNG đổi: 7.0.0-56-generic (cả #231 lẫn #232).
- Hậu quả trực tiếp với T8: P3 driver-262 chết giữa D1a (log dừng 23:49:46Z,
  marker DECODE stale tới khi P3 chạy lại 23:56:05Z); fixtures /tmp + /tmp/t8-262-run
  + watcher log của T8 MẤT theo wipe (đã rebuild lại sau GO — xem §8);
  selfcheck #231 + fixtures-check #231 còn nguyên trong smoke/ (hidden_files bền qua reboot).
  KHÔNG có run harness/O8 nào chết dở do #51 (harness chưa chạy lúc #51 xảy ra;
  O8 chạy 01:10–01:12Z sau reboot, trên #232).
- Re-baseline 00:37:03Z (gate PASS 00:36:39Z + 00:37:03Z): script
  `rebaseline-232-262t8.py` trong kit; d958ab63-1583-47fc-94fe-8807e119545d →
  f0926429-392a-43d9-b74e-780ad611928a; 1796772843 → 1796774046; d958ab63 →
  f0926429; bootd958ab63 → bootf0926429. 5 file đổi:
  o8-driver-262t8.sh, run-webkit-262t8.sh, run-chromium-262t8.sh,
  run-webkit-262t8-5pha.sh, test-bootcheck-waiter-262t8.sh.
  Backup trước re-baseline: 5 file `*.bak-boot231`.
  Sau re-baseline: 0 tham chiếu boot cũ trong script sống (chỉ còn trong
  build-kit-262t8.sh + .bak-boot231 + smoke/ bằng chứng #231);
  bash -n cả 5 file sạch.
  Wart phát hiện sau re-baseline (đã SỬA 01:18:36Z, gate PASS, TRƯỚC khi viết LIMITS):
  comment boot-check trong 3 driver vẫn ghi "#230 ... #49 ... 21:47:43Z ... 4.439 s"
  với giá trị boot mới (chuỗi OLD_COMMENT trong script re-baseline dùng "mở"/"sống"
  có dấu, còn file gốc dùng "mo"/"song" không dấu nên replace trượt, chỉ giá trị
  số được thay) — đã sửa thành "#232 (mo 23:54:06Z ... reboot #51 #231->#232 ...
  #231 song 1.203 s)" ở cả 3 file, bash -n sạch. Giá trị EXPECT_BOOT/EXPECT_BTIME
  LUÔN ĐÚNG (driver boot-check PASS cả harness lẫn O8) nên wart chỉ ở comment.
- T2-262 §0/§2 (T8 chỉ ghi lại, không phán lại): (m) #231 RAW = 1
  (triple eids 14357/14358/14359 @23:54:59.952Z/.043Z/.106Z, run 31032eed,
  btime #231 1796772843 → legs 53,952/54,044/54,107 ms — T2-263 phán FINAL).
  #230 sống 6.380 s (21:47:43Z → 23:34:03Z). Chuỗi reboot không lên kế hoạch 50 → 51.
- **T8 KHÔNG phán #51 THẬT/KHÔNG** (parent quyết — cùng lập trường T2-262/T5-262
  đợt này; khác 261 khi T8 xác minh #49 trực tiếp theo checklist — đợt này T2/T5
  đã ghi nhận đầy đủ và parent là người phán; bằng chứng §14 đủ để parent phán).

## §3. DECODE-262 + W1-262 — 0 lần ghi vào repo-1 (F-260-T8-1 KHÔNG lặp lại)

- Cửa DECODE-262 (mốc chính thức theo P3-262 §13):
  S1 **[23:46:08Z, 23:49:23Z]**; G1 **[23:49:23Z, 23:49:33Z]** 10 s;
  D1a **[23:49:46Z, 23:54:08Z]** (bị reboot #51 ngắt giữa chừng; driver bị giết,
  marker stale); D1b **[23:56:05Z, 00:27:10Z]** (driver chạy lại trên #232);
  GO **00:27:10Z**. Marker S1 = +10m17s sau mở đợt (sau mốc 10 phút 23:45:51Z 17 s).
- T8 quan sát trực tiếp (watcher /tmp, chỉ đọc + ghi /tmp):
  marker HIỆN lần đầu 23:46:13Z (poll 10 s — khớp S1 23:46:08Z của P3);
  "GO giả" 23:49:33Z (marker vắng lúc poll — ĐÚNG là G1 kết thúc, marker bị gỡ
  23:49:33Z rồi DAT LẠI 23:49:46Z cho D1a) — watcher 60 s-xác-nhận đã bắt được
  marker quay lại, KHÔNG có lần ghi kit/repo-1 nào chạy trên GO giả
  (chỉ các lệnh đọc + khởi động watcher mới); marker D1b mtime 23:56:05.937Z;
  VẮNG lần đầu 00:27:11Z, GO xác nhận 00:28:11Z (vắng liên tục 60 s — khớp GO
  00:27:10Z của P3, chênh 61 s do chu kỳ xác nhận).
- Cửa W1-262 (T4-262 §7.3): W1-1 **[00:27:26Z, 00:31:04Z]** (attempt1);
  W1-2 **[00:31:32Z, 00:35:05Z]** (attempt2) — **cả 2 SẠCH, 0 sự kiện** (T4-262),
  không có F-262-T4-* mới. T8 quan sát: gate-check 00:30:13Z **FAIL lan1
  (W1 hiện ở cả 3 đường)** — re-baseline bị chặn ĐÚNG LUẬT, không ghi gì;
  W1 vắng 00:31:04Z, quay lại 00:32:04Z (W1-2), vắng từ 00:35:15Z,
  CLEAR xác nhận 00:36:15Z (vắng liên tục 60 s).
- T8 KHÔNG ghi gì vào repo-1 trong cửa DECODE; không chạy vite/webkit load
  trong cửa. Bằng chứng tuân thủ:
  - Fixtures rebuild trên #231 (23:41:32Z) + selfcheck #231 (23:42:38Z) chạy
    TRƯỚC khi S1 mở (23:46:08Z), gate PASS.
  - Fixtures rebuild trên #232 (00:37:13Z) + selfcheck #232 (00:38:17Z) +
    4 suite test (00:38:32–00:44:24Z) chạy SAU GO (00:27:10Z) + SAU khi W1
    CLEAR (00:36:15Z), gate PASS từng lần.
  - Harness + O8 đều phase-gate trước mỗi pha/lần chạy
    (harness 17/0/0, O8 8/0/0 — 0 hold, 0 mid-window).
  - Gate-check 19 lần trong đợt, 18 PASS + 1 FAIL (W1, 00:30:13Z — chặn đúng,
    không ghi): 23:40:18Z (pre-kit), 23:40:49Z (pre-build-kit), 23:41:07Z
    (pre-run-build-kit), 23:41:32Z (rebuild-fixtures-231), 23:42:38Z
    (selfcheck-231), 00:30:13Z (rebaseline-232-pre — FAIL W1),
    00:36:39Z (rebaseline-232), 00:37:03Z (rebaseline-232-run),
    00:37:13Z (rebuild-fixtures-232), 00:38:17Z (selfcheck-232),
    00:38:32Z (test-fail-loud), 00:38:55Z (test-bootcheck-waiter),
    00:40:08Z (test-o8gate-glob), 00:40:21Z (test-waiter-glob),
    00:44:37Z (harness-launch), 01:10:00Z (o8-launch),
    01:14:55Z (del-chrome-userdata), 01:18:36Z (fix-boot-comment),
    01:19:17Z (viết LIMITS này).
- **F-260-T8-1 KHÔNG lặp lại.** Không có ngoại lệ ghi /tmp trong cửa DECODE
  đợt này (khác 261: rebuild fixtures trong cửa chỉ ghi /tmp — đợt này cả 2 lần
  rebuild đều ngoài cửa).

## §4. Đối chiếu harness T56-261 ĐẦY ĐỦ (bàn giao (q)-261 — T56-261 đã nộp)

- T56-261 nộp LIMITS (25.349 B) sau khi T8-261 nộp — nay đối chiếu đầy đủ được:
  T56 lần 3 trên #230 (ALL DONE 22:25:28Z): **5/5 PASS**,
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`,
  phase-gate 17/0/0, live_diags=0 cả 5 pha.
  - webkit 84l10 exit 0, 22:10:40–22:12:01Z: W1 3/3, W2 PASS (playhead 30, Δ=0),
    **E4 PASS (tới cuối=true, ct cuối=3,967, restartEndedVideo 3 → 3, ended=false)**.
  - webkit 85m4 exit 0, 22:14:56–22:17:38Z: P1–P5 extra 0 (P5 seek kẹt dài nhất
    2 mẫu ~0,4 s).
  - chromium 84l10 exit 0, 22:17:53–22:18:54Z: E4 PASS (ct cuối=4, ended=false).
  - chromium 85m4 exit 0, 22:19:09–22:21:21Z: P1–P5 extra 0 (P5 0 mẫu).
  - chromium 86n2-hb128 exit 0, 22:21:36–22:25:28Z: P6-wait HB128 không FAIL.
  - 5 JSON boot-stamped `*-boot6dba31e3-*.json`, ok=True cả 5:
    wk-84l10 35.559 B, wk-85m4 121.322 B, cr-84l10 46.833 B, cr-85m4 183.224 B,
    cr-86n2 222.918 B; log `harness-5pha-261.log` 22.314 B / md5 `9229c053`.
  - Hai lần launch trước đó của T56 (lần 1 BOOT-MISMATCH 21:49:09Z sau #49;
    lần 2 exit=2 cả 5 pha 22:07:55–22:09:49Z do fixture /tmp mất theo wipe #49)
    đã được T56 ghi đầy đủ — T8 không phán lại.
- Bảng đối chiếu T8 (#229) vs T56 (#230) — đợt 261:

| Pha | T8 #229 | T56 #230 |
|---|---|---|
| webkit 84l10 | **1 FAIL** (E4, exit 1, ct 3,633) | **0 PASS** (E4, ct 3,967) |
| webkit 85m4 | 0 PASS | 0 PASS |
| chromium 84l10 | 0 PASS | 0 PASS |
| chromium 85m4 | 0 PASS | 0 PASS |
| chromium 86n2 | 0 PASS | 0 PASS |

- **Kết luận đối chiếu 261 (parent đã quyết ở §14.2-261 (m), T8 chỉ ghi lại):
  wk 84l10 KHÁC NHAU giữa 2 boot; 84l10-clean 11 → 0 GÃY theo lần chạy chính
  của đợt (T8 #229); lần PASS của T56 trên #230 ghi riêng, không phục hồi chuỗi.
  4/5 pha còn lại KHỚP verdict.** T8 và T56 chạy harness TUẦN TỰ (tiền lệ 260:
  cùng Xvfb:199 + cùng lock vite) — giữ nguyên ở 262 (T8 00:44–00:59Z,
  T56 01:01–01:16Z).

## §5. O8-262 trên #232 — FULL PASS (bundle cuối kGV2iAMw ca7c2bf1, KHÔNG đổi)

- Bundle cuối (P1-262 đã nộp khi O8 chạy — P1 LIMITS 18.303 B + .done):
  `index-kGV2iAMw.js` md5 **ca7c2bf17554fec6459c0e052eff88ab**, 1.812.403 B,
  P1-262 final, MODE frame (`STABILIZE_ESTIMATE_MODE = "frame"` tại
  `apps/web/src/lib/stabilizePreview.ts:283`, STRIDE = 2 tại dòng 193,
  T8 kiểm trực tiếp trên đĩa); css `index-Cx8dFzfR.css` md5
  0cd00207f1c42c55ce26357baad476ee (không đổi);
  **KHÔNG CÓ FLIP trong đợt 262** — P1-262 kết luận bundle cuối KHÔNG đổi
  (arm E frame/stride=3 BỊ BÁC BỎ: E stab10 pooled 20,26 tệ hơn B 17,41 đúng
  +2,84; B rep4 stab10 16,77; `stabilizePreview.ts` KHÔNG đổi vĩnh viễn
  trong đợt; P1 KHÔNG rebuild dist trong S1/D1, COPY_DIST=0 ở cả 4 run).
  **Xác minh md5 5 lần trong đợt đều giống hệt ca7c2bf1:**
  23:41:13Z, 00:44:29Z, 01:01:11Z, 01:10:00Z (trước O8), 01:14:37Z (sau O8);
  mtime 23:42:35Z (copy toàn cây trước S1 — P3-262 §13.3, cùng mẫu 261:
  mtime 20:41:59Z; chưa xác định luồng nào copy; P1 KHÔNG copy).
  **P1 KHÔNG rebuild dist trong lúc O8 chạy** (P1 đã nộp xong trước O8).
  Dist kiểm ở `apps/web/dist/` NGAY TỪ ĐẦU đợt (23:41:13Z — không lặp lại
  lỗi kiểm nhầm `repo-1/dist/` của 260).
- Gate: poll 1 PASS ngay 01:10:12Z — postboot=POSTBOOT_PASS-f0926429 của
  T56-262 (verify PASS, cờ 1.080 B, mtime 00:39:57Z), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569. Lock vite t8-round262 acquire 01:10:11Z
  (chờ 6 s sau T56 — T56 giữ port 5490 từ 01:07:58Z cho harness của họ;
  T8 giữ port 5560); nhả sạch sau chạy (ĐÃ NHẢ 01:12:56Z, giữ 164 s;
  vite sau release curl5560=000000 curl5554=000000). Phase-gate O8: kiểm 8 lần
  PASS, hold 0, mid-window 0. **Không gate-fail đợt này.**
  Driver start ghi preview.tsx md5 1d0e6d8b + script o8w md5 4994b4fc.
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (01:10:12–01:11:10Z): `o8w-clicktest-report-attempt1.json`
    (10.283 B, md5 a8e01312), run stamp 2026-12-09T01-10-12, bootId f0926429,
    pid 75583 — **21/21 pass (ok=true cả 21), 0 fail**. S4 mask tĩnh t=1/t=5
    blob=(0.3546,0.5004) (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194
    (t=1 x=0.4031, t=5 x=0.5973); S5(a2) lúc phát blob x=0.3821
    (kỳ vọng 0.3816, playhead local 0,57); E0 0 lỗi JS. Giá trị đo TRÙNG HỆT
    258/259/260/261 — deterministic (cùng bundle).
  - WebKit attempt2 exit 0 (01:11:10–01:12:04Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 7ea1b825), stamp 01-11-10, pid 77453 — **21/21 pass, 0 fail**
    (S4/S5(a) trùng attempt1; S5(a2) blob x=0.3789, kỳ vọng 0.3787,
    playhead local 0,5).
  - Chromium control exit 0 (01:12:04–01:12:55Z): `o8-clicktest-report-chromium.json`
    (12.481 B, md5 5cfe751b), stamp 01-12-04, pid 79534 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm (n=2364); S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.44 (kỳ vọng 0.4411).
  - O8 DONE 01:12:55Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-262 = FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1. Chuỗi 11 → 12
    (đề xuất, parent quyết ở §14.2-262).** Đây là lần pass thứ ba liên tiếp
    trên cùng bundle (260 + 261 + 262) — bundle không đổi, chỉ khác boot
    (#227 → #230 → #232).
- Bằng chứng O8 (kit `hidden_files/round262-t8/`): `o8-262t8.log` (21.026 B /
  20ac941e), `o8-lock.log` (534 B / c75061b7), `phase-gate-262t8.log`,
  `o8-webkit/` (2 JSON attempt + PNG + bridge/vite log), `o8-chromium/` (3 JSON
  + PNG + bridge/chrome/vite log + 2 mp4 + track JSON). **chrome-userdata trong
  kit ĐÃ XÓA sau flush** (23M → kit còn 8,6M — bài học đứng 259/260/261:
  KHÔNG copy chrome-userdata; profile không chứa bằng chứng đo; JSON/PNG/log
  còn nguyên; xóa 01:14:55Z, gate PASS).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  49G trống lúc 01:14Z — 150G total, 102G đã dùng).

## §6. Harness 5 pha — 5/5 PASS trên #232 (T8) + đối chiếu T56 đầy đủ

- Driver `run-webkit-262t8-5pha.sh` chạy 1 lần trong đợt (trên #232; KHÔNG
  chạy trên #231 — #231 chết 23:54:06Z trước khi harness bắt đầu 00:44:45Z).
  Bundle trong lúc chạy: harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha (lúc chạy dist là kGV2iAMw ca7c2bf1).
- Lần #232 (00:44:45–00:59:11Z, boot f0926429): ALL DONE
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  1.752 MB, Balloon 3.887.132 kB. Load5 lúc acquire từng pha:
  3,65 / 6,43 / 6,33 / 4,87 / 5,14.
  - webkit 84l10 exit 0 (00:44:46–00:46:43Z JSON; driver 00:44:45–00:46:50Z),
    JSON ok=True (30.658 B). W1 3/3 PASS (delta +1 cả 3, hạ-cánh-về-target
    true); W2 PASS (playhead cuối=30, restart tự nhiên Δ=0); **E4 PASS
    (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau
    3 s=3, ct cuối=4, ended=true, errors=0)**. Chữ ký lần này: phát ĐÚNG
    realtime (W2 tới 30 sau ~28 s tường; E4 ct tới 4 sau ~14 s) — KHÁC HẲN
    261 (ct tiến ~0,13× realtime, FAIL ở ct 3,633). **E4 FAIL đơn lẻ 261
    KHÔNG tái diễn — PASS đo thật, không chạy lại.**
  - webkit 85m4 exit 0 (00:47:06–00:50:43Z), JSON ok=True (80.390 B).
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart),
    P4 ok=True (delta +1 ×3), P5 PASS (extra 0; seek kẹt dài nhất 4 mẫu ~0,8 s).
  - chromium 84l10 exit 0 (00:50:59–00:52:10Z), JSON ok=True (45.580 B).
    W1 3/3 PASS (delta +1 cả 3); W2 PASS (playhead cuối=30, Δ=0);
    E4 PASS (tới cuối=true, restartEndedVideo 6 → 6, ct cuối=4, ended=true).
  - chromium 85m4 exit 0 (00:52:25–00:54:39Z), JSON ok=True (173.453 B).
    P1–P5 đều PASS, extra 0 ở mọi pha; P5 seek kẹt dài nhất 0 mẫu.
  - **chromium 86n2-hb128 exit 0 (00:54:54–00:59:11Z), JSON ok=True (196.320 B).**
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True,
    P5 PASS (extra 0; seek kẹt dài nhất 0 mẫu), P6 KHÔNG-KẸT (0 restart;
    P6-wait tới 90 s + 95 s NOT-STUCK, playhead=30, ct=30, paused=true,
    seeking=false, playing=false; P6-after-landing lấy mẫu n=46/50 @10 s,
    lastCt=30, lastPlayhead=30); KẾT QUẢ: KHÔNG FAIL. **PASS thật, không
    measurement failure.**
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 5 pha
  (live_diags=0 ở mọi pha).
- Đối chiếu harness T56-262 (ĐẦY ĐỦ — T56 chạy xong 01:16:38Z, T8 đọc JSON trực
  tiếp; T56 chưa nộp LIMITS lúc T8 nộp nên số liệu dưới đây là T8 trích từ
  JSON/log của T56, T56 xác nhận lại trong LIMITS của họ):
  - Lần 1 trên #232 — bị từ chối FAIL-LOUD-CHECK-FRESH-MISSING (~00:46Z):
    kit T56 thiếu `check-fresh-262t56.py` lúc build — an toàn F-225-T8-1
    hoạt động đúng (dừng ngay, không chạy pha nào, không khởi động Xvfb).
    T56 đã sửa kit rồi chạy lại 01:01Z (T8 không phán việc sửa của T56).
  - Lần 2 trên #232 (ALL DONE 01:16:38Z): **5/5 PASS**,
    `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`,
    phase-gate 17/0/0, live_diags=0 ở cả 5 pha (T8 kiểm trực tiếp từ
    /tmp/harness-262t56-run1.out — 5 dòng `live_diags=0`).
    - webkit 84l10 exit 0, 01:01:36–01:02:49Z, JSON ok=True (32.564 B):
      W1 3/3 (delta +1), W2 PASS (playhead 30, restart tự nhiên Δ=1),
      **E4 PASS (tới cuối=true, ct cuối=4, restartEndedVideo 4 → 4,
      ended=true, errors=0)**.
    - webkit 85m4 exit 0, 01:03:13–01:06:08Z, JSON ok=True (96.045 B):
      P1–P5 extra 0 (P5 seek kẹt dài nhất 2 mẫu ~0,4 s).
    - chromium 84l10 exit 0, 01:06:33–01:07:37Z, JSON ok=True (46.328 B):
      W1 3/3, W2 PASS (Δ=0), E4 PASS (ct cuối=3,947, restart 5 → 5,
      ended=false).
    - chromium 85m4 exit 0, 01:07:59–01:10:00Z, JSON ok=True (183.821 B):
      P1–P5 extra 0 (P5 0 mẫu).
    - chromium 86n2-hb128 exit 0, 01:12:57–01:16:38Z, JSON ok=True (221.398 B):
      P1–P5 extra 0; P6 KHÔNG-KẸT (0 restart, base=end=8; P6-wait 90 s
      NOT-STUCK; after-landing n=49/50 @10 s).
    - Log: `harness-262t56-run1.out` (T56); summary
      `round262-t56/smoke/attempt1/run-webkit-summary.txt` 23.848 B / 1e446aae.
  - **Bảng đối chiếu T8 vs T56 — đợt 262 (cùng boot #232): KHỚP HOÀN TOÀN 5/5 pha.**

| Pha | T8 #232 | T56 #232 |
|---|---|---|
| webkit 84l10 | 0 PASS (E4 ct=4, ended=true) | 0 PASS (E4 ct=4, ended=true) |
| webkit 85m4 | 0 PASS (P5 kẹt 4 mẫu) | 0 PASS (P5 kẹt 2 mẫu) |
| chromium 84l10 | 0 PASS (E4 ct=4, ended=true) | 0 PASS (E4 ct=3,947, ended=false) |
| chromium 85m4 | 0 PASS (P5 kẹt 0 mẫu) | 0 PASS (P5 kẹt 0 mẫu) |
| chromium 86n2 | 0 PASS (P6 KHÔNG-KẸT) | 0 PASS (P6 KHÔNG-KẸT) |

  - Khác biệt nhỏ ghi nhận (không đổi verdict): W2 webkit restart tự nhiên
    Δ=0 (T8) vs Δ=1 (T56) — đều PASS; E4 chromium ct cuối 4/ended=true (T8)
    vs 3,947/ended=false (T56) — đều PASS; P6-wait: T8 có mẫu 90 s + 95 s,
    T56 có mẫu 90 s (after-landing T8 n=46/50, T56 n=49/50) — đều KHÔNG-KẸT,
    0 restart. T8 KHÔNG suy đoán nguyên nhân chênh lệch nhỏ (tải máy khác
    nhau lúc chạy: load5 lúc acquire của T8 3,65–6,43).
  - T8 và T56 chạy harness TUẦN TỰ (tiền lệ 260/261): T8 00:44–00:59Z,
    T56 01:01–01:16Z (T56 giữ lock vite port 5490 từ 01:07:58Z; O8 của T8
    chờ 6 s rồi giữ port 5560 — khác port, không xung đột đo).

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 8 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 8 lần đo m4 trên #232 (wk + cr, T8 + T56);
  P5 extra 0 ở cả 8 lần (seek kẹt dài nhất 4 mẫu ~0,8 s ở wk-T8, 2 mẫu ở
  wk-T56, 0 mẫu ở cr). (Neo: parent-261 ghi "đợt sạch thứ 7 liên tiếp" ở 261;
  đợt 262 là đợt thứ 8.)
- **86n2 (kẹt P1): chuỗi clean 7 → 8 (đề xuất).** N2 PASS thật trên #232,
  cả T8 lẫn T56 (P6 KHÔNG-KẸT, 0 restart; after-landing n=46/50 (T8) và
  n=49/50 (T56)).
- **84l10-clean: 0 → 1 (đề xuất — chuỗi MỚI sau GÃY 261).** wk 84l10 PASS trên
  #232, cả T8 (owner — E4 ct=4, ended=true) lẫn T56 (E4 ct=4, ended=true).
  (Neo: parent-261 phán GÃY 11 → 0; đợt 262 là lần PASS đầu tiên của chuỗi mới.
  Parent quyết có tính chuỗi mới từ 1 hay không.)

## §8. Kit đợt 262 (build + re-baseline + sửa wart)

- **Build-kit 262 (23:40:49–23:41:07Z, gate PASS):** dựng từ kit 261
  (chỉ script/py/mjs, KHÔNG copy scratch/log/output của 261) bằng
  `build-kit-262t8.sh` (trong kit): đổi 261t8 → 262t8, boot #231
  (d958ab63, btime 1796772843 — reboot #50 #230→#231 lúc 23:34:03Z),
  waiter deadline 23:35 → 02:35 (hạn cứng đợt 262).
  24 file script + build-kit: bash -n + python ast + node --check đều sạch;
  0 tham chiếu boot cũ (4ec0d965/6dba31e3/1796762024/1796766463) trong script
  sống; 5pha driver có 6 dòng boot-stamped bootd958ab63 (đúng boot #231 lúc build).
  Kit có 26 file script/py/mjs (24 copy + build-kit + rebaseline-232).
- **Re-baseline #232 sau reboot #51 (00:37:03Z, xem §2):** 5 file đổi,
  backup .bak-boot231, 0 tham chiếu boot cũ trong script sống, bash -n sạch.
  Sửa comment boot-check stale trong 3 driver (01:18:36Z, gate PASS — wart
  re-baseline, xem §2).
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file selfcheck/fixtures của #231
     (`*-bootd958ab63.txt`) — là bằng chứng của boot đã chết, giữ nguyên,
     không phải sót re-baseline (cùng mẫu 261 giữ extract #229).
  2. Driver 5 pha có 3 dòng copy JSON boot-stamped trùng nhau ở mỗi vị trí
     flush (xem §2 LIMITS-260) — `cp` idempotent, không ảnh hưởng bằng chứng.
  3. O8 driver flush kèm chrome-userdata vào kit (23M) — T8 đã xóa bản kit
     sau flush (còn 8,6M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  4. Exec session của T8 chết theo #51 (runtime restart recovery) — lệnh chờ
     proc_62f22e9f115e mất kết quả cuối; T8 kiểm lại trạng thái trực tiếp,
     không mất việc (lệnh đó chỉ là chờ).

## §9. Fail-loud 41/41 + các suite khác (F-260-T8-2 — giữ nguyên từ 261)

- **Fail-loud: 41/41 PASS, 0 FAIL, 0 SKIP** (lần chạy 1, 00:38:32–00:38:44Z,
  rc=0; log smoke/test-fail-loud-262t8-bootf0926429.log, md5 f56791f2).
  Cùng 41 case như 261 (T1 +8, T2 +4 với T2a decoy + T2b positive control,
  T3 4/4, T4 8/8, T5 1/1) — không đổi code test đợt này, chỉ đổi boot stamp
  sang #232. Process-scoped pidfile + XVFB_OURS vẫn đứng (kiểm lại qua T1/T2
  trong suite — PASS).
- Các suite khác (trên #232, đều 0 FAIL):
  - test-bootcheck-waiter **16/16 PASS** (00:38:55Z; log md5 91b31f48).
  - test-o8gate-glob **9/9 PASS** (00:40:08Z; log md5 d88c92b6).
  - test-waiter-glob **21/21 PASS, 0 SKIP** (00:40:21–00:44:24Z, rc=0;
    log md5 24621935).
- Không phá test khác: 3 suite trên chạy lại đầy đủ sau khi re-baseline
  (bootcheck + o8gate + waiter đều PASS như 261); harness 5 pha chạy với
  driver đã re-baseline: 5/5 PASS.

## §10. Fixtures / replay / selfcheck / POSTBOOT / ENOSPC (chỉ ghi số — FULL do T5/T2 phán)

- Fixtures #231: rebuild sau khi mở đợt (`rebuild-fixtures-262t8.sh`) exit 0
  (23:41:32Z, TRƯỚC S1), 6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…,
  i7 f05daed8…, h/m4/n2 fbaa3d1a…, g a1fb8549…). Log
  `smoke/fixtures-check-262t8-bootd958ab63.txt` (md5 09e46b2c).
  Fixtures /tmp MẤT theo reboot #51 (không cần rebuild lại trên #231 —
  #231 đã chết; đã rebuild lại trên #232 — xem dưới).
- Fixtures #232: rebuild sau GO + W1 CLEAR (`rebuild-fixtures-262t8.sh`)
  exit 0 (00:37:13Z), 6/6 md5 khớp kỳ vọng đợt 125 (cùng md5 như #231).
  Log `smoke/fixtures-check-262t8-bootf0926429.txt` (md5 09e46b2c —
  nội dung log deterministic nên md5 trùng bản #231; file khác tên boot).
- **Selfcheck #231 (23:42:38Z, boot+8m35s, smoke/ 991 B / 723740cd) —
  BOOT TỐI THIỂU, ghi rõ để parent/T10 đối chiếu:** 6/6 lib THIẾU
  (libgstreamer/libEGL/libavif/libdw/libevdev/libevent-2.1.so.7),
  gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg.log 2 dòng, cache 192,
  lists 3, MemAvailable 1.607 MB, Balloon 4.333.312 kB.
  **T56-262 poll0 trên #231 ĐỘC LẬP KHỚP:** FAIL libs + FAIL GST
  (plugin hệ thống=0, debroot=269) — xem `t56-postboot-poll0-d958ab63.log`.
  Harness/O8 KHÔNG chạy trên #231 nên trạng thái tối thiểu này không ảnh
  hưởng verdict nào (webkit dùng debroot theo tiền lệ F-197-T8-1 nếu cần).
- Selfcheck #232 (00:38:17Z, boot+44m11s, smoke/ 928 B / c01e9566): 6/6 lib CÓ,
  gst-inspect 1624, plugin dir 269, libgst* 79, dpkg.log 1.569 dòng,
  cache 192, lists 37, MemAvailable 1.500 MB, Balloon 3.900.332 kB.
  (Lists 37 — giống #227 theo T5-261, khác 64 ở #230; T8 chỉ ghi số, không phán.
  Debroot kiểm 23:43:48Z còn nguyên: libgstreamer + 269 plugin GST + 79 libgst*.)
- Replay #229 = FULL — ĐỀ XUẤT FINAL (T5-262); chuỗi FULL 4 → 5.
  Replay #228 = UNDETERMINED (T5-262). Pin #229 = KHÔNG GHIM — đề xuất FINAL
  (T5-262); pin #230 = KĐDK (T5-262). (m) #230 = 1 FINAL (đề xuất, T2-262);
  (m) #231 RAW = 1 (T2-262/T5-262 — T2-263 phán FINAL). n (m) 119/140 → 120/141
  (nếu parent chấp nhận (m) #230). (m) #228 = 1 FINAL, (m) #229 = 0 FINAL
  (parent-261 đã phán — T8 KHÔNG phán lại).
- POSTBOOT #229 = PASS FINAL (T56-261 xác nhận; T56-263 xác nhận lại —
  cờ POSTBOOT_PASS-4ec0d965 981 B / 340a7061). POSTBOOT #230 = PASS FINAL
  (T56-262 xác nhận — theo T5-262 trích; chi tiết cờ theo T56-262 LIMITS).
  POSTBOOT #231 → T56-262 (poll0 FAIL libs/GST — xem selfcheck #231 trên).
  POSTBOOT #232 = PASS (T56-262 — verify + cờ POSTBOOT_PASS-f0926429
  1.080 B, mtime 00:39:57Z; #232 còn sống lúc nộp → CHƯA FINAL).
  **Đính chính số hiệu cờ (T5-262 phát hiện — T8 xác nhận độc lập từ LIMITS-261
  của chính T8):** parent (g)-261 ghi cờ `POSTBOOT_PASS-6dba31e3` là
  "956 B / `7d6115fa`" — SAI SỐ HIỆU: trên đĩa cờ này là **1.129 B /
  `d6f5c57f`** (T8-261 §10 đã ghi đúng 1.129 B / d6f5c57f); "956 B / 7d6115fa"
  là cờ `POSTBOOT_PASS-86e54f40` (#226). Verdict POSTBOOT #230 = PASS
  KHÔNG đổi — chỉ sai số hiệu cờ.
- ENOSPC #232 (theo T2-262 — T8 chỉ ghi quan sát, không phán): lần đầu
  @23:55:57Z trên #232 (boot+1m51s, inotify watch của home-assistant-ensure.service);
  52 dòng "No space left" trong journal #232 lúc 01:15Z. EDQUOT: 0 lần mới
  trên journal #232 (T8 kiểm 01:15Z); KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
  ENOSPC #230 → T2-262 (close đã MẤT theo #51 — T2-262 §3).
- STALE (theo T56-262 — T8 chỉ ghi lại, không phán): đo lúc 00:47:47Z
  (file `stale262-check.txt`): ACQ 1.409, REL 1.384, ACQ−REL = **25 orphans**,
  0 unmatched REL, **1 possible running hold** — cùng mẫu 261 (đo 25 rồi
  re-check về 24 sau khi hold của T8 về); re-check chờ T56-262 LIMITS.
  Neo parent-261: STALE GIỮ 24.
- RAM-min 261 đầy đủ = 192.348 main / 346.636 live (T5-262 — live frozen
  430.532 của T9-261 BỊ THAY THẾ). B2 #72 = 526 spike FROZEN ĐỨNG;
  live #80 = KHÔNG ĐẠT (T5-262). RAM-min 262 → T5-263/T9-263.

## §11. Đề xuất đếm cho parent / T10 (§14.2-262)

- (a) **O8 FULL PASS chuỗi 11 → 12** (O8-262 FULL PASS trên #232 + bundle cuối
  kGV2iAMw ca7c2bf1 — cùng bundle 260/261/262, 3/3 lần chạy 21/21, xác minh
  độc lập từ JSON; giá trị đo trùng hệt 258–261 — deterministic; gate poll 1
  PASS bằng POSTBOOT thật, không gate-fail).
- (b) **86n2 clean chuỗi 7 → 8** (N2 PASS thật trên #232, cả T8 lẫn T56;
  P6 KHÔNG-KẸT, 0 restart).
- (c) **Stall 85m4: đợt sạch thứ 8 liên tiếp** (P1-phaseA không tái diễn —
  extra 0 ở cả 8 lần đo m4 trên #232).
- (d) **84l10-clean chuỗi 0 → 1 (chuỗi MỚI — đề xuất)** (wk 84l10 PASS trên
  #232, cả T8 (owner) lẫn T56; E4 FAIL đơn lẻ 261 KHÔNG tái diễn).
- (e) **POSTBOOT #232 = PASS (đề xuất, T56-262), CHƯA FINAL** (#232 còn sống);
  **POSTBOOT #230 = PASS FINAL (T56-262 xác nhận)**; **POSTBOOT #231 →
  T56-262** (poll0 FAIL libs/GST — boot tối thiểu).
- (f) **Replay #229 = FULL — đề xuất FINAL (T5-262)**; chuỗi FULL 4 → 5;
  **Replay #228 = UNDETERMINED (T5-262)**; **Replay #230/#231 → T5-263/T2-263
  phán** (T8 chỉ ghi số §10).
- (g) **STALE theo T56-262** (đo 25 orphans lúc 00:47:47Z, có 1 possible
  running hold — re-check chờ T56-262 LIMITS; T8 không đo, không phán).
- (h) **(m) #230 = 1 FINAL (đề xuất, T2-262)**; **(m) #231 RAW = 1**
  (T2-262/T5-262 — T2-263 phán FINAL); **n (m) 119/140 → 120/141**
  (nếu parent chấp nhận (m) #230).
- (i) **ENOSPC #232 → T2-262 phán** (T8 chỉ ghi quan sát §10: 52 dòng,
  lần đầu @23:55:57Z); **EDQUOT: 0 lần mới trên journal #232**; KHÔNG gộp
  EDQUOT vào chuỗi ENOSPC.
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-262/parent.**
- (k) **CA #94 CHƯA PHÁN** (T7-262, run 31032eed đang chạy — T7-263/parent phán
  khi run kết thúc); **F-218 46** (parent-261).
- (l) **Reboot #50 (#230→#231, 23:34:03Z) ĐÃ XÁC MINH** (T01-262 xác minh độc
  lập; T8 KHÔNG phán lại; #230 sống 6.380 s — T2/T5-262);
  **Reboot #51 (#231→#232, 23:54:06Z) — T8 CHỈ GHI BẰNG CHỨNG (§2/§14),
  KHÔNG PHÁN THẬT/KHÔNG (parent quyết)**; #231 sống 1.203 s.
  Chuỗi reboot không lên kế hoạch 50 → 51.
- (m) **DECODE 127 → ? (đề xuất, P3-262 — T8 không phán số).** T8 chỉ ghi:
  0 lần ghi repo-1 của T8 trong cửa (F-260-T8-1 KHÔNG lặp lại); S1
  [23:46:08Z, 23:49:23Z], G1 10 s, D1a [23:49:46Z, 23:54:08Z] (bị #51 ngắt),
  D1b [23:56:05Z, 00:27:10Z], GO 00:27:10Z (P3-262); W1-1 [00:27:26Z,
  00:31:04Z], W1-2 [00:31:32Z, 00:35:05Z], cả 2 SẠCH (T4-262).

## §12. Trạng thái nộp + nợ / mở

- T8-262 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round262-t8.txt` (xem §13). **LIMITS này viết XONG TRƯỚC khi tạo
  .done; KHÔNG sửa LIMITS sau .done** (bài học (p)(9)-261 — đợt này 0 lần
  sửa sau .done).
- Các luồng 262 đã nộp lúc T8 đóng (theo docs/ lúc ~01:19Z): P1, P2, P3,
  T01, T1, T2, T4, T5, T7 (đều có .done). Chưa nộp: P4, T56, T9, T10 (closer).
  T56-262 đã chạy xong harness 5/5 trên #232 lúc 01:16:38Z (T8 đối chiếu đầy
  đủ từ JSON/log của T56 — xem §6); T56 chưa nộp LIMITS lúc T8 nộp nên số
  liệu T56 trong §6 là T8 trích trực tiếp, T56 xác nhận lại trong LIMITS của họ.
- Nợ cho 263 (từ LIMITS này): T56-263 xác nhận POSTBOOT #229 PASS FINAL +
  POSTBOOT #230 FINAL + POSTBOOT #231 + watcher kiếp 5 + STALE; T2-263 phán
  (m) #231 FINAL + ENOSPC #231/#232 + Replay #230/#231; T5-263 phán Replay
  #230/#231 FULL + pin #231/#232 + RAM-min 262 đầy đủ + B2 #73 / live #81;
  T7-263 phán CA #94 khi run 31032eed kết thúc; T8-263 đối chiếu harness
  T56-262 đầy đủ (khi T56 nộp LIMITS) + kiểm lại E4 webkit + O8 trên bundle
  cuối 263; parent phán Reboot #51 THẬT/KHÔNG + chuỗi 84l10-clean mới 0 → 1.
- Wart kit (ghi nhận, không ảnh hưởng verdict): xem §8 (4 mục) + comment
  boot-check stale đã sửa TRƯỚC khi viết LIMITS (§2).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 19 lần, 18 PASS +
  1 FAIL W1 chặn đúng; trong cửa DECODE/W1: 0 lần ghi repo-1, 0 vite/webkit
  load). Không sửa aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- Harness **5/5 PASS trên #232** (T8; T56 đối chiếu KHỚP HOÀN TOÀN 5/5):
  **E4 webkit KHÔNG tái diễn** (ct=4, ended=true cả 2 luồng — khác hẳn FAIL
  ct 3,633 ở 261). O8-262 **FULL PASS** trên boot #232 + bundle cuối
  kGV2iAMw ca7c2bf1 (3/3 lần chạy 21/21, xác minh độc lập từ JSON; giá trị đo
  trùng hệt 258–261 — deterministic; gate poll 1 PASS bằng POSTBOOT thật).
  86n2 chuỗi 7→8; stall 85m4 sạch đợt thứ 8; 84l10-clean chuỗi mới 0→1 (đề xuất).
  Reboot #51 giữa đợt (T8 ghi bằng chứng, không phán); kit re-baseline sang
  #232 xong trước harness. Fail-loud 41/41 + 3 suite kia đều sạch lần 1.
  EDQUOT 0 lần mới trên journal #232; disk 49G trống lúc 01:14Z.
- Nộp cờ: (1) `docs/PHASE9_ROUND262_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND262_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round262-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round262-t8/`):
  `o8-262t8.log` (FULL PASS), `o8-lock.log`, `phase-gate-262t8.log`,
  `o8-webkit/`, `o8-chromium/` (chrome-userdata ĐÃ XÓA — xem §5),
  `smoke/` (log + JSON harness #232 boot-stamped + selfcheck 2 boot + fixtures
  2 boot + 4 test suite + baseline #232), `build-kit-262t8.sh`
  (+ re-baseline #232 trong `rebaseline-232-262t8.py` + backup .bak-boot231).

## §14. BỔ SUNG — Xác minh reboot #51 theo checklist (trực tiếp trên đĩa — KHÔNG phán)

- Reboot #51 xảy ra sau khi T8 đã xong việc trên #231 (fixtures + selfcheck
  #231 xong 23:42:38Z) và trước khi harness bắt đầu (00:44:45Z) — T8 phát hiện
  lúc kiểm lại 23:55:27Z (exec sleep chết theo reboot, runtime restart recovery)
  và kiểm LẠI độc lập lúc 00:30:13Z theo đúng checklist — kết quả dưới đây
  (chỉ bằng chứng, KHÔNG kết luận THẬT/KHÔNG — parent quyết):
  - btime = **1796774046** (= 23:54:06Z) — `/proc/stat`.
  - boot_id = **f0926429-392a-43d9-b74e-780ad611928a** — `/proc/sys/kernel/random/boot_id`.
  - uptime -s = **2026-12-08 23:54:06**; uptime 1 phút lúc 23:55:27Z.
  - /proc/1 = **23:54:24.649117354Z** (PID 1 start, 18 s sau btime).
  - journal: `journalctl --list-boots` CHỈ CÓ idx 0 = f0926429, first entry
    23:54:24Z, last entry 23:55:10Z lúc kiểm — **journal #231 ĐÃ MẤT (reset)**.
  - #231 sống **1.203 s** (1796774046 − 1796772843 = 20m03s).
  - /tmp wipe: chỉ còn thư mục tạo sau boot (.ICE-unix, .X11-unix, .XIM-unix,
    .font-unix 23:54 + round262-p1 23:55); /tmp/t8-262-run + fixtures +
    watcher log của T8 đều mất.
  - Kernel KHÔNG đổi: 7.0.0-56-generic (cả #231 lẫn #232).
  - **Không có reboot #52** (vẫn #232 lúc 01:19Z).
  - P3 driver-262 chết giữa D1a theo #51 (log dừng 23:49:46Z; marker stale
    tới khi P3 chạy lại 23:56:05Z trên #232 — P3-262 §13); T8 KHÔNG có run
    nào chết dở do #51 (harness chưa chạy; O8 chạy sau reboot, trên #232);
    exec duy nhất của T8 chết theo #51 là lệnh sleep chờ (chỉ đọc trạng thái,
    không mất việc).
  - **Loại reboot: T8 KHÔNG PHÁN** (parent quyết — T2-262/T5-262 cùng lập
    trường đợt này). Bằng chứng phân biệt theo tiền lệ #45 (run đang chạy
    bị requeue): run 31032eed — T2-262/T5-262 kiểm muse.db: triple
    14357/14358/14359 @23:54:59.952Z/.043Z/.106Z, legs 53,952/54,044/54,107 ms
    → (m) #231 RAW = 1 (T2-263 phán FINAL).
- Chuỗi O8 neo **10 → 11 theo quyết parent-261 — T8 KHÔNG phán lại**; đề xuất 262
  là 11 → 12 (xem §11(a)).
