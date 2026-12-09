# T8-263 — Harness 4/5 trên #235 + O8 FULL trên bundle cuối kGV2iAMw ca7c2bf1 + E4 webkit TÁI PHÁT + reboot #54 giữa đợt — ĐỢT 263

- Mở đợt: 02:35:51Z 09/12/2026 (09:35:51 +07 09/12). Hạn cứng: 05:35:51Z. Nộp: ~04:22Z (trước hạn nộp sớm ~04:35:51Z).
- Boot mở đợt #234 (btime 1796781794 = 02:03:14Z, boot_id 1590cd9a-6ab3-4870-b090-83fc54fbc5d7; T01-263 survey 12/12).
  **Reboot #54 giữa đợt** (~03:53:47Z) → boot #235 (btime 1796788427, boot_id
  a7258278-1fa8-4bb8-a2e3-01990d43d69f). Harness + O8 chạy trên #235
  (sau re-baseline kit; xem §2). #234 sống 6.633 s = 1h50m33s (02:03:14Z → 03:53:47Z).
  **T8 KHÔNG phán #54 THẬT/KHÔNG** — chỉ ghi bằng chứng trực tiếp (§2/§14);
  T2-263/T01-263/parent quyết (xem §11(l)).
- Gate-check trước khi ghi LIMITS này: 04:21:xxZ PASS 2/2 (W1+DECODE vắng),
  boot=a7258278 btime=1796788427.
- Neo parent-262: agg-262 58.449 B / md5 b89f5c74, ĐỢT SẠCH #43, (q) parent-262 = 59;
  r262 = 14/30/30/29; 204–262 = 748/3.163/2.970/2.926. O8 FULL PASS chuỗi 12
  (đề xuất 11 → 12); 86n2-clean chuỗi 8 (đề xuất 7 → 8); 84l10-clean 1 (đề xuất
  0 → 1); stall 85m4 sạch đợt thứ 8; DECODE 129; STALE 24; Marker 153;
  n (m) 120/142; F-218 47; ENOSPC chuỗi 133; OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **Harness #235 (T8)** | **4/5 PASS** (04:04:00–04:16:44Z) — wk 84l10 **FAIL E4** (exit 1); wk 85m4 + cr 84l10 + cr 85m4 + cr 86n2 đều exit 0; phase-gate 17/0/0; live_diags=0 — xem §6 |
| **Harness #234 (T56, dở dang)** | **3/5 PASS rồi bị #54 ngắt** (03:44–03:53Z) — wk 84l10 + wk 85m4 + cr 84l10 PASS; cr 85m4 chưa chạy xong lúc #54 — xem §6 |
| **Harness #235 (T56)** | **ĐANG CHẠY LẠI từ 04:20:20Z** (sau lần launch 04:12:09Z lỗi Xvfb :199 do T8 đang giữ) — kết quả chờ T56-263 LIMITS; đối chiếu sau — xem §6 |
| **E4 webkit (84l10)** | **TÁI PHÁT** — T8 wk 84l10 FAIL trên #235 (ct=3,967, ended=false, restart 8→10); khác 262 (PASS ct=4, ended=true); cùng họ với FAIL 261 (ct 3,633). 84l10-clean đề xuất **1 → 0 (GÃY)** — xem §6/§7 |
| **O8-263 trên #235** | **FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1** — webkit attempt1 21/21 (04:17:29–04:18:28Z), webkit attempt2 21/21 (04:18:28–04:19:24Z), chromium 21/21 (04:19:24–04:20:18Z); exit 0/0/0. Bundle **KHÔNG ĐỔI so với 260/261/262** (P1-263: arm F bị bác bỏ, không flip). Chuỗi O8 FULL PASS **12 → 13 (đề xuất)** |
| O8 gate | **PASS ngay poll 1** (04:17:28Z) — POSTBOOT_PASS-a7258278 của T56-263; gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Không gate-fail đợt này |
| 86n2 (kẹt P1) | **Chuỗi clean 8 → 9 (đề xuất)** — N2 PASS thật trên #235 (T8; P6 KHÔNG-KẸT, 0 restart; T56 đối chiếu sau) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 9 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 4 lần đo m4 trên #235 của T8 (wk + cr) — T56 đối chiếu sau |
| 84l10-clean | **1 → 0 (đề xuất — GÃY lần 2)** — wk 84l10 FAIL trên #235 (T8, owner); T56 wk 84l10 PASS trên #234 (boot đã chết) ghi riêng, không phục hồi chuỗi (tiền lệ 261) |
| POSTBOOT #234 | **PASS (T56-263)** — verify + cờ POSTBOOT_PASS-1590cd9a 1.489 B / 02a7f4c0 (03:39Z); #234 ĐÃ CHẾT theo #54 → FINAL-eligible |
| POSTBOOT #235 | **PASS (T56-263)** — verify + cờ POSTBOOT_PASS-a7258278 1.328 B / 46300636 (04:11Z); #235 còn sống lúc nộp → CHƯA FINAL |
| POSTBOOT #232 | **PASS FINAL (T56-262 xác nhận)** — cờ POSTBOOT_PASS-f0926429 1.080 B / 0695831e (T8-263 kiểm trực tiếp trên đĩa lần này) |
| POSTBOOT #230 | **PASS FINAL** — cờ POSTBOOT_PASS-6dba31e3 1.129 B / d6f5c57f (T8-263 kiểm trực tiếp trên đĩa lần này; khớp đính chính (g)-261) |
| Reboot #54 | **#234→#235, 03:53:47Z — T8 GHI BẰNG CHỨNG TRỰC TIẾP, KHÔNG PHÁN** (xem §2/§14). #234 sống 6.633 s |
| DECODE-263 | **T8: 0 lần ghi vào repo-1 trong cửa; 0 vite/webkit load trong cửa** (F-260-T8-1 KHÔNG lặp lại — xem §3). S1 [02:45:23Z, 02:48:21Z]; G1 [02:48:21Z, 02:48:31Z]; D1 [02:48:25Z, 03:25:11Z]; GO 03:25:11Z (P3-263) |
| W1-263 | **1 cửa, SẠCH, 0 sự kiện** (T4-263). T8 bị gate BLOCKED 0 lần đợt này |
| (m) #232 / #233 | **#232 = 1 RAW, #233 = 1 RAW (đề xuất FINAL, T2-263)**; n (m) 120/142 → 121/143 → 122/144 (nếu parent chấp nhận cả hai) |
| (m) #234 | **RAW = 0** (T01-263 xác nhận độc lập — T2-263 phán FINAL khi #234 chết) |
| ENOSPC | **#235: 22 dòng "No space left" trong journal** (lần đầu @03:55:46Z, boot+1m59s — T2-263 phán); **EDQUOT: 0 lần** trên journal #235 |
| CA #95 / F-218 | CA #95 CHƯA PHÁN (T7-263, run 73bcb82d đang chạy); CA #94 KHÔNG TÍNH (parent-262); F-218 47 (parent-262) |

## §2. Reboot #54 + re-baseline sang #235 (bằng chứng trực tiếp — KHÔNG phán)

