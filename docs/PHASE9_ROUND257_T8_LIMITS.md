# T8-257 — O8 / gate / harness — ĐỢT 257

- Mở đợt: 08:35:51Z 08/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z. Nộp: 10:4xZ.
- Boot mở đợt #221 (btime 1796715626 = 07:40:26Z, boot_id f881ee35-0a9c-43a0-89a6-27e500ad62c3).
  **Reboot #41 giữa đợt** (~09:41:08Z) → boot #222 (btime 1796722868, boot_id
  3cd0cb61-0e3c-49c0-b450-638e5da2077b). Đợt 257 ĐÓNG TRÊN #222.
- Gate-check trước khi ghi LIMITS này: 10:39:53Z PASS 2/2 (W1+DECODE vắng),
  boot=3cd0cb61 btime=1796722868.
- Neo parent-256: agg-256 102.606 B / md5 730ab427, ĐỢT SẠCH #37, (q) parent-256 = 47;
  r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752. O8 FULL PASS chuỗi 7;
  84l10-clean chuỗi 8; 86n2-P1 clean chuỗi 2; DECODE 99; STALE 21; Marker 145→146;
  n (m) 113/131; F-218 41; ENOSPC chuỗi 122; OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **O8-257 trên #222** | **FULL PASS** — webkit attempt1 21/21 (10:36:09–10:37:04Z), webkit attempt2 21/21 (10:37:04–10:37:55Z), chromium 21/21 (10:37:55–10:38:45Z); exit 0/0/0. Bundle **6d3aec53** (`index-DADCQ5Ks.js`, 1.812.256 B, P1-257 run A, MODE time). Chuỗi O8 FULL PASS **7 → 8 (đề xuất)** |
| Harness #221 (09:26:49–09:38:43Z) | **4/5 PASS** — wk 84l10 exit 0, wk 85m4 exit 0, cr 84l10 exit 0, cr 85m4 exit 0, **cr 86n2 exit 1 (measurement failure, browser chết trước P6-after-landing)** |
| Harness #222 (09:53:20–10:18:46Z) | **4/5 PASS** — wk 85m4 exit 0, cr 84l10 exit 0, cr 85m4 exit 0, **cr 86n2 exit 0 (PASS, P6 đầy đủ)**, **wk 84l10 exit 124 TIMEOUT (measurement failure, browser chết sau W1 3/3 PASS)** |
| 86n2 (kẹt P1) | **Chuỗi clean 2 → 3 (đề xuất)** — N2 PASS thật trên #222 (P6-wait 90 s NOT-STUCK + P6-after-landing n=49/50) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 3 liên tiếp (đề xuất)**; P1–P5 extraCount=0 ở cả 3 lần đo m4 còn chi tiết (wk #221, wk #222, cr #222) + cr #221 verdict ok=True |
| 84l10-clean | **GIỮ 8 (đề xuất — không tăng, không về 0)** — wk 84l10 #222 FAIL do browser chết (measurement failure, xem §7); cr 84l10 PASS cả 2 boot |
| POSTBOOT #221 | **PASS FINAL (đề xuất)** — #221 đã chết (reboot #41); verify 816 B / md5 0cd48c34 |
| POSTBOOT #222 | **PASS (đề xuất, CHƯA FINAL — #222 còn sống)** — verify 09:57:47Z, 816 B / md5 e8e82731; poll2 + watcher check-only byte-identical; REPLAY_DONE 09:59:28Z |
| Replay #222 | Chỉ ghi bracket + số (xem §10); FULL hay không → T5-258/T2-258 phán |
| F-251-T8-1 | **TẤT CẢ PASS trên cả 2 boot**: #221 = 16/16 + 9/9 + 21/21 + 29/29; #222 = 16/16 + 9/9 + 21/21 + **30/30** (xem §9 — fail-loud +1 chưa rõ nguyên nhân) |
| EDQUOT | **Đợt mới ~10:38:46–~10:39:36Z (~50 s)** trong lúc flush cuối O8; KHÔNG mất bằng chứng nào (khôi phục đủ từ /tmp, xem §5) |
| DECODE-257 | **0 lần ghi vào repo-1** trong cửa; 0 vite/webkit load trong cửa |

