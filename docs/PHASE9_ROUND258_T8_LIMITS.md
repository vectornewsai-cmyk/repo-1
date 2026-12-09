# T8-258 — O8 FULL trên bundle cuối frame-2 + harness 5/5 + gate — ĐỢT 258

- Mở đợt: 11:35:51Z 08/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z. Nộp: 12:5xZ.
- Boot mở đợt #223 (btime 1796728219 = 11:10:19Z, boot_id 01d82b30-8cbf-4717-8637-dcf1f78bb85f).
  **Reboot #43 giữa đợt** (~11:42:49Z) → boot #224 (btime 1796730169, boot_id
  246141d5-b95c-43b6-84c9-afc1d1fd7c54). Đợt 258 ĐÓNG TRÊN #224.
- Gate-check trước khi ghi LIMITS này: 12:50:27Z PASS 2/2 (W1+DECODE vắng),
  boot=246141d5 btime=1796730169.
- Neo parent-257: agg-257 95.228 B / md5 5c22c701, ĐỢT SẠCH #38, (q) parent-257 = 49;
  r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785. O8 FULL PASS chuỗi 7 (GIỮ —
  pass 257 trên bundle TIME, không tính); 84l10-clean chuỗi 8; 86n2-P1 clean chuỗi 3;
  DECODE 101; STALE 22; Marker 147; n (m) 114/132; F-218 42; ENOSPC chuỗi 124;
  OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **O8-258 trên #224** | **FULL PASS trên bundle cuối frame-2** — webkit attempt1 21/21 (12:46:25–12:47:25Z), webkit attempt2 21/21 (12:47:31–12:48:30Z), chromium 21/21 (12:48:35–12:49:29Z); exit 0/0/0. Bundle **5f134995** (`index-CRvYlVlt.js`, 1.811.983 B, P1-258 run B, MODE frame). Chuỗi O8 FULL PASS **7 → 8 (đề xuất)** |