- #234 chết ~03:53:47Z (btime #235 1796788427, boot_id
  a7258278-1fa8-4bb8-a2e3-01990d43d69f; /proc/1 03:54:05.043Z).
  #234 sống 6.633 s = 1h50m33s (02:03:14Z → 03:53:47Z).
  Bằng chứng T8 quan sát trực tiếp lúc 03:54:53Z (boot+1m06s), kiểm lại 03:56:11Z:
  waiter `wait-gate-263t8.sh` của T8 (chạy từ ~02:47Z) CHẾT theo reboot
  (session proc_436ab119f801 bị SIGTERM, không có kết quả cuối xác nhận;
  waiter chỉ poll marker + T4 .done + postboot, không mất việc);
  kiểm lại: boot_id đã đổi, btime đã đổi (1796781794 → 1796788427),
  uptime 1 phút, /tmp bị wipe (ls /tmp trống hoàn toàn lúc 03:55:17Z —
  fixtures T8 rebuild 02:40Z đã mất).
  journal: `journalctl --list-boots` CHỈ CÓ idx 0 = a7258278, first entry
  03:54:05Z ("Journal started") — **journal #234 ĐÃ MẤT (reset)**.
  /proc/1 start 03:54:05.043Z (+18,04 s sau btime — cùng mẫu #51: +18 s).
  Kernel KHÔNG đổi: 7.0.0-56-generic (cả #234 lẫn #235).
- Hậu quả trực tiếp với T8: fixtures /tmp + /tmp/t8-263-run MẤT theo wipe
  (đã rebuild lại sau re-baseline — xem §8); harness + O8 CHƯA chạy lúc #54
  xảy ra (waiter còn đang chờ T4 .done + postboot) nên KHÔNG có run nào
  chết dở do #54; selfcheck #234 + fixtures-check #234 còn nguyên trong
  smoke/ (hidden_files bền qua reboot). T56-263 bị ngắt giữa harness #234
  (cr 85m4 start 03:53:51Z — xem §6); P1-263 bị giết F rep2 giữa phase seek
  (SIGTERM; main phase còn nguyên, chạy lại seek exit 0 — P1-263 §6).
- Re-baseline 03:56:11Z (gate PASS 03:56:11Z): script
  `rebaseline-235-263t8.py` trong kit; 1590cd9a-6ab3-4870-b090-83fc54fbc5d7 →
  a7258278-1fa8-4bb8-a2e3-01990d43d69f; 1796781794 → 1796788427; 1590cd9a →
  a7258278; boot1590cd9a → boota7258278. 5 file đổi:
  o8-driver-263t8.sh, run-webkit-263t8.sh, run-chromium-263t8.sh,
  run-webkit-263t8-5pha.sh, test-bootcheck-waiter-263t8.sh.
  Backup trước re-baseline: 5 file `*.bak-boot234`.
  Sau re-baseline: 0 tham chiếu boot cũ trong script sống (chỉ còn trong
  build-kit + .bak-boot234 + smoke/ bằng chứng #234);
  comment boot-check trong 3 driver ĐÃ SỬA ĐÚNG NGAY (không lặp wart 262 —
  rebaseline dùng đúng chuỗi comment hiện tại làm OLD_COMMENT);
  bash -n cả 5 file sạch.
- T2-263/T01-263 (T8 chỉ ghi lại, không phán lại): (m) #234 RAW = 0
  (T01-263 xác nhận độc lập: 0 event requeue/reattach trong
  [01:56:36Z, 02:35:51Z); T2-263 phán FINAL khi #234 chết);
  (m) #232 RAW = 1 (triple eids 14357/14358/14359 @23:54:59.952Z/.043Z/.106Z,
  run 31032eed, btime #232 1796774046 → legs 53,952/54,044/54,107 ms);
  (m) #233 RAW = 1 (triple eids 14378/14379/14380 @01:48:07.211Z/.263Z/.296Z,
  run 31032eed, btime #233 1796780841 → legs 46,211/46,263/46,296 ms);
  T7-263 kiểm lại độc lập KHỚP parent (d)-262 TỪNG SỐ cả hai triple.
  #233 sống 953 s (01:47:21Z → 02:03:14Z). Chuỗi reboot không lên kế hoạch 53 → 54.
- **T8 KHÔNG phán #54 THẬT/KHÔNG** (parent quyết — cùng lập trường T2-262/T5-262
  đợt 262; khác 261 khi T8 xác minh #49 trực tiếp theo checklist — đợt này
  T01-263 đã survey #53 và T2/T7 đã ghi nhận đầy đủ; bằng chứng §14 đủ để
  parent phán).

## §3. DECODE-263 + W1-263 — 0 lần ghi vào repo-1 (F-260-T8-1 KHÔNG lặp lại)

- Cửa DECODE-263 (mốc chính thức theo P3-263 §13):
  S1 **[02:45:23Z, 02:48:21Z]**; G1 **[02:48:21Z, 02:48:31Z]** 10 s;
  D1 **[02:48:25Z, 03:25:11Z]** (driver 1 lần duy nhất trên boot #234,
  5/5 OK att1, KHÔNG reboot giữa D1 — khác 262); GO **03:25:11Z**.
  Marker S1 = +9m32s sau mở đợt (SỚM 28 s so với mốc 10 phút 02:45:51Z).
- T8 quan sát trực tiếp (chỉ đọc):
  marker HIỆN lần đầu 02:46:24Z (poll 180 s — khớp S1 02:45:23Z của P3,
  mtime marker 02:45:23.934Z); VẮNG lần đầu 03:54:53Z (sau #54 — marker
  đã vắng từ GO; T8 không quan sát GO trực tiếp vì waiter bị #54 giết
  trước khi flush log — mốc GO lấy theo P3-263, T4-263 đối chiếu khớp).
- Cửa W1-263 (T4-263 §7.3): W1-1 **[03:40:51Z, 03:44:25Z]** (attempt1-1590cd9a)
  — **1 cửa duy nhất, SẠCH, 0 sự kiện** (T4-263), không có F-263-T4-* mới.
  T8 quan sát: gate-check 03:56:11Z trở đi đều PASS (W1 đã đóng từ 03:44:25Z).
- T8 KHÔNG ghi gì vào repo-1 trong cửa DECODE; không chạy vite/webkit load
  trong cửa. Bằng chứng tuân thủ:
  - Kit build (02:38–02:39Z) + fixtures rebuild #234 (02:40:26Z) +
    selfcheck #234 (02:39:59Z) + 3 suite nhanh (02:41–02:43Z) chạy TRƯỚC
    khi S1 mở (02:45:23Z), gate PASS từng lần. Caveat trung thực: kit build
    chạy TRƯỚC lần gate-check formal đầu tiên (02:39:29Z) ~1 phút — nhưng
    marker đã kiểm trực tiếp bằng ls ngay trước đó (02:38Z, vắng cả W1 lẫn
    DECODE) và S1 chỉ mở 02:45:23Z, sau đó 6+ phút; không vi phạm.
  - Re-baseline + fixtures rebuild #235 + selfcheck #235 + 4 suite
    (03:56–04:03Z) chạy SAU GO (03:25:11Z) + SAU khi W1 đóng (03:44:25Z),
    gate PASS từng lần.
  - Harness + O8 đều phase-gate trước mỗi pha/lần chạy
    (harness 17/0/0, O8 8/0/0 — 0 hold, 0 mid-window).
  - Gate-check 16 lần trong đợt, **16 PASS + 0 FAIL**: 02:39:29Z
    (pre-fixtures-263), 02:39:59Z (pre-selfcheck-263), 02:40:26Z
    (rebuild-fixtures-263-log), 02:41:14Z (test-fail-loud-263), 02:41:29Z
    (test-bootcheck-263), 02:42:40Z (test-o8gate-263), 03:56:11Z
    (pre-rebaseline-235), 03:56:40Z (rebuild-fixtures-235), 03:57:30Z
    (pre-selfcheck-235), 03:57:46Z (test-fail-loud-235), 03:58:01Z
    (test-bootcheck-235), 03:59:12Z (test-o8gate-235), 03:59:27Z
    (test-waiter-235), 04:03:56Z (harness-launch-235), 04:17:28Z
    (o8-launch-235), 04:20:40Z (del-chrome-userdata-235).
- **F-260-T8-1 KHÔNG lặp lại.** Không có ngoại lệ ghi /tmp trong cửa DECODE
  đợt này (cả 2 lần rebuild fixtures đều ngoài cửa).

## §4. Đối chiếu harness T56-262 ĐẦY ĐỦ (bàn giao (q)-262 — T56-262 đã nộp)

- T56-262 nộp LIMITS (30.968 B — T8 đọc toàn bộ): T56 lần 2 trên #232
  (ALL DONE 01:16:38Z): **5/5 PASS**,
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`,
  phase-gate 17/0/0, live_diags=0 cả 5 pha.
  - webkit 84l10 exit 0, 01:01:36–01:02:49Z: W1 3/3, W2 PASS (playhead 30,
    restart tự nhiên Δ=1), **E4 PASS (tới cuối=true, ct cuối=4,
    restartEndedVideo 4 → 4, ended=true, errors=0)**.
  - webkit 85m4 exit 0, 01:03:13–01:06:08Z: P1–P5 extra 0 (P5 seek kẹt
    dài nhất 2 mẫu ~0,4 s).
  - chromium 84l10 exit 0, 01:06:33–01:07:37Z: E4 PASS (ct cuối=3,947,
    restart 5 → 5, ended=false).
  - chromium 85m4 exit 0, 01:07:59–01:10:00Z: P1–P5 extra 0 (P5 0 mẫu).
  - chromium 86n2-hb128 exit 0, 01:12:57–01:16:38Z: P6-wait 90 s
    NOT-STUCK; after-landing n=49/50 @10 s.
  - 5 JSON boot-stamped `*-bootf0926429-*.json`, ok=True cả 5:
    wk-84l10 32.564 B, wk-85m4 96.045 B, cr-84l10 46.328 B, cr-85m4 183.821 B,
    cr-86n2 221.398 B; log `harness-5pha-262.log` 22.158 B / md5 `589cd6b9`.
  - Caveat F-262-T56-11: file `smoke/attempt1/run-webkit-summary.txt`
    (23.848 B) bị test fail-loud T2 ghi đè lúc 01:19:28Z thành 194 B —
    T8-263 đã áp dụng bài học: fail-loud chạy TRƯỚC harness ở đợt 263
    (02:41Z trên #234 + 03:57Z trên #235), không ghi đè snapshot nào.
- Bảng đối chiếu T8 (#232) vs T56 (#232) — đợt 262: **KHỚP HOÀN TOÀN 5/5 pha**
  (đã ghi ở T8-262 §6 từ JSON trực tiếp; nay T56-262 LIMITS xác nhận lại —
  0 đính chính).
- **Đính chính số hiệu cờ (T56-262 §1 + T8-262 §10 — T8-263 kiểm lại trực tiếp
  trên đĩa lần này):** cờ `POSTBOOT_PASS-6dba31e3` (#230) là **1.129 B /
  `d6f5c57f`** (md5sum trực tiếp 04:21:45Z); "956 B / 7d6115fa" là cờ
  `POSTBOOT_PASS-86e54f40` (#226). Cờ `POSTBOOT_PASS-f0926429` (#232) là
  **1.080 B / `0695831e`** (md5sum trực tiếp 04:21:45Z — khớp T56-262 §10).
  Verdict POSTBOOT #230/#232 = PASS KHÔNG đổi — chỉ số hiệu cờ đã đính chính.
- **Nợ đối chiếu 262 ĐÃ ĐÓNG:** T8-263 đối chiếu harness T56-262 đầy đủ
  (trên đây) + kiểm lại E4 webkit + O8 trên bundle cuối 263 (xem §5/§6).

## §5. O8-263 trên #235 — FULL PASS (bundle cuối kGV2iAMw ca7c2bf1, KHÔNG đổi)

- Bundle cuối (P1-263 đã nộp khi O8 chạy — P1 LIMITS 21.668 B + .done
  04:03:03Z): `index-kGV2iAMw.js` md5 **ca7c2bf17554fec6459c0e052eff88ab**,
  1.812.403 B, P1-263 final, MODE frame (`STABILIZE_ESTIMATE_MODE = "frame"`,
  STRIDE = 2, CENTER_SMOOTHING = false mặc định — P1-263 §7, T8 kiểm trực
  tiếp trên đĩa lúc 04:17:28Z trước O8); css `index-Cx8dFzfR.css` md5
  0cd00207f1c42c55ce26357baad476ee (không đổi);
  **KHÔNG CÓ FLIP trong đợt 263** — P1-263 kết luận bundle cuối KHÔNG đổi
  (arm F frame-2-center BỊ BÁC BỎ: F stab10 pooled 19,0596 tệ hơn B 17,4114
  đúng +1,65; `stabilizePreview.ts` đổi vĩnh viễn đợt này nhưng cờ CENTER
  TẮT mặc định nên dist không rebuild; P1 KHÔNG rebuild dist trong S1/D1,
  COPY_DIST=0 ở cả 3 lần chạy run263.sh; build duy nhất của đợt là của P3
  02:41:30Z, trước S1).
  **Xác minh md5 6 lần trong đợt đều giống hệt ca7c2bf1:**
  02:39Z, 02:42:29Z (P3 build), 03:33Z (P3 kiểm), 04:03:29Z, 04:17:28Z
  (trước O8), 04:20:47Z (sau O8); mtime 02:42:29Z (không đổi sau P3 build).
  **P1 KHÔNG rebuild dist trong lúc O8 chạy** (P1 đã nộp xong trước O8).
  Dist kiểm ở `apps/web/dist/` NGAY TỪ ĐẦU đợt (02:39Z — không lặp lại
  lỗi kiểm nhầm `repo-1/dist/` của 260).
- Gate: poll 1 PASS ngay 04:17:28Z — postboot=POSTBOOT_PASS-a7258278 của
  T56-263 (verify PASS 04:10:43Z, cờ 1.328 B / 46300636, mtime 04:11Z),
  gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Lock vite t8-round263
  acquire 04:17:28Z (T4 không giữ lock, load5=1,90; T8 giữ port 5560);
  nhả sạch sau chạy (ĐÃ NHẢ 04:20:18Z, giữ 170 s;
  vite sau release curl5560=000000 curl5554=000000). Phase-gate O8: kiểm 8 lần
  PASS, hold 0, mid-window 0. **Không gate-fail đợt này.**
  Driver start ghi preview.tsx md5 e0171c6f (P1-263 ARM F — T4-263 §2) +
  script o8w md5 (xem log).
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (04:17:29–04:18:28Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B, md5 b1d033b9), run stamp 2026-12-09T04-17-29, bootId a7258278,
    pid 25422 — **21/21 pass (ok=true cả 21), 0 fail**. S4 mask tĩnh t=1/t=5
    blob=(0.3546,0.5004) (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194
    (t=1 x=0.4031, t=5 x=0.5973); S5(a2) lúc phát blob x=0.3789
    (kỳ vọng 0.3787, playhead local 0,5); E0 0 lỗi JS. Giá trị đo TRÙNG HỆT
    258/259/260/261/262 — deterministic (cùng bundle).
  - WebKit attempt2 exit 0 (04:18:28–04:19:24Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 d6615b29), stamp 04-18-28, pid 26147 — **21/21 pass, 0 fail**
    (S4/S5(a) trùng attempt1; S5(a2) blob x=0.3789, kỳ vọng 0.3787,
    playhead local 0,5).
  - Chromium control exit 0 (04:19:24–04:20:18Z): `o8-clicktest-report-chromium.json`
    (12.481 B, md5 2d05e953), stamp 04-19-24, pid 27992 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm (n=2364); S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.441 (kỳ vọng 0.4411, playhead local 0,9).
  - O8 DONE 04:20:18Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-263 = FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1. Chuỗi 12 → 13
    (đề xuất, parent quyết ở §14.2-263).** Đây là lần pass thứ tư liên tiếp
    trên cùng bundle (260 + 261 + 262 + 263) — bundle không đổi, chỉ khác boot
    (#227 → #230 → #232 → #235).
- Bằng chứng O8 (kit `hidden_files/round263-t8/`): `o8-263t8.log` (md5 36fcbe21),
  `o8-lock.log` (295 B / 692d1732), `phase-gate-263t8.log`,
  `o8-webkit/` (2 JSON attempt + PNG + bridge/vite log), `o8-chromium/` (3 JSON
  + PNG + bridge/chrome/vite log + 2 mp4 + track JSON). **chrome-userdata trong
  kit ĐÃ XÓA sau flush** (23M → kit còn 8,9M — bài học đứng 259/260/261/262:
  KHÔNG copy chrome-userdata; profile không chứa bằng chứng đo; JSON/PNG/log
  còn nguyên; xóa 04:20:40Z, gate PASS).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  48G trống lúc 04:20Z — 150G total, 103G đã dùng).

## §6. Harness 5 pha — 4/5 PASS trên #235 (T8) + T56 dở dang trên #234, đang chạy lại trên #235

- Driver `run-webkit-263t8-5pha.sh` chạy 1 lần trong đợt (trên #235; KHÔNG
  chạy trên #234 — #234 chết 03:53:47Z trước khi harness bắt đầu 04:04:00Z).
  Bundle trong lúc chạy: harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha (lúc chạy dist là kGV2iAMw ca7c2bf1).
- Lần #235 (04:04:00–04:16:44Z, boot a7258278): ALL DONE
  `ec webkit: 84l10=1 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  1.121 MB, Balloon 4.973.132 kB. Load5 lúc acquire từng pha:
  1,93 / 1,81 / 3,60 / 4,22 / 3,61.
  - webkit 84l10 exit 1 (04:04:00–04:05:53Z JSON; driver 04:04:00–04:05:53Z),
    JSON ok=False (41.052 B, md5 a2b63793). W1 3/3 PASS (delta +1 cả 3,
    hạ-cánh-về-target true); W2 PASS (playhead cuối=30, restart tự nhiên
    Δ=0); **E4 FAIL (tới cuối=false, playing cuối=true,
    restartEndedVideo tại cuối=8 → sau 3 s=10, ct cuối=3,967, ended=false,
    errors=0)**. Chữ ký lần này: phát ĐÚNG realtime (W2 tới 30 sau ~28 s
    tường; E4 ct tới 3,967 sau ~25 s) — KHÁC 261 (ct tiến ~0,13× realtime,
    FAIL ở ct 3,633) nhưng CÙNG HỌ: ct kẹt sát 4 mà không chạm 4,
    ended=false, restart TĂNG trong lúc chờ (8→10, khác 262: 3→3 ổn định).
    **E4 FAIL đơn lẻ 261 TÁI DIỄN — FAIL đo thật, không chạy lại.**
  - webkit 85m4 exit 0 (04:06:08–04:08:41Z), JSON ok=True (98.343 B, md5 47ba4f98).
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart),
    P4 ok=True (delta +1 ×3), P5 PASS (extra 0; seek kẹt dài nhất 30 mẫu
    ~6,0 s — DÀI NHẤT kể từ khi đo P5 (262: 4 mẫu); extra vẫn 0 nên
    verdict không đổi — ghi nhận để 264 đối chiếu).
  - chromium 84l10 exit 0 (04:08:57–04:10:09Z), JSON ok=True (43.765 B,
    md5 8f61b656).
    W1 3/3 PASS (delta +1 cả 3); W2 PASS (playhead cuối=30, Δ=0);
    E4 PASS (tới cuối=true, restartEndedVideo 6 → 6, ct cuối=3,979,
    ended=true).
  - chromium 85m4 exit 0 (04:10:24–04:12:37Z), JSON ok=True (178.543 B, md5 6ccd33be).
    P1–P5 đều PASS, extra 0 ở mọi pha; P5 seek kẹt dài nhất 0 mẫu.
  - **chromium 86n2-hb128 exit 0 (04:12:52–04:16:44Z), JSON ok=True (218.771 B, md5 9c73a819).**
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True,
    P5 PASS (extra 0; seek kẹt dài nhất 0 mẫu), P6 KHÔNG-KẸT (0 restart,
    base=end=8; P6-wait tới 90 s NOT-STUCK, playhead=30, ct=30, paused=true,
    seeking=false, playing=false; P6-after-landing lấy mẫu n=49/50 @10 s,
    lastCt=30, lastPlayhead=30); KẾT QUẢ: KHÔNG FAIL. **PASS thật, không
    measurement failure.**
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 5 pha
  (live_diags=0 ở mọi pha).
- Đối chiếu harness T56-263 — CHƯA ĐẦY ĐỦ (T56 đang chạy lại trên #235 lúc
  T8 nộp — xem dưới):
  - Trên #234 (3/5 rồi bị #54 ngắt): wk 84l10 exit 0, 03:44–03:48Z, JSON
    ok=True (49.083 B): W1 3/3 (delta +1), W2 PASS (playhead 30, Δ=0),
    **E4 PASS (tới cuối=true, ct cuối=4, restartEndedVideo 7 → 7,
    ended=true, errors=0)**. wk 85m4 exit 0, 03:48–03:52Z, JSON ok=True
    (98.997 B): P1–P5 extra 0. cr 84l10 exit 0, 03:52–03:53Z, JSON ok=True
    (44.837 B): W1 3/3, W2 PASS (Δ=0), E4 PASS (ct cuối=4, restart 5 → 5,
    ended=false). cr 85m4 BẮT ĐẦU 03:53:51Z — bị #54 giết giữa chừng
    (log dừng ở acquire/start; không JSON). Log `harness-5pha-263.log`
    của T56 (T8 đọc trực tiếp).
  - Trên #235: launch lần 1 04:12:09Z **LỖI Xvfb :199** ("Server is already
    active for display 199" — Xvfb :199 pid 10069 của T8 còn giữ display
    lúc T56 launch, giữa lúc harness T8 đang chạy; T56 launch TRƯỚC khi
    T8 xong, phá tiền lệ chạy TUẦN TỰ 260/261/262 — T56 tự ghi trong
    LIMITS của họ). Launch lần 2 (retry) bắt đầu **04:20:20Z** (2 s sau
    khi O8 của T8 DONE) — T8 KHÔNG chờ kết quả (hạn nộp sớm 04:35:51Z);
    T56 xác nhận lại trong LIMITS của họ; T10/parent đối chiếu sau.
  - **Bảng đối chiếu T8 (#235) vs T56 (#234, dở dang) — khác boot nên KHÔNG
    đối chiếu trực tiếp từng pha; chỉ ghi nhận:**

| Pha | T8 #235 | T56 #234 (dở dang) |
|---|---|---|
| webkit 84l10 | **1 FAIL** (E4, exit 1, ct 3,967) | **0 PASS** (E4, ct 4, ended=true) |
| webkit 85m4 | 0 PASS (P5 kẹt 30 mẫu) | 0 PASS (P1 extra 0) |
| chromium 84l10 | 0 PASS (E4 ct 3,979, ended=true) | 0 PASS (E4 ct 4, ended=false) |
| chromium 85m4 | 0 PASS (P5 kẹt 0 mẫu) | CHƯA CHẠY (bị #54 ngắt) |
| chromium 86n2 | 0 PASS (P6 KHÔNG-KẸT) | CHƯA CHẠY (bị #54 ngắt) |

  - **Kết luận đối chiếu 263 (T8 đề xuất, parent quyết ở §14.2-263):
    wk 84l10 KHÁC NHAU giữa 2 boot (T56 PASS trên #234, T8 FAIL trên #235);
    verdict đợt theo lần chạy chính của đợt (T8 #235) — tiền lệ 261
    (T8 #229 FAIL vs T56 #230 PASS: chain GÃY theo T8). 84l10-clean 1 → 0
    GÃY theo lần chạy chính của đợt (T8 #235); lần PASS của T56 trên #234
    ghi riêng, không phục hồi chuỗi. 3/3 pha còn lại hai bên đều PASS
    (trên boot khác nhau).**
  - T8 và T56 chạy harness TUẦN TỰ theo tiền lệ — đợt này T56 launch lần 1
    sớm (04:12:09Z, giữa harness T8) nên lỗi Xvfb; lần 2 (04:20:20Z) mới
    đúng tuần tự (sau O8 T8 DONE 04:20:18Z).

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 9 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 4 lần đo m4 trên #235 của T8 (wk + cr);
  T56 wk 85m4 trên #234 cũng P1 extra 0 (đo thứ 5, khác boot). P5 extra 0
  ở cả 4 lần T8 (seek kẹt dài nhất 30 mẫu ~6,0 s ở wk-T8 — dài nhất kể từ
  khi đo P5 nhưng extra vẫn 0, không đổi verdict). (Neo: parent-262 ghi
  "đợt sạch thứ 8 liên tiếp" ở 262; đợt 263 là đợt thứ 9.)
- **86n2 (kẹt P1): chuỗi clean 8 → 9 (đề xuất).** N2 PASS thật trên #235
  (T8: P6 KHÔNG-KẸT, 0 restart; after-landing n=49/50).
  T56 chưa có N2 trên #235 lúc T8 nộp (đang chạy lại) — đối chiếu sau.
- **84l10-clean: 1 → 0 (đề xuất — GÃY lần 2).** wk 84l10 FAIL trên #235
  (T8, owner — E4 ct=3,967, ended=false, restart 8→10). T56 wk 84l10 PASS
  trên #234 (boot đã chết) ghi riêng, không phục hồi chuỗi (tiền lệ 261).
  (Neo: parent-262 đề xuất 0 → 1 ở 262 (chuỗi mới sau GÃY 261); nếu
  parent-262 chấp nhận 0 → 1 thì đợt 263 GÃY 1 → 0; nếu parent-262 giữ 0
  thì chuỗi GIỮ 0 — parent phán ở §14.2-263.)

## §8. Kit đợt 263 (build + re-baseline + sửa wart)

- **Build-kit 263 (02:38–02:39Z, marker kiểm trực tiếp vắng trước khi build):**
  dựng từ kit 262 (chỉ script/py/mjs, KHÔNG copy scratch/log/output của 262)
  bằng `build-kit-263t8.sh` (trong kit): đổi 262→263, boot #234
  (1590cd9a, btime 1796781794 — reboot #53 #233→#234 lúc 02:03:14Z),
  waiter deadline 02:35 → 05:35 (hạn cứng đợt 263).
  26 file script + build-kit: bash -n + python ast + node --check đều sạch;
  0 tham chiếu boot cũ (f0926429/d958ab63/1796774046/1796772843) trong script
  sống; 5pha driver có 6 dòng boot-stamped boot1590cd9a (đúng boot #234 lúc build).
  Kit có 26 file script/py/mjs (25 copy + build-kit + rebaseline-235).
- **Re-baseline #235 sau reboot #54 (03:56:11Z, xem §2):** 5 file đổi,
  backup .bak-boot234, 0 tham chiếu boot cũ trong script sống, bash -n sạch,
  comment boot-check sửa ĐÚNG NGAY (không lặp wart 262 — OLD_COMMENT dùng
  đúng chuỗi hiện tại).
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file selfcheck/fixtures của #234
     (`*-boot1590cd9a.txt`) — là bằng chứng của boot đã chết, giữ nguyên,
     không phải sót re-baseline (cùng mẫu 262 giữ extract #231).
  2. `smoke/` còn 2 file `bootcheck-*-extract.sh` của #234 (test-bootcheck
     sinh ra lúc chạy suite trên #234) — bằng chứng boot đã chết, giữ nguyên.
  3. Driver 5 pha có 3 dòng copy JSON boot-stamped trùng nhau ở mỗi vị trí
     flush (xem §2 LIMITS-260) — `cp` idempotent, không ảnh hưởng bằng chứng.
  4. O8 driver flush kèm chrome-userdata vào kit (23M) — T8 đã xóa bản kit
     sau flush (còn 8,9M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  5. Exec session của T8 (waiter) chết theo #54 (runtime SIGTERM) — lệnh
     chờ proc_436ab119f801 mất kết quả cuối; T8 kiểm lại trạng thái trực
     tiếp, không mất việc (waiter chỉ poll, không ghi gì khi marker hiện).

## §9. Fail-loud 41/41 + các suite khác (F-260-T8-2 — giữ nguyên từ 261/262)

- **Fail-loud: 41/41 PASS, 0 FAIL, 0 SKIP** (lần chạy 1 trên #234,
  02:41:09–02:41:14Z, rc=0; log smoke/test-fail-loud-263t8-boot1590cd9a.log;
  CHẠY LẠI lần 1 trên #235, 03:57:46Z, rc=0 — cùng 41 case như 262
  (T1 +8, T2 +4 với T2a decoy + T2b positive control, T3 4/4, T4 8/8,
  T5 1/1) — không đổi code test đợt này, chỉ đổi boot stamp sang #235.
  Process-scoped pidfile + XVFB_OURS vẫn đứng (kiểm lại qua T1/T2
  trong suite — PASS).
- Các suite khác (trên #234 + #235, đều 0 FAIL):
  - test-bootcheck-waiter **16/16 PASS** (#234 02:41:29Z; #235 03:58:01Z).
  - test-o8gate-glob **9/9 PASS** (#234 02:42:40Z; #235 03:59:12Z).
  - test-waiter-glob **21/21 PASS, 0 SKIP** (chỉ chạy trên #235,
    03:59:27–04:03:29Z, rc=0; không chạy trên #234 vì S1 sắp mở lúc đó —
    chạy sau GO + W1 CLEAR theo lệ 262).
- Không phá test khác: 4 suite trên chạy lại đầy đủ sau khi re-baseline
  (bootcheck + o8gate + waiter đều PASS như 262); harness 5 pha chạy với
  driver đã re-baseline: 4/5 PASS (chỉ wk 84l10 FAIL E4 — xem §6).

## §10. Fixtures / replay / selfcheck / POSTBOOT / ENOSPC (chỉ ghi số — FULL do T5/T2 phán)

- Fixtures #234: rebuild sau khi mở đợt (`rebuild-fixtures-263t8.sh`) exit 0
  (02:40:26Z, TRƯỚC S1), 6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…,
  i7 f05daed8…, h/m4/n2 fbaa3d1a…, g a1fb8549…). Log
  `smoke/fixtures-check-263t8-boot1590cd9a.txt` (md5 09e46b2c).
  Fixtures /tmp MẤT theo reboot #54 (đã rebuild lại trên #235 — xem dưới).
- Fixtures #235: rebuild sau re-baseline (`rebuild-fixtures-263t8.sh`)
  exit 0 (03:56:40Z), 6/6 md5 khớp kỳ vọng đợt 125 (cùng md5 như #234).
  Log `smoke/fixtures-check-263t8-boota7258278.txt` (md5 09e46b2c —
  nội dung log deterministic nên md5 trùng bản #234; file khác tên boot).
- **Selfcheck #234 (02:39:59Z, boot+36m45s, smoke/ 989 B / 471b8461) —
  BOOT TỐI THIỂU, ghi rõ để parent/T10 đối chiếu:** 6/6 lib THIẾU
  (libgstreamer/libEGL/libavif/libdw/libevdev/libevent-2.1.so.7),
  gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg.log 2 dòng, cache 0,
  lists 3, MemAvailable 1.181 MB, Balloon 5.313.016 kB.
  **T56-263 poll0 trên #234 ĐỘC LẬP KHỚP:** FAIL libs + FAIL GST
  (thiếu 5 lib + GST 0 file + 13/13 gói apt — xem `t56-postboot-poll0-1590cd9a.log`).
- Selfcheck #235 (03:57:30Z, boot+3m43s, smoke/ 991 B / efcf2230): 6/6 lib
  THIẾU, gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg.log 2 dòng,
  cache 123, lists 3, MemAvailable 1.305 MB, Balloon 3.674.092 kB.
  (Cache 123 — KHÁC 0 ở #234: cache .deb của T56 repair trên #234 SỐNG QUA
  #54; T8 chỉ ghi số, không phán. Debroot kiểm 04:17Z còn nguyên:
  libgstreamer + 269 plugin GST + 79 libgst*.)
- Replay #229 = FULL — ĐỀ XUẤT FINAL (T5-262); chuỗi FULL 4 → 5 (parent-262).
  Replay #230/#231 → T2-263/T5-263 phán (T8 chỉ ghi số §10).
  (m) #232 = 1 RAW, (m) #233 = 1 RAW (T7-263 kiểm lại KHỚP parent (d)-262
  TỪNG SỐ — T2-263 phán FINAL); (m) #234 RAW = 0 (T01-263 xác nhận độc lập
  — T2-263 phán FINAL khi #234 chết). n (m) 120/142 → 121/143 → 122/144
  (nếu parent chấp nhận cả #232 lẫn #233).
  **ĐÍNH CHÍNH NHÃN (m) — T7-263 §4 (T8 xác nhận):** T5-262 §0/§7 và T8-262
  §2/§14 ghi "(m) #231 RAW = 1" cho triple 14357/58/59 là SAI NHÃN — triple
  này thuộc #232 (legs tính theo btime #232 1796774046; T8 ghi "btime #231
  → legs 53,952 ms" là sai số học). T8-263 dùng nhãn ĐÚNG: (m) #232 RAW = 1.
  **ĐÍNH CHÍNH BOOT_ID #233 — T7-263 §5 ghi SAI:** T7-263 §5 ghi boot #233
  có boot_id `f0926429-392a-43d9-b74e-780ad611928a` — ĐÓ LÀ boot_id của #232
  (T56-262 §2 xác minh 23:55:20–23:55:47Z); boot_id đúng của #233 là
  `9ca26ded-11bf-414a-b92f-b064f475b3f0` (parent (b)-262 kiểm trực tiếp lúc
  đóng 262; T01-263 §1 trích lại). Verdict (m) #233 KHÔNG đổi (legs tính
  theo btime 1796780841 — đúng) — chỉ sai nhãn boot_id.
- POSTBOOT #229 = PASS FINAL (T56-261 xác nhận; T56-263 xác nhận lại —
  cờ POSTBOOT_PASS-4ec0d965 981 B / 340a7061). POSTBOOT #230 = PASS FINAL
  (T56-262 xác nhận — T8-263 kiểm trực tiếp trên đĩa: cờ 1.129 B /
  d6f5c57f). POSTBOOT #231 = UNDETERMINED (parent (g)-262).
  POSTBOOT #232 = PASS FINAL (T56-262 xác nhận — T8-263 kiểm trực tiếp
  trên đĩa: cờ 1.080 B / 0695831e).
  **POSTBOOT #234 = PASS (T56-263 — verify + cờ POSTBOOT_PASS-1590cd9a
  1.489 B / 02a7f4c0, mtime 03:39Z; T8-263 kiểm trực tiếp trên đĩa) —
  CHƯA FINAL lúc T56 viết, nay FINAL-eligible (#234 đã chết theo #54).**
  Chi tiết cờ #234 (T56-263): poll0 FAIL 02:45:04Z (boot+41m50s, thiếu 5 lib
  + GST 0 + 13/13 gói apt, replay CHƯA khởi động); recheck FAIL 03:35:35Z
  (boot+1h32m21s, replay vẫn 0 hoạt động); repair 03:35:59–03:39:11Z
  (apt-get update + cài 13 gói; GST symlink → debroot 269; dpkg 2 → 889;
  cache 0 → 123; lists 3 → 75; gst 0 → 269); verify PASS 03:39:21Z
  (boot+1h36m07s); poll2 byte-identical 03:39:27Z. Replay #234 ĐÌNH TRỆ
  92+ phút (0 hoạt động apt từ boot đến 03:35:35Z) — chậm nhất chuỗi gần đây.
  **POSTBOOT #235 = PASS (T56-263 — verify + cờ POSTBOOT_PASS-a7258278
  1.328 B / 46300636, mtime 04:11Z; T8-263 kiểm trực tiếp trên đĩa) —
  CHƯA FINAL (#235 còn sống lúc nộp).** Chi tiết cờ #235 (T56-263): poll0
  FAIL 03:56:44Z (boot+2m57s, thiếu 5 lib + GST 0 + 13/13 gói apt, replay
  ĐANG CHẠY: apt-get update pid 843 từ 03:54Z); recheck FAIL 04:07:30Z
  (boot+13m43s, libs PASS 5/5 + GST PASS 269 thật, CHỈ THIẾU
  libwebkitgtk-6.0-4 = 12/13); verify PASS 04:10:43Z (boot+16m56s);
  poll2 byte-identical 04:10:50Z. Replay #235: dpkg 2 → 1.569 (md5 f1997cad),
  KHÔNG repair (khác #234). Watcher gen 8 (pid 2789, spawn 03:56:07Z).
  POSTBOOT #233 → T56-263 (poll xác nhận; #233 còn sống lúc đóng 262).
- ENOSPC #235 (theo T2-263 — T8 chỉ ghi quan sát, không phán): lần đầu
  @03:55:46Z trên #235 (boot+1m59s, inotify watch của home-assistant-ensure.service);
  22 dòng "No space left" trong journal #235 lúc 04:20:47Z. EDQUOT: 0 lần mới
  trên journal #235 (T8 kiểm 04:20:47Z); KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
  ENOSPC #234 → T2-263 phán (T01-263: mở 3 @~02:39Z).
- STALE (theo T56-263 — T8 chỉ ghi lại, không phán): T56-263 chưa nộp LIMITS
  lúc T8 nộp nên chưa có số mới. Neo parent-262: STALE GIỮ 24.
- RAM-min 262 đầy đủ → T5-263/T9-263 (T8 chỉ ghi RAM lúc harness bắt đầu
  #235: MemAvailable 1.121 MB, Balloon 4.973.132 kB).
  **ĐÍNH CHÍNH T4-263 §14 (T8 kiểm trực tiếp trên đĩa):** T4-263 §14 ghi
  "uptime -s vẫn 02:03:14Z lúc T4 đóng" + "KHÔNG reboot giữa đợt (81 poll,
  1 boot_id duy nhất)" — SAI PHẠM VI: file LIMITS của T4 mtime 03:56:55Z,
  SAU reboot #54 (03:53:47Z); lúc đó uptime -s = 03:53:47Z, boot_id =
  a7258278. Khẳng định "1 boot_id duy nhất" chỉ đúng trong cửa sổ poller
  (02:40:31–03:40:49Z, 81 poll trên #234). Các verdict của T4 (yên/W1/DECODE
  đo trên #234 trước #54) KHÔNG ảnh hưởng — chỉ sai câu chữ §14 về boot
  lúc đóng.

## §11. Đề xuất đếm cho parent / T10 (§14.2-263)

- (a) **O8 FULL PASS chuỗi 12 → 13** (O8-263 FULL PASS trên #235 + bundle cuối
  kGV2iAMw ca7c2bf1 — cùng bundle 260/261/262/263, 4/4 lần chạy 21/21, xác minh
  độc lập từ JSON; giá trị đo trùng hệt 258–262 — deterministic; gate poll 1
  PASS bằng POSTBOOT thật, không gate-fail).
- (b) **86n2 clean chuỗi 8 → 9** (N2 PASS thật trên #235, T8; P6 KHÔNG-KẸT,
  0 restart; T56 đối chiếu sau khi chạy lại xong).
- (c) **Stall 85m4: đợt sạch thứ 9 liên tiếp** (P1-phaseA không tái diễn —
  extra 0 ở cả 4 lần đo m4 trên #235 của T8; T56 wk 85m4 trên #234 cũng extra 0).
- (d) **84l10-clean chuỗi 1 → 0 (GÃY lần 2 — đề xuất)** (wk 84l10 FAIL trên
  #235, T8 owner; E4 ct=3,967, ended=false, restart 8→10; T56 wk 84l10 PASS
  trên #234 ghi riêng, không phục hồi chuỗi — tiền lệ 261).
- (e) **POSTBOOT #234 = PASS (đề xuất, T56-263), FINAL-eligible** (#234 đã chết
  theo #54); **POSTBOOT #235 = PASS (đề xuất, T56-263), CHƯA FINAL** (#235 còn
  sống); **POSTBOOT #232 = PASS FINAL (T56-262 xác nhận; T8 kiểm trực tiếp
  cờ 1.080 B / 0695831e)**; **POSTBOOT #230 = PASS FINAL (T8 kiểm trực tiếp
  cờ 1.129 B / d6f5c57f)**; **POSTBOOT #233 → T56-263**.
- (f) **Replay #229 = FULL — đề xuất FINAL (T5-262)**; chuỗi FULL 4 → 5;
  **Replay #230/#231 → T5-263/T2-263 phán** (T8 chỉ ghi số §10).
- (g) **STALE theo T56-263** (chưa nộp lúc T8 nộp; neo parent-262 GIỮ 24).
- (h) **(m) #232 = 1 FINAL (đề xuất, T2-263)**; **(m) #233 = 1 FINAL**
  (đề xuất, T2-263); **(m) #234 RAW = 0** (T01-263 xác nhận độc lập);
  **n (m) 120/142 → 121/143 → 122/144**
  (nếu parent chấp nhận cả #232 lẫn #233).
- (i) **ENOSPC #235 → T2-263 phán** (T8 chỉ ghi quan sát §10: 22 dòng,
  lần đầu @03:55:46Z); **EDQUOT: 0 lần mới trên journal #235**; KHÔNG gộp
  EDQUOT vào chuỗi ENOSPC.
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T2-263/parent.**
- (k) **CA #95 CHƯA PHÁN** (T7-263, run 73bcb82d đang chạy — T7-264/parent phán
  khi run kết thúc); **F-218 47** (parent-262).
- (l) **Reboot #53 (#233→#234, 02:03:14Z) — parent CHƯA phán (T01-263 xác minh
  độc lập 12/12)**; **Reboot #54 (#234→#235, 03:53:47Z) — T8 CHỈ GHI BẰNG
  CHỨNG (§2/§14), KHÔNG PHÁN THẬT/KHÔNG (parent quyết)**; #234 sống 6.633 s.
  Chuỗi reboot không lên kế hoạch 53 → 54.
- (m) **DECODE 129 → 130 (đề xuất, P3-263/T4-263 — T8 không phán số).** T8 chỉ ghi:
  0 lần ghi repo-1 của T8 trong cửa (F-260-T8-1 KHÔNG lặp lại); S1
  [02:45:23Z, 02:48:21Z], G1 10 s, D1 [02:48:25Z, 03:25:11Z], GO 03:25:11Z
  (P3-263); W1-1 [03:40:51Z, 03:44:25Z], 1 cửa SẠCH (T4-263).

## §12. Trạng thái nộp + nợ / mở

- T8-263 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round263-t8.txt` (xem §13). **LIMITS này viết XONG TRƯỚC khi tạo
  .done; KHÔNG sửa LIMITS sau .done** (bài học (p)(9)-261 — đợt này 0 lần
  sửa sau .done).
- Các luồng 263 đã nộp lúc T8 đóng (theo docs/ lúc ~04:21Z): P1, P3, T01, T1,
  T4, T7 (đều có .done). Chưa nộp: P2, P4, T2, T5, T56, T9, T10 (closer).
  T56-263 đã chạy xong postboot #234 + #235 (cờ PASS cả hai boot) và đang
  chạy lại harness trên #235 từ 04:20:20Z (T8 đối chiếu đầy đủ từ JSON/log
  của T56 khi họ nộp — xem §6); T56 chưa nộp LIMITS lúc T8 nộp nên số liệu
  T56 trong §6 là T8 trích trực tiếp, T56 xác nhận lại trong LIMITS của họ.
- Nợ cho 264 (từ LIMITS này): T56-264 xác nhận POSTBOOT #233 + POSTBOOT #234
  FINAL + POSTBOOT #235 FINAL (khi #235 chết) + watcher kiếp 9 + STALE;
  T2-264 phán (m) #234 FINAL + ENOSPC #234/#235 + Replay #232/#233/#234/#235;
  T5-264 phán Replay #232/#233/#234/#235 FULL + pin #232/#233/#234/#235 +
  RAM-min 263 đầy đủ + B2 #74 / live #82; T7-264 phán CA #95 khi run 73bcb82d
  kết thúc; T8-264 đối chiếu harness T56-263 đầy đủ (khi T56 nộp LIMITS) +
  kiểm lại E4 webkit + O8 trên bundle cuối 264; parent phán Reboot #53 +
  Reboot #54 THẬT/KHÔNG + chuỗi 84l10-clean 1 → 0.
- Wart kit (ghi nhận, không ảnh hưởng verdict): xem §8 (5 mục) + comment
  boot-check sửa ĐÚNG NGAY (§2).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 16 lần, 16 PASS +
  0 FAIL; trong cửa DECODE/W1: 0 lần ghi repo-1, 0 vite/webkit load). Không sửa
  aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- Harness **4/5 PASS trên #235** (T8; chỉ wk 84l10 FAIL E4 — ct=3,967,
  ended=false, restart 8→10; T56 3/5 trên #234 rồi bị #54 ngắt, wk 84l10
  PASS trên #234; T56 đang chạy lại trên #235): **E4 webkit TÁI PHÁT**
  (lần 2 sau 261 — FAIL đo thật, không chạy lại). O8-263 **FULL PASS**
  trên boot #235 + bundle cuối kGV2iAMw ca7c2bf1 (4/4 lần chạy 21/21 trên
  cùng bundle, xác minh độc lập từ JSON; giá trị đo trùng hệt 258–262 —
  deterministic; gate poll 1 PASS bằng POSTBOOT thật). 86n2 chuỗi 8→9;
  stall 85m4 sạch đợt thứ 9; 84l10-clean chuỗi mới 1→0 GÃY (đề xuất).
  Reboot #54 giữa đợt (T8 ghi bằng chứng, không phán); kit re-baseline sang
  #235 xong trước harness. Fail-loud 41/41 + 3 suite kia đều sạch lần 1
  (trên cả #234 lẫn #235). EDQUOT 0 lần mới trên journal #235; disk 48G trống
  lúc 04:20Z.
- Nộp cờ: (1) `docs/PHASE9_ROUND263_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND263_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round263-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-t8/`):
  `o8-263t8.log` (FULL PASS), `o8-lock.log`, `phase-gate-263t8.log`,
  `harness-5pha-263.log` (4/5), `o8-webkit/`, `o8-chromium/` (chrome-userdata
  ĐÃ XÓA — xem §5), `smoke/` (log + JSON harness #235 boot-stamped +
  selfcheck 2 boot + fixtures 2 boot + 4 test suite + baseline #235 +
  wait-gate log), `build-kit-263t8.sh`
  (+ re-baseline #235 trong `rebaseline-235-263t8.py` + backup .bak-boot234).

## §14. BỔ SUNG — Xác minh reboot #54 theo checklist (trực tiếp trên đĩa — KHÔNG phán)

- Reboot #54 xảy ra sau khi T8 đã xong việc trên #234 (fixtures + selfcheck
  #234 + 3 suite nhanh xong 02:43Z; waiter đang chờ T4 .done + postboot)
  và trước khi harness bắt đầu (04:04:00Z) — T8 phát hiện lúc kiểm lại
  03:54:53Z (waiter bị SIGTERM theo reboot, runtime delivery) và kiểm LẠI
  độc lập lúc 03:56:11Z theo đúng checklist — kết quả dưới đây
  (chỉ bằng chứng, KHÔNG kết luận THẬT/KHÔNG — parent quyết):
  - btime = **1796788427** (= 03:53:47Z) — `/proc/stat`.
  - boot_id = **a7258278-1fa8-4bb8-a2e3-01990d43d69f** — `/proc/sys/kernel/random/boot_id`.
  - uptime -s = **2026-12-09 03:53:47**; uptime 1 phút lúc 03:54:53Z.
  - /proc/1 = **2026-12-09 03:54:05.043Z** (PID 1 start, 18,04 s sau btime).
  - journal: `journalctl --list-boots` CHỈ CÓ idx 0 = a7258278, first entry
    03:54:05Z, last entry 03:54:52Z lúc kiểm — **journal #234 ĐÃ MẤT (reset)**.
  - #234 sống **6.633 s** (1796788427 − 1796781794 = 1h50m33s).
  - /tmp wipe: ls /tmp TRỐNG HOÀN TOÀN lúc 03:55:17Z (chỉ còn socket dir hệ
    thống sau đó); fixtures T8 rebuild 02:40Z + /tmp/t8-263-run đều mất.
  - Kernel KHÔNG đổi: 7.0.0-56-generic (cả #234 lẫn #235).
  - **Không có reboot #55** (vẫn #235 lúc 04:21Z).
  - P3 driver-263 KHÔNG bị #54 giết (driver xong 03:25:11Z, GO trước #54
    28m36s); T56 harness #234 bị giết giữa cr 85m4 start 03:53:51Z;
    P1 F rep2 bị giết giữa phase seek (SIGTERM; main phase còn nguyên);
    exec duy nhất của T8 chết theo #54 là waiter chờ (chỉ poll trạng thái,
    không mất việc).
  - **Loại reboot: T8 KHÔNG PHÁN** (parent quyết — T2-263/T01-263 cùng lập
    trường đợt này). Bằng chứng phân biệt theo tiền lệ #51 (run đang chạy
    bị requeue): run 73bcb82d (run mở đợt 263) — T01-263/T7-263 kiểm muse.db:
    dispatch 02:35:51Z SAU #53, KHÔNG bị requeue bởi #53; quanh #54 KHÔNG có
    triple requeue (run 73bcb82d đang chạy lúc #54? — T2-263/T01-263 kiểm;
    T8 KHÔNG kiểm muse.db đợt này, chỉ ghi nhận (m) #234 RAW = 0 theo
    T01-263 xác nhận độc lập).
- Chuỗi O8 neo **11 → 12 theo đề xuất parent-262 — T8 KHÔNG phán lại**; đề xuất 263
  là 12 → 13 (xem §11(a)).