## §2. Reboot #41 + re-baseline sang #222

- #221 chết ~09:41:08Z (sống 7.242 s = 2h00m42s); #222 btime 1796722868, boot_id
  3cd0cb61-0e3c-49c0-b450-638e5da2077b; journal #221 ĐÃ MẤT (chỉ còn idx 0 = #222,
  entry đầu 09:41:25Z). Bằng chứng reboot THẬT (không phải di chuyển phiên như #38):
  triple requeue @09:41:53Z cho run d617361b (T2-257). T8-256b wait-exec nhận SIGTERM
  ~09:41:27Z.
- /tmp BỊ XÓA theo reboot (fixtures + /tmp/t8-257-run mất). Kit hidden_files + harness
  scratch/JSON đã flush TRƯỚC reboot còn nguyên.
- Re-baseline 09:45:36–09:47:56Z: sed toàn bộ kit 257 (trừ build-kit script):
  f881ee35-0a9c-43a0-89a6-27e500ad62c3 → 3cd0cb61-0e3c-49c0-b450-638e5da2077b;
  1796715626 → 1796722868; f881ee35 → 3cd0cb61. Mọi driver EXPECT_BOOT=3cd0cb61;
  bash -n sạch. Backup build script trước re-baseline: `build-kit-257t8.sh.bak-boot221`.
  Thêm `round257-t56b` vào CẢ HAI danh sách thư mục của O8-driver (sau cặp đầu
  round257-t56/t5) để gate thấy file poll của T56-257b; hai danh sách đã kiểm giống hệt
  (logic G5b của test-o8gate-glob).
- Fixture default boot → #222; waiter deadline mặc định 19:50 → 11:35 (hạn cứng đợt 257).
- Nợ 256 đã trả: `test-bootcheck-waiter-257t8.sh` có 0 tham chiếu /tmp; LOG, extracts, sums,
  waiter-gN-out, gatecheck-h1-out, M1 temp đều trỏ thẳng vào `$T8/smoke/`.

## §3. DECODE-257 — 0 lần ghi vào repo-1

- Cửa thật (theo T56-257 LIMITS): S1 08:48:21–08:49:35Z; G1 08:53:53–08:54:08Z;
  D1 08:54:08–09:19:34Z. Marker waiter của T8 thấy marker vắng 09:21:29Z.
- T8 KHÔNG ghi gì vào repo-1 trong cửa; không chạy vite/webkit load trong cửa
  (chỉ đọc + marker waiter chạy nền). T4-257 giữ vite lock trong S1
  (08:47:15Z→08:50:42Z, cặp sạch — ghi nhận cho parent/T10, không phải việc T8).

## §4. Handoff T56-256b / T8-256b (việc tồn đọng đợt 256)

- **T56-256b — POSTBOOT #221 = PASS (đề xuất lúc đó, chưa FINAL):** poll1 08:37:03Z
  FAIL exit 1 (896 B, md5 3c9ae867) — thiếu libEGL.so.1 + 4 gói apt
  (gstreamer1.0-plugins-bad, gstreamer1.0-gl, libwebkitgtk-6.0-4,
  libgtk-4-media-gstreamer); GST system=119, debroot=269. `--repair` 08:38:08Z
  (pid 97114): apt-get update OK, cài đủ 4 gói; RE-CHECK 4/4 PASS; verify
  08:42:52–08:42:53Z PASS exit 0 (816 B, md5 0cd48c34); poll2 byte-identical verify.
  Cờ `POSTBOOT_PASS-f881ee35` (603 B) ghi 08:43:40Z. T56-256b LIMITS 3.006 B + .done
  364 B (08:43Z). **#221 nay đã chết → POSTBOOT #221 FINAL-eligible; T8 đề xuất
  PASS FINAL ở §11(e).**
- **T8-256b — O8 #221 trên bundle 5f134995 KHÔNG CHẠY (không phải FAIL):** bundle
  5f134995 biến khỏi dist/ ~09:37Z (P1-257 rebuild) và boot #221 chết 09:41:08Z — cả
  hai tiền đề mất trước khi cửa mở. Chuỗi O8 FULL PASS GIỮ 7 sau T8-256b. LIMITS
  6.009 B (09:44Z) + .done 394 B (09:45Z). Driver O8 #221 pid 12664 đã chết từ
  trước (T8-256 giết 08:19:39Z; T56-256b xác nhận chết 08:34:43Z) — quyết "giữ
  driver" ở §14.2-256 không còn gì để giữ. Không còn xung đột gate với O8-257.

## §5. O8-257 trên #222 — FULL PASS (bundle 6d3aec53)

- Gate: poll 1 PASS 10:36:09Z — cờ `POSTBOOT_PASS-3cd0cb61` thấy ở
  `hidden_files/round257-t56/` (md5 81744ee4, T8 kiểm độc lập ở cả 2 thư mục
  round257-t56/ và round257-t56b/); gst_so=269, gst_deb=269, inspect=1624, dpkg=1519.
  Lock vite t8-round257 acquire 10:36:07Z (T4 không giữ lock, load5=0,35); nhả sạch
  sau chạy (lock TRỐNG lúc 10:40Z). Phase-gate O8: kiểm=8, hold=0, mid-window=0.
- Bundle lúc chạy: `index-DADCQ5Ks.js` md5 **6d3aec53dc0e029341b848e8377afc7c**,
  1.812.256 B, P1-257 run A, MODE time. Xác minh md5 8 lần từ 09:26Z đến 10:38:47Z
  đều giống hệt (09:26, 09:52, 10:01, 10:18, 10:20, 10:30, 10:35, 10:38:47Z).
  **Caveat (ghi rõ): P1-257 CHƯA NỘP khi O8 chạy** — attempt 5 chạy từ 10:15:49Z,
  log không thêm dòng nào từ 10:25:36Z (kẹt ở snapshot noisy720/d05 @2, waitIdle
  TIMEOUT); P1 vẫn chạy lúc 10:39:43Z. Bundle 6d3aec53 là run A như-đo; nếu P1 về
  sau đổi bundle (run B/C), parent/T10 quyết lại việc tính chuỗi (tiền lệ O8 #220
  trên bundle bị thay thế đã KHÔNG tăng chuỗi).
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (10:36:09–10:37:04Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B), run stamp 2026-12-08T10-36-09, bootId 3cd0cb61, pid 28791 —
    **21/21 pass, 0 fail**. S4 mask tĩnh t=1/t=5 blob=(0.3546,0.5004) (kỳ vọng
    0.3544,0.5); S5(a) bám track Δx=0,1 (t=1 x=0.4031, t=5 x=0.5973); E0 0 lỗi JS.
  - WebKit attempt2 exit 0 (10:37:04–10:37:55Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B), stamp 10-37-05, pid 29272 — **21/21 pass, 0 fail** (giá trị đo
    trùng attempt1 — deterministic).
  - Chromium control exit 0 (10:37:55–10:38:45Z): `o8-clicktest-report-chromium.json`
    (12.397 B, md5 7dc03187), stamp 10-37-55, pid 29720 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm; S5(a) t=1 x=0.4436, t=5 x=0.556.
  - O8 DONE 10:38:46Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-257 = FULL PASS. Chuỗi 7 → 8 (đề xuất, parent quyết ở §14.2-257).**
- **EDQUOT trong lúc flush cuối O8 (~10:38:46–~10:39:36Z, ~50 s):** `mkdir o8-probe`,
  `cp o8-257t8.log`, `tee o8-257t8.log` đều lỗi `Disk quota exceeded` dù df còn 48G
  (69% dùng) — cùng mẫu thoáng qua như EDQUOT đợt 256 (07:49:20–07:51:44Z). T8 dọn
  11M chrome-userdata CỦA MÌNH (`o8-chromium/chrome-userdata`, O8 đã xong) lúc
  ~10:39:3xZ; ghi lại OK 10:39:36Z. **Không mất bằng chứng nào:** đã khôi phục đủ
  từ /tmp (vốn là filesystem khác, không dính quota): `o8-257t8.log` (20.943 B,
  md5 48fdf11f khớp /tmp), `o8-lock.log` (498 B), `phase-gate-257t8.log`,
  3 JSON chromium + 9 PNG chromium (JSON md5 7dc03187 khớp /tmp). Thư mục
  `o8-probe/` trong kit được tạo lại (rỗng — probe không chạy vì attempt1 PASS).
  EDQUOT KHÔNG gộp vào chuỗi ENOSPC (parent-256 đã quyết). Bài học đứng vẫn đúng:
  KHÔNG copy chrome-userdata khi copy headed-parity của P1.
- Bằng chứng O8 (kit `hidden_files/round257-t8/`): `o8-257t8.log`,
  `o8-lock.log`, `phase-gate-257t8.log`, `o8-webkit/` (2 JSON attempt + 12 PNG +
  bridge/vite log), `o8-chromium/` (3 JSON + 9 PNG + bridge/chrome/vite log +
  2 mp4 + track JSON; chrome-userdata ĐÃ DỌN để gỡ quota — xem trên).

## §6. Harness 5 pha trên #221 — 4/5 PASS (N2 measurement failure)

- Driver `run-webkit-257t8-5pha.sh`, 09:26:49–09:38:43Z, boot f881ee35.
  ALL DONE: `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=1`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. Bundle trong lúc chạy: dist là
  6d3aec53 (P1-256 run A, MODE time) từ 09:26:49Z; 5f134995 biến khỏi dist ~09:37Z
  (P1-257 rebuild giữa chừng). Harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha; chỉ O8 (vite preview của dist) mới nhạy bundle.
- webkit 84l10 exit 0 (09:26:52–09:28:23Z), JSON ok=True
  (09:26:52.934–09:28:15.697Z). W1 3/3 PASS (delta +1, hạ-cánh-về-target true).
- webkit 85m4 exit 0 (09:28:38–09:31:12Z), JSON ok=True
  (09:28:40.364–09:31:12.053Z). P1 extraCount 0, P2 0, P3 0, P4 3/3 rounds ok
  (delta +1), P5 baseRestart 4 → endRestart 5, extraCount 1 = MỘT ended event ở
  ct=30 (hết clip 30 s — hành vi cuối clip, không phải stall giữa clip).
  Driver verdict ok=True.
- chromium 84l10 exit 0 (09:31:28–09:32:28Z), JSON ok=True
  (09:31:28.608–09:32:26.161Z).
- chromium 85m4 exit 0 (09:32:44–09:34:46Z), JSON ok=True
  (09:32:44.479–09:34:45.272Z). (Chi tiết P1–P5 của lần này đã MẤT — xem §12.)
- chromium 86n2-hb128 exit 1 (09:35:01–09:38:43Z), JSON ok=False
  (09:35:01.901–09:38:39.500Z), lỗi `page.evaluate: Target page, context or browser
  has been closed`. Chẩn đoán đầy đủ ở `n2-diagnosis-257t8.md`: P1 PASS (không
  restart thừa), P2 PASS (reset 506 ms), P3 PASS (0 restart), P4 rounds 1/2/3 PASS
  (delta +2/+1/+1, landing-on-target true, ct 2.673/2.583/2.537), P5 PASS (không
  restart thừa trong 40 s sau reset; longest stuck seek 0 sample). P6-wait trọn
  90 s (09:37:06–09:38:31Z) với chữ ký NOT-STUCK (playhead=30, ct=30, paused=true,
  seeking=false, playing=false) — giống hệt lần pass ở đợt 256. Evaluate đầu tiên
  sau P6-after-landing ném lỗi 09:38:39.499Z (7,6 s sau khi P6-wait kết thúc);
  không có screenshot P6, không có entry P6 trong JSON.
- Loại trừ: driver `timeout 900` (pha chỉ chạy 218 s); không có dòng kill/timeout
  trong summary; script harness `clicktest-86n2-webkit-w7-hb128.mjs` không tự đóng
  browser giữa chừng (`browser.close()` chỉ ở dòng 693, finally cuối); không có
  pkill/killall trong script P1-257; dist KHÔNG đổi giữa pha (vẫn 6d3aec53); N2 dùng
  vite dev (src), không dùng dist.
- Nghi ngờ còn lại (CHƯA CHỨNG MINH): áp lực ngoài — P1-257 mở headed Chrome
  (11 process, chrome-userdata headed-parity, bắt đầu 09:37:48Z, nằm trong cửa sổ
  P6) trong khi RAM khả dụng chỉ ~2.069 MB lúc 09:40:52Z; hoặc renderer crash/OOM
  (dmesg/journal không đọc được trong cell — EPERM). Process chromium của N2 đã
  biến mất hoàn toàn lúc 09:40:13Z trong khi 11 process của P1 vẫn sống.
- **Kết luận: đây là MEASUREMENT failure (browser chết trước khi lấy mẫu
  after-landing), KHÔNG phải bằng chứng video kẹt.** Chuỗi clean 86n2 2→3 KHÔNG
  được tính từ attempt 1 này — nhưng attempt 2 trên #222 đã PASS thật (xem §7).

## §7. Harness 5 pha trên #222 — 4/5 PASS (N2 PASS; webkit 84l10 timeout)

- Driver `run-webkit-257t8-5pha.sh`, 09:53:20–10:18:46Z, boot 3cd0cb61.
  ALL DONE: `ec webkit: 84l10=124 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0.
- **webkit 84l10 exit 124 TIMEOUT** (09:53:20–10:08:27Z; lock giữ 907 s), JSON
  ok=False (09:53:21.574–10:08:21.474Z). W1 3/3 PASS (09:53:34–09:53:44Z, delta +1,
  hạ-cánh-về-target true) — hành vi loop-restart ĐÚNG trước khi chết. 09:55:15Z
  WATCHDOG-137: evaluate im lặng >60 s tại runEngine:462; 09:55:45.227Z probe
  TIMEOUT 30 s ("kênh evaluate kẹt cứng / page JS chết"). Wallclock silence từ
  last_ts 09:55:45.227Z; trigger 09:57:52Z (127 s) + 10:01:54Z (369 s); diag-stall
  ×2 (live_diags=2). 10:08:21Z: `HARNESS/FAIL: page.evaluate: Target page, context
  or browser has been closed` — CÙNG chữ ký lỗi như N2-#221. KẾT QUẢ: CÓ FAIL.
  Diag: `/tmp/t8-257-run/stall-webkit-84l10-timeout124-1796724507/` (free lúc
  10:08:27Z: used 7.045/7.997 MB, khả dụng 952 MB; load 0,43; vite :5390 đã mất
  lúc diag — http 000; renderer chrome của P1 585.816 kB RSS; dmesg EPERM).
  Tương quan đáng ghi: đây là pha DUY NHẤT chạy chồng lên replay #222 đang cài
  gói (09:53–09:57:23Z); 4 pha còn lại (sau khi replay xong 09:57:23Z) đều PASS.
  Cơ chế chưa chứng minh được (libs hệ thống đang được cài giữa chừng / áp lực
  RAM / renderer crash — dmesg không đọc được). **Kết luận như §6: MEASUREMENT
  failure, không phải bằng chứng sản phẩm kẹt.** Chuỗi 84l10-clean GIỮ 8 (đề xuất,
  xem §11(d)) — không tăng, không về 0.
- webkit 85m4 exit 0 (10:08:42–10:11:05Z), JSON ok=True
  (10:08:43.493–10:11:03.674Z). P1 extra 0, P2 0, P3 0, P4 3/3 ok, P5 base 4 →
  end 4, extra 0.
- chromium 84l10 exit 0 (10:11:20–10:12:20Z), JSON ok=True
  (10:11:21.105–10:12:16.698Z).
- chromium 85m4 exit 0 (10:12:35–10:14:36Z), JSON ok=True
  (10:12:36.452–10:14:34.023Z). P1 extra 0 (base 0 → end 2), P2 0, P3 0,
  P4 3/3 ok, P5 extra 0 (base 8 → end 8).
- **chromium 86n2-hb128 exit 0 (10:14:51–10:18:46Z), JSON ok=True
  (10:14:52.557–10:18:40.951Z).** P6-wait trọn 90 s NOT-STUCK (playhead=30, ct=30,
  paused=true); P6-after-landing lấy mẫu đủ (n=49/50, lastCt=30); KẾT QUẢ:
  KHÔNG FAIL. **Đây là lần chạy lại của N2-#221 attempt 1 trên boot mới — PASS
  thật, không còn là measurement failure.** Script retry riêng `retry-n2-257t8.sh`
  KHÔNG cần chạy (driver 5 pha đã bao gồm chromium 86n2).
- Wart nhỏ: `cp smoke/baseline-meminfo.txt` lỗi Permission denied (file 444 từ lần
  chạy #221); baseline meminfo của lần #222 chỉ có trong /tmp
  (`/tmp/t8-257-run/baseline-meminfo.txt`).

## §8. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 3 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 3 lần đo m4 còn chi tiết (wk #221, wk #222,
  cr #222); cr #221 verdict ok=True (chi tiết đã mất — xem §12). P5 extraCount=1
  duy nhất ở wk #221 là ended ở ct=30 (hết clip), không phải stall. (Neo: parent-256
  ghi "đợt 2 liên tiếp sạch"; đợt 257 là đợt thứ 3.)
- **86n2 (kẹt P1): chuỗi clean 2 → 3 (đề xuất).** N2 attempt 1 trên #221 FAIL do
  browser chết (measurement failure, không tính); attempt 2 trên #222 PASS đầy đủ
  (P6 90 s + after-landing). Tiền lệ: đợt 256 cũng tính chuỗi trên lần PASS sau
  khi loại measurement failure.
- **84l10-clean: GIỮ 8 (đề xuất).** wk 84l10 #221 PASS (exit 0); cr 84l10 PASS cả
  2 boot; wk 84l10 #222 FAIL do browser chết sau W1 3/3 PASS (measurement failure).
  Theo tiền lệ 86n2-#221: failure đo lường thì không tăng chuỗi, cũng không về 0
  như fail sản phẩm thật. Parent quyết cuối ở §14.2-257.

## §9. F-251-T8-1 kiểm chứng lại (cả 2 boot)

- **Trên #221:** test-bootcheck-waiter **16/16 PASS** (08:41–08:43Z);
  test-o8gate-glob **9/9 PASS** (08:43:09Z; driver dirs 31, G5b hai danh sách
  giống hệt, G6 poll-PASS chấp nhận, G7 CHUA DU loại, G8 prefix sai loại);
  test-waiter-glob **21/21 PASS** (09:22–09:26:20Z, boot test f881ee35);
  test-fail-loud **29/29 PASS** (09:26:41Z, ~4,6 s).
- **Trên #222:** test-bootcheck-waiter **16/16 PASS** (09:47:51Z);
  test-o8gate-glob **9/9 PASS** (09:47:56Z); test-waiter-glob **21/21 PASS**
  (09:52:04Z, boot test 3cd0cb61); test-fail-loud **30/30 PASS** (09:52:04Z).
  **Lưu ý:** fail-loud #222 = 30/30, khác #221 = 29/29 — script không đổi giữa
  2 lần chạy; +1 case chưa rõ nguyên nhân (có thể là case chỉ chạy theo trạng thái
  môi trường trên boot mới). T8 ghi số đo đúng như chạy, không suy diễn; parent
  quyết có cần điều tra thêm không.
- Selfcheck #221 (08:41Z): 6/6 lib có, gst-inspect 1.624, plugin dir 269, libgst*
  79, dpkg 1.786 dòng, apt cache 179, lists 75. File
  `smoke/selfcheck-postboot-257t8-bootf881ee35.txt` (928 B). (Đối chiếu: selfcheck
  256 lúc 07:44Z: 6/6 lib thiếu, GST 0.)
- Selfcheck #222 (09:46:35Z, boot+5m27s): boot trần — 6/6 lib THIẾU, GST dir 0,
  libgst* 0, gst-inspect vắng, dpkg.log 2 dòng, apt cache 179, lists 3. File
  `smoke/selfcheck-postboot-257t8-boot3cd0cb61.txt` (991 B).

## §10. Fixtures / replay #222 (chỉ ghi số — FULL do T5-258/T2-258 phán)

- Fixtures #221: đã có sẵn trong /tmp từ lần rebuild đợt 256; kiểm 08:44:14Z,
  6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…, i7 f05daed8…, h/m4/n2 fbaa3d1a…,
  g a1fb8549…). Log `smoke/fixtures-check-257t8-boot221.txt`. Không cần rebuild.
- Fixtures #222: rebuild sau reboot (`rebuild-fixtures-257t8.sh`) exit 0
  (09:46:31Z), 6/6 md5 khớp. Log `smoke/rebuild-fixtures-257t8-boot222.log`.
- Replay #222 (theo T56-257b LIMITS — T8 chỉ ghi lại, không phán): đóng băng
  09:41:57Z → 09:52:28Z (10m31s, apt-get update chậm — giống #47 mirror chậm
  ~12 phút) → chạy bù và xong 09:57:23Z. Bracket **(boot+0m48s, boot+16m15s]**:
  apt đầu 09:41:56Z, cài xong 09:57:23Z (`libc-bin` cuối); dpkg 2 dòng md5 ab919148
  → **1.519 dòng md5 30d2945c**; cache 179 → 181; lists 3 → 37; gst 0 → 269;
  0 apt/dpkg chạy từ ~09:57Z. **Cache SỐNG QUA reboot #41** (179 = đúng số #221
  sau repair — khác #218→#219 cache 175 mất sạch). Lists 37 (khác chuẩn 71 của
  #220, khác 75 của #221 sau repair — ghi số, không suy diễn). KHÔNG repair
  (replay sống). T56-257b poll0 #222 FAIL 09:47:05Z (boot+5m57s, 1.146 B /
  md5 7d900835; libs 0/5, GST thiếu, apt 0/13; `apt-get update` pid 838 đang chạy).
- POSTBOOT #222 (T56-257b): verify PASS 09:57:47Z, boot+16m39s, exit 0, 816 B /
  md5 e8e82731 (libs 5/5, GST 269 = debroot 269, apt 13/13; boot vẫn 09:41:08Z,
  không reboot giữa poll0 và verify); poll2 byte-identical verify; watcher
  check-only (`t5-postboot-poll0-3cd0cb61.log`) byte-identical (ba nguồn cùng một
  md5). Cờ `POSTBOOT_PASS-3cd0cb61` (732 B) ghi 09:58:33Z, md5 81744ee4 — T8 kiểm
  độc lập khớp ở cả round257-t56/ và round257-t56b/. REPLAY_DONE 09:59:28Z;
  watcher-257b pid 15967 ĐANG CHẠY (spawn 09:59:28Z, END 11:35:51Z → T56-258
  tiếp quản; KHÔNG spawn thêm).

## §11. Đề xuất đếm cho parent / T10 (§14.2-257)

- (a) **O8 FULL PASS chuỗi 7 → 8** (O8-257 FULL PASS trên #222 + bundle 6d3aec53,
  3/3 lần chạy 21/21). Caveat: P1-257 chưa nộp lúc O8 chạy (xem §5); parent quyết.
- (b) **86n2 clean chuỗi 2 → 3** (N2 PASS thật trên #222).
- (c) **Stall 85m4: đợt sạch thứ 3 liên tiếp** (P1-phaseA không tái diễn).
- (d) **84l10-clean chuỗi GIỮ 8** (wk 84l10 #222 là measurement failure, không
  phải fail sản phẩm; cr 84l10 PASS cả 2 boot).
- (e) **POSTBOOT #221 = PASS FINAL** (#221 đã chết; T56-257 đề xuất PASS, T2-257
  đồng thuận FINAL-eligible).
- (f) **POSTBOOT #222 = PASS (chưa FINAL)** — #222 còn sống lúc đóng.
- (g) **Replay #222: chỉ bracket + số (§10); FULL → T5-258/T2-258 phán.**
- (h) **STALE 21 → 22** (đề xuất T56-257: +1 orphan từ reboot #40,
  t8-round256 07:34:58Z port 5560); **Marker 146 → 147** (đề xuất T56-257, chỉ
  +#221; #220 KHÔNG thêm — chưa survey 12/12; parent quyết).
- (i) **(m) #221 = 1 FINAL** (T2-257 đề xuất); **n (m) 113/131 → 114/132**;
  **(m) #222 RAW = 1** (T2-257; T2-258 phán FINAL khi #222 chết).
- (j) **ENOSPC #220 + #221 = UNDETERMINED FINAL** (T2-257 đề xuất);
  **Replay #221 = FULL FINAL** (T2-257 đề xuất — FULL chỉ đạt được nhờ
  T56-256b REPAIR; replay hệ thống một mình dừng ở 1.679 dòng với 4 gói thiếu).
- (k) **EDQUOT đợt mới ~10:38:46–~10:39:36Z** (đợt thứ 2 trong ngày, sau
  07:49:20–07:51:44Z ở đợt 256); KHÔNG gộp vào chuỗi ENOSPC; không mất bằng chứng.
- (l) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-257** (T8 không chạy kiểm gap riêng).

## §12. Trạng thái nộp + nợ / mở

- T8-257 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round257-t8.txt` (xem §13).
- Các luồng 257 đã nộp lúc T8 đóng (theo docs/ + paths-loop/): T1, T01, T2, T4,
  T5, T56, T56b, T7, P3, P2. **P1-257 CHƯA NỘP** (attempt 5 chạy từ 10:15:49Z,
  log im lặng từ 10:25:36Z — có dấu hiệu kẹt ở snapshot noisy720/d05 @2; T10
  quyết có chờ P1 hay đóng trước). T9-257: T8 không kiểm trạng thái lúc đóng.
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/baseline-meminfo.txt` 444 (từ lần #221) làm `cp` baseline #222 lỗi
     Permission denied — baseline #222 chỉ có trong /tmp.
  2. Chi tiết P1–P5 của chromium 85m4 #221 đã MẤT: driver 5 pha dùng chung
     scratch dir cho cả 2 boot nên lần #222 ghi đè JSON #221 (chỉ còn verdict
     ok=True + exit 0). Bài học: lần sau tách scratch theo boot (hoặc copy JSON
     ngay sau mỗi pha).
  3. fail-loud #222 = 30/30 vs #221 = 29/29 (xem §9) — +1 chưa rõ nguyên nhân.
  4. EDQUOT ~50 s lúc flush cuối O8 (xem §5) — đã gỡ bằng cách dọn
     chrome-userdata của chính mình (11M); bài học đứng về chrome-userdata giữ
     nguyên giá trị.
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 2/2 trước mỗi lần ghi;
  trong cửa DECODE: 0 lần ghi). 0 W1 window quan sát được bởi T8. Không sửa
  aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- O8-257 **FULL PASS** trên boot #222 + bundle 6d3aec53 (3/3 lần chạy 21/21,
  xác minh độc lập từ JSON). Harness: #221 4/5 (N2 measurement failure),
  #222 4/5 (N2 PASS thật; webkit 84l10 timeout = measurement failure).
  86n2 chuỗi 2→3; stall 85m4 sạch đợt thứ 3; 84l10-clean giữ 8.
  POSTBOOT #221 đề xuất PASS FINAL; POSTBOOT #222 PASS (chưa FINAL).
- Nộp cờ: (1) `docs/PHASE9_ROUND257_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND257_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round257-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round257-t8/`):
  `o8-257t8.log` (20.943 B / md5 48fdf11f), `o8-lock.log`,
  `phase-gate-257t8.log`, `o8-webkit/`, `o8-chromium/`, `smoke/` (log + JSON
  harness 2 boot + selfcheck 2 boot + fixtures), `n2-diagnosis-257t8.md`,
  `retry-n2-257t8.sh` (không cần dùng), `build-kit-257t8.sh` (+`.bak-boot221`).