| Harness #224 (12:30:01–12:43:09Z) | **5/5 PASS — lần đầu đầy đủ kể từ trước 257** — wk 84l10 exit 0, wk 85m4 exit 0, cr 84l10 exit 0, cr 85m4 exit 0, cr 86n2 exit 0 |
| 86n2 (kẹt P1) | **Chuỗi clean 3 → 4 (đề xuất)** — N2 PASS thật trên #224 (P6-wait 90 s + 95 s NOT-STUCK + P6-after-landing n=47/50) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 4 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 2 lần đo m4; cr P5 +2 chỉ là ended-at-duration ct=30 (hết clip) |
| 84l10-clean | **8 → 9 (đề xuất)** — wk + cr 84l10 đều PASS trên #224, 0 measurement failure đợt này |
| POSTBOOT #224 | **PASS (đề xuất, CHƯA FINAL — #224 còn sống)** — T56-258 verify 12:23:26Z, 816 B / md5 66a96618; cờ `POSTBOOT_PASS-246141d5` 12:23:41Z, 728 B / md5 687f8df4 (T8 kiểm độc lập, xem §10) |
| POSTBOOT #223 | **KHÔNG PASS — verdict khóa** (T56-258: poll0 FAIL + replay chết theo reboot #43 trước verify) |
| POSTBOOT #222 | **PASS FINAL (T56-258 xác nhận)** — #222 đã chết theo reboot #42 |
| Replay #224 | Chỉ ghi bracket + số (xem §10); FULL hay không → T5-258/T2-258 phán |
| F-251-T8-1 | **Trên #224: 16/16 + 9/9 + 21/21 + 29/29** (xem §9 — fail-loud +1 của #222 ĐÃ GIẢI: 29 là số ổn định) |
| EDQUOT | **0 lần mới trong đợt 258** (T8 không quan sát; T56-258 đồng thuận: 0 lỗi quota trên #224) |
| DECODE-258 | **0 lần ghi vào repo-1** trong cửa; 0 vite/webkit load trong cửa |

## §2. Reboot #43 + re-baseline sang #224

- #223 chết ~11:42:49Z (sống 1.950 s = 32m30s — NGẮN NHẤT trong chuỗi gần đây);
  #224 btime 1796730169, boot_id 246141d5-b95c-43b6-84c9-afc1d1fd7c54.
  Bằng chứng reboot THẬT (T01-258 §12 + T7-258 §12, T8 trích — không tự phán lại):
  triple requeue eids 14219/14220/14221 @11:43:45.510/.614/.662Z cho run f07ed8aa
  (chính lượt worker đợt 258), legs 56,510/56,614/56,662 ms; mọi tiến trình #223 chết
  (apt-get pid 878 của replay #223 chết); /tmp WIPE lần 5; journal chỉ idx 0 = #224.
- Reboot #43 giết exec nền của T8 lúc ~11:42:49Z (runtime restart — session
  proc_bc3eb221e774 mất kết quả cuối xác nhận; xem §9). Không mất bằng chứng:
  mọi evidence T8 trên /home/hatch bền; /tmp chỉ chứa scratch đã flush một phần
  (test log 2/4 đã có trong smoke/).
- Re-baseline 11:44:01–11:44:19Z: sed toàn bộ kit 258 (trừ build-kit):
  01d82b30-8cbf-4717-8637-dcf1f78bb85f → 246141d5-b95c-43b6-84c9-afc1d1fd7c54;
  1796728219 → 1796730169; 01d82b30 → 246141d5 (kể cả hậu tố boot-stamped JSON
  trong driver 5 pha). Backup trước re-baseline: `o8-driver-258t8.sh.bak-boot223`,
  `run-webkit-258t8-5pha.sh.bak-boot223`, `phase-gate-258t8.sh.bak-boot223`.
  Mọi driver EXPECT_BOOT=246141d5; bash -n sạch. Fixture default boot → #224.
- Kết quả trên #223 vẫn giữ làm bằng chứng (xem §9): selfcheck #223 (991 B),
  test-bootcheck-waiter 16/16, test-o8gate-glob 9/9 (11:40–11:42Z);
  test-waiter-glob + test-fail-loud trên #223 KHÔNG có kết quả (giết giữa chừng
  bởi reboot #43 — không suy diễn số từ lần chạy dở).

## §3. DECODE-258 + W1-258 — 0 lần ghi vào repo-1

- Cửa DECODE-258 (theo T56-258 §1/§6): DAT 11:49:49Z → GO 12:20:59Z (31m10s),
  5 attempt của P3-258 đều exit=0. Marker file `hidden_files/DECODE-MEASURING`
  T8 quan sát: HIỆN từ 11:46:30Z (sớm hơn DAT ~3 phút — S1 setup trước D1),
  VẮNG trở lại lúc waiter kiểm 12:21:02Z (khớp GO 12:20:59Z trong vài giây).
- Cửa W1-258: marker `W1-ACTIVE` (cả 3 đường) HIỆN 12:25:04Z → VẮNG lúc waiter
  kiểm 12:29:38Z (~4,5 phút — T4-258 attempt1 yên #123).
- T8 KHÔNG ghi gì vào repo-1 trong cả hai cửa; không chạy vite/webkit load
  trong cửa. Bằng chứng tuân thủ:
  - test-waiter-glob lần 1 trên #224 (11:45–11:47Z): PASS=11 SKIP=7 — 7 khối
    SKIP đúng vì marker DECODE hiện lúc 11:47:03Z (per-block marker-gate hoạt động).
  - test-fail-loud lần 1 (11:47:03Z): PASS=8 SKIP=4 — 4 khối SKIP vì DECODE.
  - test-fail-loud lần 2 (12:25:14Z): PASS=8 SKIP=4 — 4 khối SKIP vì W1 hiện
    lúc 12:25:14Z (T4/T5 blocks). Cả hai lần đều chạy lại đầy đủ sau khi marker
    vắng (xem §9). `find` kiểm 11:47:09Z: 0 file của T8 sửa trong cửa DECODE
    (chỉ T01 LIMITS của luồng khác).
  - Harness + O8 đều phase-gate trước mỗi pha/lần chạy (kiểm=17+? — xem §7/§5).

## §4. Handoff T56-257b / T8-256b — đã đóng ở 257, không còn tồn đọng

- T56-256b REPAIR #221 + T8-256b O8 #221 KHÔNG CHẠY đã chốt ở §14.2-257
  (parent (g)/(d)-257). Không còn việc tồn đọng nào chuyển sang 258 từ hai
  luồng này. T56-257b watcher-257b pid 15967 CHẾT theo reboot #42 (T01-258 §10);
  watcher-258 pid 24590 (T56-258, spawn 12:23:41Z, END 14:35:51Z) ĐANG CHẠY —
  T8 KHÔNG spawn thêm watcher.

## §5. O8-258 trên #224 — FULL PASS (bundle cuối frame-2 5f134995)

- Gate: poll 1 PASS 12:46:24Z — cờ `POSTBOOT_PASS-246141d5` thấy ở
  `hidden_files/round258-t56/` (T8 kiểm độc lập: 728 B / md5 687f8df4;
  verify/poll2/watcher cùng md5 66a96618 — xem §10); gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1519. Lock vite t8-round258 acquire 12:46:22Z (T4 không
  giữ lock, load5=2,71); nhả sạch sau chạy (lock TRỐNG lúc 12:49:29Z;
  curl5560=200 sau release — vite preview còn đáp, curl5554=000).
  Phase-gate O8: kiểm 8 lần PASS, hold 0, mid-window 0 (log `phase-gate-258t8.log`:
  o8-acquire → o8-chromium → o8-end-flush, kiem lan 1–8, 0 MARKER-HOLD).
- Bundle lúc chạy: `index-CRvYlVlt.js` md5 **5f134995b367bd5c2fdd30239df4fc2e**,
  1.811.983 B, P1-258 run B, MODE frame. index.html trỏ đúng CRvYlVlt.
  **Xác minh md5 5 lần quanh cửa sổ O8 đều giống hệt:** 12:45:52Z (flip),
  12:46:18Z (trước chạy), 12:48:28Z (giữa chạy), 12:49:36Z (sau chạy),
  12:50:03Z (sau ghi LIMITS-gate). **P1 KHÔNG rebuild trong lúc O8 chạy**
  (run B đang ở phase probe MAIN — probe không build lại dist; chỉ bước build
  đầu run mới flip dist — xem run258.sh).
- **Caveat (ghi rõ): P1-258 CHƯA NỘP khi O8 chạy** — run B probe MAIN đang chạy
  lúc 12:49:54Z (shaky720/stab15@3); run C (MODE off) có thể build sau và flip
  dist sang bundle thứ ba. Bundle đó là bundle THÍ NGHIỆM (control off), KHÔNG
  phải bundle giao: bundle giao theo parent (m)-257 là frame-2 (REVERT) —
  chính bundle đã đo ở đây. Nếu parent/T10 coi run C mới là bundle cuối thì
  O8 phải chạy lại trên bundle đó; T8 ghi rõ tiền đề để parent quyết.
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (12:46:25–12:47:25Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B, md5 dbcf9944), run stamp 2026-12-08T12-46-25, bootId 246141d5,
    pid 42549 — **21/21 pass, 0 fail**. S4 mask tĩnh t=1/t=5 blob=(0.3546,0.5004)
    (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194 (t=1 x=0.4031, t=5 x=0.5973);
    S5(a2) lúc phát blob x=0.3789 (kỳ vọng 0.3787); E0 0 lỗi JS.
    Giá trị đo TRÙNG HỆT attempt1 đợt 257 trên bundle TIME — deterministic.
  - WebKit attempt2 exit 0 (12:47:31–12:48:30Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 a3dcdd9c), stamp 12-47-31, pid 43326 — **21/21 pass, 0 fail**
    (giá trị đo trùng attempt1 — deterministic).
  - Chromium control exit 0 (12:48:35–12:49:29Z): `o8-clicktest-report-chromium.json`
    (12.403 B, md5 45d0f3b8), stamp 12-48-35, pid 44361 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm; S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.4315 (kỳ vọng 0.4315).
  - O8 DONE 12:49:29Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-258 = FULL PASS trên bundle cuối frame-2. Chuỗi 7 → 8 (đề xuất,
    parent quyết ở §14.2-258).** Đây là lần pass đầu tiên trên bundle ĐÚNG
    bundle giao kể từ đợt 255 (tiền lệ 255: bundle cuối byte-identical mới tính).
- Bằng chứng O8 (kit `hidden_files/round258-t8/`): `o8-258t8.log` (20.947 B),
  `o8-lock.log` (295 B), `phase-gate-258t8.log`, `o8-webkit/` (2 JSON attempt +
  12 PNG + bridge/vite log), `o8-chromium/` (3 JSON + 9 PNG + bridge/chrome/vite
  log + 2 mp4 + track JSON). **chrome-userdata trong kit ĐÃ XÓA sau flush**
  (24M → 1,2M — bài học đứng: KHÔNG copy chrome-userdata; profile không chứa
  bằng chứng đo; JSON/PNG/log còn nguyên).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  51G trống theo T56-258 lúc 12:25:07Z).

## §6. Harness 5 pha trên #224 — 5/5 PASS (lần đầu đầy đủ kể từ trước 257)

- Driver `run-webkit-258t8-5pha.sh`, 12:30:01–12:43:09Z, boot 246141d5.
  ALL DONE: `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. Bundle trong lúc chạy: dist là
  6d3aec53 (TIME, P1-258 run A) tới 12:45:52Z — flip sang frame-2 SAU khi
  harness xong; harness dùng vite dev (src) nên md5 dist không ảnh hưởng các pha.
- webkit 84l10 exit 0 (12:30:05–12:32:19Z), JSON ok=True
  (12:30:07.935–12:32:13.490Z). W1 3/3 PASS (delta +1, hạ-cánh-về-target true;
  lần1 ct=2,501, lần2 ct=5,603, lần3 ct=2,996); W2 PASS (playhead cuối=30,
  restart tự nhiên Δ=0); E4 PASS (tới cuối=true, restartEndedVideo 3 → 3).
- webkit 85m4 exit 0 (12:32:34–12:34:55Z), JSON ok=True
  (12:32:35.020–12:34:54.066Z). P1 PASS (extra 0), P2 PASS (reset 904 ms,
  extra 0), P3 PASS (0 restart), P4 3/3 PASS (delta +1, hạ-cánh-về-target true),
  P5 PASS (longest stuck seek 0 mẫu, extra 0).
- chromium 84l10 exit 0 (12:35:11–12:36:22Z), JSON ok=True
  (12:35:12–12:36:15.625Z). W1 3/3 PASS (lần1 delta +1, lần2 delta +2 — bắn lặp
  do ghi đè ended còn bật, artifact test như các đợt trước, hạ-cánh-về-target
  true; lần3 delta +1).
- chromium 85m4 exit 0 (12:36:37–12:38:49Z), JSON ok=True
  (12:36:38.376–12:38:39.987Z). P1 PASS (extra 0), P2 PASS (reset 512 ms,
  extra 0), P3 PASS (0 restart), P4 3/3 PASS (delta +1/+2/+2,
  hạ-cánh-về-target true), P5 CÓ-RESTART (+2) — cả 2 đều `ended-at-duration`
  ct=30/dur=30 (hết clip 30 s — hành vi cuối clip, không phải stall giữa clip;
  cùng chữ ký với wk #221 P5 extra 1 ở 257). Driver verdict ok=True.
- **chromium 86n2-hb128 exit 0 (12:39:04–12:43:09Z), JSON ok=True
  (12:39:05.395–12:43:01.015Z).** P1 PASS (extra 0), P2 PASS (reset 509 ms,
  extra 0), P3 PASS (0 restart), P4 3/3 PASS (delta +1, hạ-cánh-về-target true),
  P5 PASS (longest stuck seek 0 mẫu, extra 0), P6-wait trọn 90 s + 95 s
  NOT-STUCK (playhead=30, ct=30, paused=true, seeking=false, playing=false),
  P6-after-landing lấy mẫu đủ (n=47/50, lastCt=30, lastPlayhead=30);
  KẾT QUẢ: KHÔNG FAIL. **PASS thật, không measurement failure.**
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 5 pha
  (live_diags=0 ở mọi pha). RAM lúc bắt đầu: MemAvailable 2.155 MB,
  Balloon 3.143.156 kB (thấp hơn hẳn #223 lúc đo 4.632.596 kB — headroom lớn).

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 4 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 2 lần đo m4 trên #224 (wk + cr); P5 extra
  duy nhất ở cr là 2 ended-at-duration ở ct=30 (hết clip), không phải stall.
  (Neo: parent-257 ghi "đợt sạch thứ 3 liên tiếp" ở 257; đợt 258 là đợt thứ 4.)
- **86n2 (kẹt P1): chuỗi clean 3 → 4 (đề xuất).** N2 PASS thật trên #224
  (P6 90 s + 95 s + after-landing đầy đủ). Không có measurement failure nào
  đợt này — lần pass sạch nhất kể từ khi chuỗi bắt đầu.
- **84l10-clean: 8 → 9 (đề xuất).** wk 84l10 PASS + cr 84l10 PASS trên #224,
  W1 3/3 cả hai engine, 0 browser chết, 0 timeout. Khác 257 (wk 84l10 #222
  timeout = measurement failure, chuỗi GIỮ 8): đợt này không có failure đo
  lường nào nên chuỗi TĂNG.

## §8. Tách scratch theo boot — bài học 257 đã áp dụng, ĐÃ CHỨNG MINH

- Driver 5 pha 258 đã vá (build-kit-258t8.sh): sau mỗi lần flush scratch của
  một pha, copy JSON của pha đó sang `smoke/attempt1/` với tên có hậu tố
  boot — `webkit-84l10-boot246141d5-*.json`, `webkit-85m4-boot246141d5-*.json`,
  `chromium-84l10-boot246141d5-*.json`, `chromium-85m4-boot246141d5-*.json`,
  `chromium-86n2-hb128-boot246141d5-*.json` (5 file, đã kiểm trên đĩa).
  Nếu reboot xảy ra giữa đợt và pha chạy lại trên boot mới, bằng chứng pha cũ
  không bị ghi đè (wart 2 của 257 đã sửa). Lần này chỉ có 1 boot chạy harness
  (#224) nên chưa có va chạm thực tế để chứng minh, nhưng cơ chế đã có mặt.
- Kit 258 KHÔNG copy scratch/log/output của 257 (chỉ script/py/mjs) —
  build-kit whitelist như 257.

## §9. F-251-T8-1 kiểm chứng lại (cả 2 boot) + fail-loud +1 ĐÃ GIẢI

- **Trên #223 (11:40–11:42Z, trước reboot #43):** test-bootcheck-waiter
  **16/16 PASS**; test-o8gate-glob **9/9 PASS** (driver dirs 31, G5b hai danh
  sách giống hệt, G6 poll-PASS chấp nhận, G7 CHUA DU loại, G8 prefix sai loại).
  test-waiter-glob + test-fail-loud KHÔNG có kết quả — exec nền bị giết giữa
  chừng bởi reboot #43 (runtime restart, session proc_bc3eb221e774 mất kết quả
  cuối; log chỉ còn tới header waiter-glob). Không suy diễn số từ lần chạy dở.
- **Trên #224:** test-bootcheck-waiter **16/16 PASS** (11:45:57Z);
  test-o8gate-glob **9/9 PASS** (11:46Z); test-waiter-glob **21/21 PASS**
  (lần chạy đầy đủ 12:25Z — lần 1 lúc 11:45–11:47Z chỉ 11/21 + 7 SKIP vì marker
  DECODE hiện, đã chạy lại đầy đủ sau GO); test-fail-loud **29/29 PASS**
  (lần chạy đầy đủ 12:29:49Z — lần 1 lúc 11:47:03Z chỉ 8/29 + 4 SKIP vì DECODE;
  lần 2 lúc 12:25:14Z chỉ 8/29 + 4 SKIP vì W1; lần 3 đầy đủ, 0 SKIP).
- **Fail-loud +1 ĐÃ GIẢI:** #221 = 29/29, #222 = 30/30, #224 = 29/29 (đầy đủ,
  0 SKIP). Số 29 là số ổn định trên 2/3 boot; 30/30 của #222 là ngoại lệ
  (case chỉ chạy theo trạng thái môi trường trên boot đó — script không đổi
  giữa các lần chạy). T8 ghi số đo đúng như chạy; parent không cần điều tra thêm
  trừ khi muốn biết case thứ 30 là gì (ghi nhận, không suy diễn).
- Selfcheck #223 (11:40Z): boot trần — 6/6 lib THIẾU, GST dir 0, libgst* 0,
  gst-inspect vắng, dpkg.log 2 dòng, apt cache 181, lists 3. File
  `smoke/selfcheck-postboot-258t8-boot01d82b30.txt` (991 B).
- Selfcheck #224 (11:44:19Z, boot+1m30s): boot trần — 6/6 lib THIẾU, GST dir 0,
  libgst* 0, gst-inspect vắng, dpkg.log 2 dòng, apt cache 181, lists 3. File
  `smoke/selfcheck-postboot-258t8-boot246141d5.txt` (991 B).
  (Đối chiếu: selfcheck #222 lúc 09:46:35Z cũng 6/6 thiếu, cache 181, lists 3 —
  cache 181 SỐNG qua cả 3 reboot #41/#42/#43.)

## §10. Fixtures / replay #224 (chỉ ghi số — FULL do T5-258/T2-258 phán)

- Fixtures #224: rebuild sau reboot (`rebuild-fixtures-258t8.sh`) exit 0
  (11:44:46Z), 6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…, i7 f05daed8…,
  h/m4/n2 fbaa3d1a…, g a1fb8549…). Log `smoke/fixtures-check-258t8-boot224.txt`.
- Replay #224 (theo T56-258 LIMITS — T8 chỉ ghi lại, không phán): đóng băng
  11:43:50Z → 11:57:03Z (13m13s, apt-get update chậm — giống #222 đóng băng
  10m31s, #47 ~12 phút) → cài xong 11:57:03Z. Bracket **(boot+1m01s,
  boot+14m14s]**: apt đầu 11:43:50Z, cài xong 11:57:03Z (`libc-bin` cuối);
  dpkg 2 dòng md5 6fad002c → **1.519 dòng md5 8e203680**; cache 181 → 181
  (SỐNG qua #42 + #43); lists 3 → 32; gst 0 → 269; 0 apt/dpkg chạy từ ~11:57Z.
  **KHÔNG repair** (replay tự đủ, khác #221 phải --repair). T56-258 poll0 #224
  FAIL 11:44:18Z (boot+1m29s, 1.146 B / md5 08701200; libs 0/5, GST thiếu,
  apt 0/13; `apt-get update` pid 838 đang chạy).
- POSTBOOT #224 (T56-258): verify PASS 12:23:26Z, boot+40m37s, exit 0, 816 B /
  md5 66a96618 (libs 5/5, GST 269 = debroot 269, apt 13/13; boot vẫn 11:42:49Z,
  không reboot giữa poll0 và verify); poll2 byte-identical verify; watcher
  check-only (`t5-postboot-poll0-246141d5.log`) byte-identical (ba nguồn cùng
  một md5). Cờ `POSTBOOT_PASS-246141d5` (728 B / md5 687f8df4) ghi 12:23:41Z —
  **T8 kiểm độc lập khớp**: cờ 728 B / 687f8df4, verify = poll2 = watcher =
  816 B / 66a96618. REPLAY_DONE 12:23:41Z; watcher-258 pid 24590 ĐANG CHẠY
  (spawn 12:23:41Z, END 14:35:51Z → T56-259 tiếp quản; KHÔNG spawn thêm).
  Lưu ý: verify lần đầu 12:01:58Z rơi TRONG cửa DECODE — T56-258 đã TỰ XÓA và
  chạy lại sau GO, bản chạy lại byte-identical (F-258-T56-8).
- POSTBOOT #223 KHÔNG PASS (T56-258 F-258-T56-4 — verdict khóa: poll0 FAIL
  11:39:49Z + replay chết theo #43 trước verify; không có poll1/verify/poll2/cờ
  nào cho #223). POSTBOOT #222 PASS FINAL (T56-258 xác nhận — verify PASS
  09:57:47Z + #222 chết 11:10:19Z).
- ENOSPC #224 (điểm mở cho T2-258, theo T56-258): 3 @11:47:45Z → 21 @12:23:50Z
  (dòng đầu 11:44:44Z boot+1m55s; cadence ~70 s, khớp mẫu #221/#222).
  ENOSPC #223: 3 @11:39Z → 4 @11:44Z (T01-258 §3) — close → T2-258.
- (m) #223 = 0 FINAL (T2-258 — 0 requeue trong cửa sổ đầy đủ; tiền lệ boot #112);
  (m) #224 RAW = 1 (triple 14219/14220/14221 @11:43:45Z, legs 56,510/56,614/56,662
  ms — T01-258 §12 + T7-258 §7; T2-259 phán FINAL khi #224 chết);
  n (m) đề xuất 114/132 → 115/134 (#222 = 1, #223 = 0 — T2-258).

## §11. Đề xuất đếm cho parent / T10 (§14.2-258)

- (a) **O8 FULL PASS chuỗi 7 → 8** (O8-258 FULL PASS trên #224 + bundle cuối
  frame-2 5f134995, 3/3 lần chạy 21/21). Caveat: P1-258 chưa nộp lúc O8 chạy
  (xem §5); parent quyết.
- (b) **86n2 clean chuỗi 3 → 4** (N2 PASS thật trên #224, 5/5 harness).
- (c) **Stall 85m4: đợt sạch thứ 4 liên tiếp** (P1-phaseA không tái diễn).
- (d) **84l10-clean chuỗi 8 → 9** (wk + cr 84l10 đều PASS trên #224, 0
  measurement failure).
- (e) **POSTBOOT #222 = PASS FINAL** (T56-258 xác nhận); **POSTBOOT #223 =
  KHÔNG PASS** (verdict khóa); **POSTBOOT #224 = PASS (chưa FINAL)** —
  #224 còn sống lúc đóng.
- (f) **Replay #224: chỉ bracket + số (§10); FULL → T5-258/T2-258 phán.**
  **Replay #223 = KHÔNG HOÀN THÀNH** (replay chạy ~7 phút rồi bị giết theo #43
  — T01-258 §12; T5-258 phán).
- (g) **STALE 22 → 23** (đề xuất T56-258: +1 orphan từ reboot #42,
  t8-round257 10:36:07Z port 5560 — CHÍNH lock O8 của T8-257; không orphan mới
  do reboot #43); **Marker 147 → 149** (đề xuất T01-258/T56-258 đồng thuận,
  chỉ +#223, +#224 — cả hai survey 12/12 trong đợt 258; #222 KHÔNG cộng —
  chưa từng survey 12/12).
- (h) **(m) #222 = 1 FINAL** (T2-258 đề xuất); **(m) #223 = 0 FINAL** (T2-258
  đề xuất); **(m) #224 RAW = 1** (T2-259 phán FINAL khi #224 chết);
  **n (m) 114/132 → 115/134** (đề xuất T2-258/T7-258).
- (i) **ENOSPC #222 = UNDETERMINED FINAL** (T2-258 đề xuất);
  **Replay #222 = FULL FINAL** (T2-258 đề xuất — chuỗi FULL 2 → 3);
  **ENOSPC #223/#224 → T2-258 phán** (journal #223 đã mất; #224 mở 3 → 21).
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-258** (KHÔNG MỚI cửa sổ 257, gap max 1.799,957 s, tổng GIỮ 23).
- (k) **CA #90 CHƯA PHÁN** (run f07ed8aa đang chạy — T7-259/parent phán khi run
  kết thúc; brief T7-258 ghi sai sched — T7-258 đính chính: sched thật
  1796729751); **F-218 GIỮ 42; (c2) GIỮ 11; F-219 "≤" thắng 30–6, mô hình min
  VỠ** (T7-258 — parent quyết).
- (l) **Reboot #43 (#223→#224, 11:42:49Z) ĐÃ XÁC MINH** (triple requeue cho run
  đang chạy — bằng chứng mạnh nhất từ trước tới nay; T01-258 §12 + T7-258 §12).
  **Reboot #42 (#222→#223, 11:10:19Z) ĐÃ XÁC MINH** (T01-258 §1–§2, §4).
  Chuỗi reboot không lên kế hoạch 41 → 43.
- (m) **EDQUOT: 0 lần mới đợt 258** (T8 + T56-258 đồng thuận); KHÔNG gộp vào
  chuỗi ENOSPC.

## §12. Trạng thái nộp + nợ / mở

- T8-258 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round258-t8.txt` (xem §13).
- Các luồng 258 đã nộp lúc T8 đóng (theo docs/ + paths-loop/): T01, T1, T2,
  T56, T7, P3. **P1-258 CHƯA NỘP** (run B probe MAIN đang chạy lúc 12:49:54Z;
  run C chưa bắt đầu — T10 quyết có chờ P1 hay đóng trước). P2/P4/T4/T5/T9-258:
  T8 không kiểm trạng thái lúc đóng.
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file extract của test-bootcheck-waiter trên #223
     (`bootcheck-webkit/chromium-extract.sh` với EXPECT_BOOT #223) — là bằng
     chứng của lần chạy #223, giữ nguyên, không phải sót re-baseline.
  2. `smoke/fake-g` + `smoke/fake-w` là thư mục giả của test-waiter-glob
     (test tự dọn/tạo lại mỗi lần chạy) — không phải rác sót.
  3. Fail-loud #222 = 30/30 nay đã giải (xem §9): 29 là số ổn định.
  4. O8 driver flush kèm chrome-userdata vào kit (24M) — T8 đã xóa bản kit
     sau flush (còn 1,2M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  5. Test-waiter-glob + test-fail-loud lần 1 trên #224 SKIP nhiều khối vì marker
     hiện — đã chạy lại đầy đủ sau khi marker vắng (21/21 + 29/29, 0 SKIP).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 2/2 trước mỗi lần
  ghi; trong cửa DECODE/W1: 0 lần ghi). 0 W1 window quan sát được bởi T8 ngoài
  cửa 12:25:04–12:29:38Z đã ghi. Không sửa aggregate/GAP/MEMORY.md
  (việc của parent/T10).

## §13. Kết luận + nộp cờ

- O8-258 **FULL PASS** trên boot #224 + bundle cuối frame-2 5f134995 (3/3 lần
  chạy 21/21, xác minh độc lập từ JSON). Harness #224: **5/5 PASS** (lần đầu
  đầy đủ). 86n2 chuỗi 3→4; stall 85m4 sạch đợt thứ 4; 84l10-clean 8→9.
  POSTBOOT #224 đề xuất PASS (chưa FINAL); #222 PASS FINAL; #223 KHÔNG PASS.
  Reboot #43 đã xác minh; fail-loud +1 đã giải (29 ổn định).
- Nộp cờ: (1) `docs/PHASE9_ROUND258_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND258_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round258-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round258-t8/`):
  `o8-258t8.log` (20.947 B), `o8-lock.log` (295 B), `phase-gate-258t8.log`,
  `o8-webkit/`, `o8-chromium/` (chrome-userdata ĐÃ XÓA — xem §5),
  `smoke/` (log + JSON harness #224 boot-stamped + selfcheck 2 boot +
  fixtures + 4 test suite 2 boot), `n2-diagnosis` không cần (N2 PASS sạch),
  `build-kit-258t8.sh` (+ re-baseline #224 trong file).
