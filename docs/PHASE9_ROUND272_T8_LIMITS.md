# PHASE9 ROUND 272 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 trên #256: 4/5 pha exit=0 (webkit 84l10 E4 PASS, chromium 84l10 E4 PASS, chromium 85m4 PASS, chromium 86n2 P6 KHÔNG-KẸT; webkit 85m4 exit=1 — CHỈ do P2 W7-TÁI-HIỆN +1, natural-end, KHÔNG phải stall: P5 PASS 10 mẫu ~2,0 s, 0 restart). O8 KHÔNG CHẠY (gate poll=1,2 postboot=0 — KHÔNG có bằng chứng postboot cho #256; CHUAN bị chặn bởi 85m4=1; driver đã kill sau poll 2 để nhả vite lock, giữ 79 s). Reboot #75 (#255→#256) TRONG cửa DECODE 21:05:43Z — mọi đo T8 chuyển sang #256. T8: 0 F trong cửa DECODE-272.**
> Đợt mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); hạn cứng 23:35:51Z (06:35:51 +07 11/12). FREEZE ~22:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~22:18–22:24Z).

## §1. Verdict — ĐO MỚI 272 (parent quyết FINAL ở §14.2-272)

- **Harness 5 pha (run 1 DUY NHẤT, boot #256): 4/5 exit=0, KHÔNG HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS), webkit 85m4 exit=1 (P2 W7-TÁI-HIỆN +1, xem §5.2), chromium 84l10 exit=0 (E4 PASS), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 KHÔNG-KẸT). ALL DONE 22:12:05Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137. Không có dòng DRIVER-EXIT trong log/summary. `ec webkit: 84l10=0 85m4=1 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
- **O8 — KHÔNG CHẠY (0/3 run, NOT RUN — không phải FAIL sản phẩm):** gate poll=1 (22:15:10Z) + poll=2 (22:16:10Z) đều postboot=0 (none); driver kill sau poll 2 (22:16:23Z, nhả vite lock sau 79 s) để không giữ lock chặn các lane khác trong lúc poll vô định. Nguyên nhân kép (xem §6.0): (a) KHÔNG có bằng chứng postboot nào cho #256 (T56 idle từ 21:48Z, không POSTBOOT_PASS-bc5b4d1e / poll bc5b4d1e nào); (b) thay thế CHUAN bị chặn vì harness summary ghi 85m4=1 (mẫu CHUAN đòi 85m4=0). Không có run O8 nào (không att nào, không JSON O8).
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 14** (không chạy được — infra/phối hợp, không phải lỗi sản phẩm; không FULL PASS); 84l10-clean **1 → 2** (E4 PASS cả hai engine); 86n2-clean **15 → 16** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 17** (wk P5 10 mẫu + cr P5 0 mẫu; 0 restart do stall — P2 fail không phải stall, xem §5.2).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-271 (aggregate-271 97.514 B / `42193142`, ĐỢT SẠCH #49)

- Đợt 271 = ĐỢT SẠCH #49; r271 = 14/50/30/28; 204–271 = 861/3.445/3.208/3.161. O8 GIỮ 14 (2/3, chromium không chạy vì :197 bị chiếm — infra); 84l10-clean 0 → 1; 86n2-clean 14 → 15; stall 85m4 sạch đợt thứ 16. DECODE 270 → 291 (21 F). OUTAGE #28/#29 TÍNH (tổng 27 → 29). CA #106/#107 đều KHÔNG TÍNH (nhạy); F-218 58 → 60; (c2) GIỮ 14. (m) #250 = 1 FINAL (n → 135/161). W1: 0 cửa, 0 vi phạm, chuỗi GIỮ 0. (q) parent-271 = 75.
- Bàn giao (q)-271 cho T8-272: "harness/O8 trên #255 + dọn Xvfb :197 mồ côi (pid 69505)" — **#255 ĐÃ CHẾT trước khi T8 đo** (reboot #75 #255→#256 21:05:43Z, TRONG cửa DECODE — xem §3). Brief cũng nói "harness đo trên bundle CŨ DSS_eF7i (dist/ chưa copy bundle mới DpsjYYVi)" — **ĐÃ LỖI THỜI lúc T8 đo** (P1 rebuild dist 20:48:40Z, trước S1 — xem §8).

## §3. Boot — 2 boot trong đợt (reboot #75 GIỮA đợt, trong cửa DECODE)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #255 | a8df2a27 | 20:35:08 (1796934908) | 1.835 s = 30m35s (chết 21:05:43Z, reboot #75) | kit build + selfcheck + fixtures 4/4 + 3/4 suite test (fail-loud 48, bootcheck 16, waiter-glob 21) — TẤT CẢ TRƯỚC S1 20:52:22Z |
| #256 | bc5b4d1e | 21:05:43 (1796936743) | đang sống (kiểm 21:13Z, 21:54Z, 21:57Z, 22:12Z, 22:18Z) | kit RE-POINT boot (sed, xem §10.2) + selfcheck + fixtures 4/4 + 4/4 suite test + harness run 1 + O8 gate poll 1–2 + fail-loud sau harness 50/0/0 |

- **Reboot #75 #255→#256 lúc 21:05:43Z, TRONG cửa DECODE-272** (S1 mở 20:52:22Z, GO 21:40:09Z). #255 sống 1.835 s. /tmp WIPE #22 (fixture + vite lock + claim :199 mất hết — rebuild lại sau GO, xem §10.2). Kernel 7.0.0-56-generic xuyên suốt.
- Đánh số reboot theo chuẩn P4 (parent (b)-270): #73 = #253→#254, #74 = #254→#255, #75 = #255→#256.
- **GO GIẢ (S1→D1a) — bắt được, KHÔNG ghi gì trong khe:** marker vắng lúc waiter của T8 kiểm 20:55:46Z (chỉ ~3,5 phút sau S1 mở 20:52:22Z) nhưng HIỆN LẠI lúc kiểm 20:56:06Z (2 lần, cách 5 s). Driver-272 log giải thích: S1 xong ~20:55:46Z, driver-272 (D1a) khởi động lại 20:55:50Z và ĐẶT LẠI marker ("MARKER DECODE-MEASURING DAT (driver-272 bat dau, go khi TOAN BO driver xong)"). T8 chỉ đọc trong khe, 0 ghi (xác minh: không file nào dưới /tmp/waiter-test-* hay round272-t8 đổi sau 20:52:22Z). Bài học (o)-270 đứng: chỉ kết luận GO khi có GO trong log P3 + vắng liên tục + gate-check PASS.

## §4. Đối chiếu T56-272 / T5-272 / P1-272 (đọc, không phải số của T8)

- **T56-272: KHÔNG có bằng chứng postboot cho #256.** Dir round272-t56 chỉ có poll #255 (t5-postboot-poll0-a8df2a27.log 20:51:04Z, t56-postboot-poll2-a8df2a27.log 20:52:06Z — cả hai `KET LUAN: DU DIEU KIEN`, dùng cho gate route (iii) của #255, ĐÃ LỖI THỜI sau #75) + POSTBOOT_PASS-a8df2a27 (21:44Z) + 3 file POSTBOOT_FINAL (21:48Z, cho #255/#253/#563108a1). Không file nào chứa bc5b4d1e (kiểm 22:05Z, 22:12Z, 22:14Z). Không process T56/postboot nào chạy lúc T8 kiểm (22:06Z, 22:13Z). T56 chưa nộp LIMITS (tính tới 22:14Z). **Đây là nút chặn O8 của T8 (xem §6.0)** — T56 cần chạy postboot trên #256 thì O8-272 mới có route (i)/(iii).
- **T5-272 ĐÃ NỘP** (LIMITS + .done): xác nhận reboot #75 trong cửa DECODE, /tmp WIPE #22; boot #256 btime 1796936743; sampler lan 272 relaunch trên #256 ~21:09:27Z. T5 không tạo poll #256 nào trong dir round272-t5 (kiểm 22:14Z).
- **P1-272 ĐÃ NỘP LIMITS (chưa .done):** arm N + rebuild dist DpsjYYVi (xem §8); **object-fit fix CHƯA XONG** (không có `round272-p1/STATUS-fix.txt` lúc T8 kiểm 21:57Z và 22:14Z) — O8 verify trên code có fix vẫn CHỜ P1; nếu P1 xong fix sau đợt này, T8 đợt sau verify lại.
- **T4-272:** W1 attempt1-bc5b4d1e 21:40:41–~21:54Z (xem §11). T2/T1/T01/T7 đã nộp (LIMITS + .done) trước S1 hoặc trong cửa — không liên quan T8.

## §5. Harness 5 pha — run 1 DUY NHẤT, 4/5 exit=0, trên #256

### §5.0 Driver — launch sau GO + W1, BOOT-CHECK-OK #256, claim :199 mới

- **Driver launch 21:57:26Z (gate-check PASS 21:57:2xZ), start 21:57:36Z, BOOT-CHECK-OK (#256)** — kit đã re-point boot (xem §10.2). CHECK-FRESH-OK (smoke: `OK maxspan=0s wd=0 maxgap=0s`). RAM sampler pgid riêng, Balloon lúc start 3.346.676 kB, MemAvailable 1.464 MB. **XVFB-199-CLAIM-OK ngay** (claim dir trống sau wipe #22): claim `claim-t8-272-bc5b4d1e.txt` — nhãn round ĐÚNG (F-271-T8-1 đã sửa `t8-270` → `t8-272`, xem §10.2). Xvfb :199 pid riêng của driver. Không chờ vite lock ở pha 1 (T4 đã xong, T56 không chạy).
- **ALL DONE 22:12:05Z: `ec webkit: 84l10=0 85m4=1 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha; lock cuối nhả 22:12:04Z). **KHÔNG có dòng DRIVER-EXIT** (grep 0 kết quả cả log lẫn summary) — như 271.
- Src lúc chạy: preview.tsx **30fe95fd** (mtime 16:02:46Z — không đổi từ 271); Inspector **cfa30cda**; stabilizePreview.ts **6fa0b7c8** (đổi 21:54:37Z, sau khi W1 đóng, trước harness — xem §8); dist DpsjYYVi md5 9ef8c531 (không đổi). Harness chạy trên vite dev (serve src trực tiếp).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — run 21:57:36–22:00:43Z, exit=0

- **W1 3/3 PASS** — lần1 delta +1 (0→1); lần2 delta +1 (1→2); lần3 delta +1 (2→3). Hạ-cánh-về-target=true cả ba; pause/resume PASS (pausedCt 0,333 → resumedPlaying=true). **KHÔNG +2 đợt này** (khác 271: lần2 +2 — F-268-T8-3 không tái hiện ở webkit đợt này).
- **W2 PASS** — playhead cuối=30 (tới cuối=true), restart tự nhiên Δ=0, errors=[].
- **E4 PASS — `reachedEnd=true`** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True (started 21:57:38Z, finished 22:00:40Z).

### §5.2 WebKit 85m4 — FAIL (exit=1; CHỈ P2 +1 natural-end — KHÔNG PHẢI STALL) — run 22:00:58–22:04:01Z, exit=1, live_diags=0

- P1 PASS (không restart dư, extraEvents=[]); P2 **W7-TÁI-HIỆN (+1)** — reset xong 897 ms, extraEvents=[1 event `causeTag=ended-at-duration`, ct=30, dur=30, seeking=false, paused=true, ticksEndedTrue=1, ticksSinceSeekLanded=35, endedFlippedThisTick=true, prevCt=29,867]; P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba); **P5 PASS — seek kẹt dài nhất 10 mẫu (~2,0 s), extraCount=0, extraEvents=[] — 0 restart do stall**. Script verdict "KẾT QUẢ: CÓ FAIL". JSON `m4-webkit-w7-report.json` ok=False.
- **Phân tích (T8):** event +1 duy nhất là video chạm cuối clip tự nhiên (ct=30=dur) TRONG cửa reset P2 — không phải restart do kẹt seek. Đây là mẫu W7 đã biết (natural-end trong lúc reset; tải máy cao lúc đó: load5=5,33 lúc acquire pha 85m4). P1 PASS + P5 PASS (stall probe thật) chứng tỏ không có stall thật. T8 KHÔNG re-run pha này (ghi đè live $SUM sẽ hỏng bản run-1 mà gate CHUAN của O8 đọc — xem §6.0; tiền lệ 270: kết quả owner đứng, không retry flake). Parent phán stall chain (xem §7).

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 có +2 artifact) — run 22:04:16–22:05:27Z, exit=0

- W1-lần1 PASS (delta +1, 0→1); W1-lần2 PASS (delta +1, 2→3 — counter đã là 2 lúc bắt đầu lần2, +1 trôi giữa hai lần); W1-lần3 PASS (delta **+2**, 3→5, "gồm bắn lặp do ghi đè ended còn bật — artifact test" — **F-268-T8-3 TÁI HIỆN lần thứ 4 liên tiếp: 269, 270, 271, 272**). Hạ-cánh-về-target=true cả ba.
- W2 PASS (playhead cuối=30, Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 5→5 sau 3 s, ct cuối=3,819, ended=false, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — run 22:05:43–22:07:56Z, exit=0, live_diags=0

- P1 PASS (extraCount=0), P2 PASS (0), P3 PASS (0), P4-lần1/2/3 PASS (delta +1 cả ba), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `m4-webkit-w7-report.json` ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — run 22:08:11–22:12:04Z, exit=0, live_diags=0

- P1/P2/P3 PASS (extraCount=0), P4-lần1/2/3 PASS (delta +1), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT** (element phát thường suốt 90 s chờ — 0 restart; base=end=8; trong 90 s chờ playhead=30, ct=29,933, paused=true, playing=false suốt; 10 s after-landing n=48/50, ct=29,933, playhead=30, seeking=false). JSON `n2-webkit-w7-report.json` ok=True.

## §6. O8 — KHÔNG CHẠY (gate không qua được — 0/3 run)

### §6.0 O8 — gate poll 1–2 rồi kill (chủ động, để nhả lock)

- **Driver start 22:15:03Z, BOOT-CHECK-OK (#256); preview.tsx 30fe95fd, o8w md5 4994b4fc (không đổi từ 268). Lock acquire 22:15:04Z (vite port 5560, T4 không giữ). O8-GATE POSTBOOT/GST start 22:15:04Z.**
- **poll=1 (22:15:10Z): postboot=0 (none), gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. poll=2 (22:16:10Z): postboot=0 (none), giống hệt.** Driver kill 22:16:23Z (kill theo pgid — F-270-T8-2; trap của driver tự nhả vite lock: log lock ghi `RELEASED hold_s=79` 22:16:23Z). **Không att nào chạy, không JSON O8 nào được tạo, không Xvfb :189/:197 nào được khởi động.**
- **Nguyên nhân kép — cả hai route đều đóng:**
  - (a) Route (i)/(iii): KHÔNG có POSTBOOT_PASS* hay poll `*-postboot-poll*-bc5b4d1e.log` nào cho #256 (kiểm T56/T5 dirs 22:05Z, 22:12Z, 22:14Z — chỉ có file #255). T56 idle từ 21:48Z (không process postboot/O8 nào chạy); T5 đã nộp, không tạo poll #256.
  - (b) Thay thế CHUAN: harness summary `$W/smoke/run-webkit-summary.txt` ghi `85m4=1` — mẫu CHUAN trong driver đòi `85m4=0` (cả hai dạng 6-pha/5-pha) nên grep không khớp, dù selfcheck #256 của T8 tồn tại (`selfcheck-postboot-272t8-bootbc5b4d1e.txt`, 928 B).
- **Vì sao kill sau poll 2 (không để poll 45 phút):** driver GIỮ vite lock trong lúc poll (lock acquire trước gate — thiết kế driver). Để poll tiếp sẽ chặn vite của T56/P1/P2 vô thời hạn trong khi xác suất T56 tạo bằng chứng thấp (idle 28 phút). Kill là quyết định của T8, ghi rõ để parent phán: nếu parent muốn O8 chạy tiếp, cần (1) T56 chạy postboot trên #256 tạo POSTBOOT_PASS-bc5b4d1e (route i), rồi (2) T8-273 (hoặc T8 chạy lại trong đợt này nếu parent cho phép) chạy O8 với gate qua route (i).
- **Ghi chú đếm:** "0/3 run" = NOT RUN (không att nào), không phải 0/21 hay FAIL sản phẩm. O8 chain đề xuất GIỮ 14.

### §6.1 O8 — S2 TrackPanel (không có dữ liệu mới)

- Không có run O8 nào đợt này nên không có S2 mới. F-268-T8-4 vẫn giữ trạng thái ĐÃ SỬA GỐC từ 271 (S2 TrackPanel=true 5/5 run O8 độc lập đợt 271); đợt này không có bằng chứng mới thuận hay chống.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 17 (đề xuất).** Run 1: wk P5 10 mẫu (~2,0 s) + cr P5 0 mẫu — cả hai đều PASS, 0 restart do stall (extraCount=0 cả hai; wk P4/P5 không có extraEvents ngoài P2). P2 +1 là natural-end trong cửa reset (W7 tái hiện), không phải stall. Chuỗi tính theo P5 (probe stall thật), như 271.
- **86n2-clean: 15 → 16 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing; base=end=8).
- **84l10-clean: 1 → 2 (đề xuất).** Run 1: wk E4 PASS + cr E4 PASS (cả hai tới cuối, restart không đổi sau 3 s).

## §8. Bundle + src — dist ĐỔI SANG DpsjYYVi (rebuild 20:48:40Z, TRƯỚC S1); src ĐỔI stabilizePreview.ts 21:54:37Z

- Dist bundle lúc T8 đo: `apps/web/dist/assets/index-DpsjYYVi.js` — md5 `9ef8c5314366fa61f4aed292d8bc0b60`, 1.861.649 B, mtime **20:48:40Z**; `dist/index.html` trỏ DpsjYYVi (mtime 20:48:40Z). **DSS_eF7i KHÔNG CÒN trong dist/assets** (chỉ còn DpsjYYVi trong số file `index-*.js`). CSS `index-BecjykzA.css` md5 `5b581580…` — KHÔNG ĐỔI từ 269 (kiểm trực tiếp 22:21Z). **Đính chính brief (q)-271:** "dist/ chưa copy bundle mới DpsjYYVi" SAI ở thời điểm T8 đo — P1 đã rebuild dist 20:48:40Z (trước S1 mở 20:52:22Z), khớp md5 P1-271 đã ghi (`9ef8c531…`, 1.861.649 B). P1 LIMITS §3.3 nói "dist/ KHÔNG copy" — trên đĩa thì build output đã nằm trong dist/ (vite build outDir mặc định); T10/parent đối chiếu với P1.
- Src md5 theo thời gian (T8 đo trực tiếp):
  - 20:40Z (mở đợt): preview.tsx `30fe95fd`, Inspector `cfa30cda`, stabilizePreview.ts `fd553a32` (mtime 16:30:53Z).
  - 21:41:31Z: không đổi (preview.tsx `30fe95fd`, stabilizePreview.ts `fd553a32`).
  - 21:54:37Z: stabilizePreview.ts → **`6fa0b7c8`** (78.777 B, trước đó 78.780 B) — đổi SAU khi W1 đóng (~21:54:01Z), TRƯỚC harness (21:57:36Z). Không vi phạm W1 (mtime sau khi marker W1 vắng; gate-check PASS 21:54:15Z trước khi đổi — đổi xảy ra trong khoảng 21:54:15–21:54:37Z, sau gate PASS; người đổi chưa xác định — nghi P1, T10/parent đối chiếu).
  - 21:57:26Z (launch harness): preview.tsx `30fe95fd`, Inspector `cfa30cda`, stabilizePreview.ts **`6fa0b7c8`**, dist DpsjYYVi `9ef8c531`.
- **Kết luận đo lường:** harness 5 pha chạy trên vite dev với preview.tsx `30fe95fd` + stabilizePreview.ts `6fa0b7c8` (cả 5 pha — đổi stabilizePreview.ts xảy ra trước khi launch, không đổi giữa chừng). O8 không chạy nên không có bộ số O8. Harness đo trên src MỚI NHẤT lúc launch; dist DpsjYYVi là bundle mới (P1 rebuild từ src có (a') + consts baseline).
- O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (không đổi từ 268); headed script c8acd72e.

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy, cả hai boot)

- **Selfcheck #255** (20:46:06Z, 928 B): **6/6 lib CÓ**, gst-inspect 1624, plugin dir 269, libgst* 79, dpkg 1569, cache 182, lists 37, MemAvailable 1.092 MB, Balloon 5.365.028 kB. (Boot đã chết — chỉ còn giá trị lịch sử.)
- **Selfcheck #256** (21:54:59Z, 928 B, `selfcheck-postboot-272t8-bootbc5b4d1e.txt`): **6/6 lib CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7), gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 182, lists **71**, MemAvailable **2.576 MB**, Balloon **2.760.956 kB**.
- T56 polls #255 (poll0 20:51:04Z + poll2 20:52:06Z, đều `KET LUAN: DU DIEU KIEN`, 816 B mỗi file, byte-identical) — route (iii) cho #255, lỗi thời sau #75. Không có poll/POSTBOOT nào cho #256 (xem §6.0).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — 4/4 CHẠY ĐƯỢC (3 trên #255 trước S1 + re-run đủ 4 trên #256 sau GO)

| Suite | #255 (trước S1 20:52:22Z) | #256 (sau GO 21:40:09Z + W1 21:54Z) |
|---|---|---|
| test-fail-loud | **48/0/0** (20:47–20:48Z, trước harness) | **48/0/0** (21:55–21:56Z, trước harness) + **50/0/0 SAU harness** (22:17–22:18Z, xem dưới) |
| test-bootcheck-waiter | **16/16** (20:48:29Z) | **16/16** (21:56Z) |
| test-waiter-glob | **21/0/0** (boot test=a8df2a27, xong ~20:52:2xZ) | **21/0/0** (boot test=bc5b4d1e, 22:02:32Z, chạy SONG SONG với harness — chỉ dùng fake dir, không chạm vite/browser) |
| test-o8gate-glob | KHÔNG CHẠY (gate-check FAIL 20:52:30Z — S1 đã mở, test từ chối đúng luật) | **9/9** (21:56–21:57Z, G1/G2/G5/G5b/G6/G7/G8 + G3'/G4' iso) |

- **T2 live-$SUM branch — ĐÃ CHỨNG LIVE (đóng nợ 271 §10.1):** test-fail-loud chạy SAU harness (22:17:58Z, live $SUM tồn tại) đạt **50/0/0** — hơn 48 là 2 check T2 nhánh live (backup + khôi phục live $SUM + kiểm md5). md5 kit summary `30394a8e…` và live summary `a0d7b456…` KHÔNG ĐỔI sau test (khôi phục byte-identical). Nhánh khôi phục live $SUM của F-270-T8-2 nay đã chạy live, không còn là "chưa được chạy".
- Check-fresh khôi phục byte-identical (md5 `ae5f0bad…` — như 271; kiểm trong fail-loud T1).

### §10.2 Kit — build cho #255 rồi RE-POINT sang #256 sau GO (F-271-T8-1 đã sửa trong build-kit)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round272-t8/` dựng từ round271-t8 bằng `build-kit-272t8.sh` (chỉ copy script, không scratch/log/JSON; sed 271→272, boot #255; waiter deadline 17:35 → 23:35; O8 driver GIỮ round cũ + BỔ SUNG round272-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK). Build 20:44–20:45Z (gate-check PASS 20:44:45Z trước khi build — S1 mở 20:52:22Z, sau khi build xong).
- **F-271-T8-1 (272): ĐÃ SỬA trong build-kit + chứng bằng grep sau build.** Thêm quy tắc `round271-t8` → `round272-t8` + grep kiểm `round271-t8` sau build (kết quả: 0 sót ngoài build-kit) + sửa claim label `acquire t8-270` → `acquire t8-272` (chứng live: claim file harness là `claim-t8-272-bc5b4d1e.txt` — nhãn round đúng). 0 `pkill` trong 3 driver (F-270-T8-2); kill theo pgid cả 3 driver; POSTBOOT_PASS* glob ×9 trong test-o8gate-glob (F-268-T8-1).
- **Re-point boot #255 → #256 sau GO (22:1xZ, gate PASS 21:54:15Z):** sed 5 file (o8-driver, run-chromium, run-webkit-5pha, run-webkit, test-bootcheck-waiter): full UUID a8df2a27-… → bc5b4d1e-…, prefix a8df2a27 → bc5b4d1e, btime 1796934908 → 1796936743, boot #255 → #256, reboot #74 → #75, "#254 song 14.474 s" → "#255 song 1.835 s". Verify: 0 sót a8df2a27/1796934908 (ngoại trừ build-kit-272t8.sh là bản ghi lịch sử + dòng "#255 song 1.835 s" đúng nghĩa); bash -n 5/5 OK. Test-bootcheck-waiter fake POSTBOOT cũng đổi sang bc5b4d1e (nếu không, G1/G2/G3/G5 sẽ treo tới deadline 23:59 vì waiter kiểm prefix boot hiện tại — bẫy đã tránh).
- Fixture rebuild 2 lần (F-269-T8-1: `set -e` + verify sau mỗi encode): #255 20:46Z 4/4 VERIFY-OK; **#256 21:54:58Z 4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125; /tmp wipe #22 đã xóa bản #255).
- Vite lock: ticket `t8-round272` (harness acquire/release bình thường cả 5 pha; O8 acquire 22:15:04Z, nhả 22:16:23Z sau khi kill — trap nhả lock đúng).
- Claim :199: file claim `claim-t8-272-bc5b4d1e.txt` (nhãn đúng); claim đã release sau khi xong — thư mục claim sạch (chỉ còn PROTOCOL.md + 2 script).

### §10.3 RAM sampler trong harness (run 1, #256)

- `smoke/ram-272t8-webkit.log` (thực ra /tmp/t8-272-run/ram-272t8-webkit.log): **32 mẫu** (21:57:26–22:12:03Z, run 1 duy nhất). MemAvailable 692–2.795 MB (đầu 1.464, cuối 1.294); balloon 2.298.100–3.716.760 kB; load5 lúc cuối 2,97. Avail min 692 MB — máy tải nặng suốt đợt (reboot giữa đợt + 14 lane song song + P1 rebuild).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (GO xác minh 3 nguồn; W1 xác minh riêng)

- DECODE-272: S1 mở 20:52:22Z (marker cả hai đường); D1a driver-272 chạy 2 lần — lần 1 trên #255 (20:55:50Z, chết theo reboot #75), lần 2 trên #256 (21:09:34Z, long + normal-a/b/c/d att1 đều exit=0); **GO 21:40:09Z** (`MARKER DECODE-MEASURING GO (driver-272 ket thuc binh thuong)` trong driver-272.log + dòng trap cùng giờ). T8 xác minh GO bằng 3 nguồn: GO trong log P3 + marker vắng lúc kiểm 21:40:32Z + gate-check PASS 2/2 lúc 21:54:15Z (sau W1 — xem dưới).
- **GO GIẢ 20:55:46Z (khe S1→D1a):** marker vắng ~40 s giữa hai lần driver đặt marker; T8 chỉ đọc trong khe, 0 ghi (xác minh bằng find mtime: không file nào dưới /tmp/waiter-test-* hay round272-t8 đổi sau 20:52:22Z). Không rơi bẫy (bài học (o)-270).
- **W1 (T4 attempt1-bc5b4d1e): 21:40:41–~21:54:01Z.** Mọi lần ghi của T8 đều ngoài cửa W1: kit build/selfcheck/fixtures/tests #255 xong trước 20:52:30Z (trước cả S1); kit re-point/selfcheck/fixtures/tests #256/harness/O8-gate đều sau gate-check PASS 21:54:15Z. O8gate-glob trên #255 TỪ CHỐI chạy 20:52:30Z vì S1 đã mở (đúng luật — test không ghi file giả, không tạo log).
- **T8: 0 F.** Phase-gate run 1: 17 kiểm / 0 hold / 0 mid-window; O8 gate: 2 poll / 0 hold (kill sau poll 2 — không phải mid-window).
- DECODE tổng đợt này là việc của P3 (T8 không đếm). Repo-1 đổi trong cửa là việc của P3/T4/P1 (T8 không đóng góp file repo-1 nào trong cửa).

## §12. Bảng nộp đợt 272 (kiểm trên đĩa lúc viết LIMITS — số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND272_T8_LIMITS.md` | (xem báo cáo nộp) | (xem báo cáo nộp) | viết ~22:18–22:24Z, gate-check PASS ngay trước khi viết |
| 2. `.done` | `docs/PHASE9_ROUND272_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round272-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #256 (bc5b4d1e, btime 1796936743) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265).
- Harness 272: **4/5 pha exit=0** (webkit 84l10=0, webkit 85m4=1, chromium 84l10=0, chromium 85m4=0, chromium 86n2=0). O8: **0/3 run — NOT RUN** (gate postboot=0). Chuỗi đề xuất: O8 **GIỮ 14**; 84l10-clean **1 → 2**; 86n2-clean **15 → 16**; stall 85m4 **sạch đợt thứ 17**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND272_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round272-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-272-T8-1 (mới — T8 TỰ BÁO, O8 không chạy được — phối hợp postboot sau reboot giữa đợt):** reboot #75 giết #255 trong cửa DECODE; không lane nào tạo bằng chứng postboot cho #256 (T56 idle từ 21:48Z). O8 gate của T8 có 3 route — (i)/(iii) đều cần file của T56/T5 cho boot hiện tại, CHUAN cần harness 85m4=0 — cả ba đều đóng cùng lúc (85m4=1 do flake P2). T8 kill driver sau poll 2 để nhả vite lock (79 s) thay vì poll 45 phút chặn các lane. **Bài học đứng:** sau reboot giữa đợt, lane O8 cần xác nhận bằng chứng postboot cho boot mới TRƯỚC khi launch O8 (không launch rồi mới phát hiện gate đóng); T56 nên chạy postboot ngay sau reboot (quy trình hiện tại để T56 tự chạy khi rảnh — đợt này T56 không chạy). Parent/T10 quyết: có cho T8 chạy lại O8 khi T56 đã có POSTBOOT_PASS-bc5b4d1e không, hay để sang đợt 273.
- **F-272-T8-2 (mới — quan sát, P2 W7 tái hiện):** webkit 85m4 P2 +1 do video chạm cuối tự nhiên trong cửa reset (ended-at-duration, ct=30). Không phải stall (P5 PASS, 0 restart). Mẫu này đã biết (W7) — nhưng đợt này nó làm FAIL cả pha 85m4 (exit=1) và chặn CHUAN của O8. Đề xuất: script đo nên loại event ended-at-duration khỏi đếm extra-restart của P2 (nó là hành vi đúng của video, không phải restart dư) — hoặc parent phán P2 không tính vào exit code pha. T8 không sửa script đo chung khi chưa có phán T10.
- **F-268-T8-3 (cũ): CÒN MỞ — artifact bắn lặp delta=+2 TÁI HIỆN lần thứ 4 liên tiếp.** Chromium 84l10 W1-lần3 (+2: 3→5, "gồm bắn lặp do ghi đè ended còn bật — artifact test") run 1. Webkit 84l10 đợt này [1,1,1] (không +2). Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung — ghi nhận đúng bản chất, không sửa số.
- **F-271-T8-1 (cũ): ĐÃ SỬA ở 272 — chứng bằng grep + claim live.** build-kit-272t8.sh có quy tắc `round271-t8` → `round272-t8` + grep kiểm sau build (0 sót); claim label `t8-270` → `t8-272` (claim harness thật là `claim-t8-272-bc5b4d1e.txt`).
- **F-270-T8-2 (cũ): ĐÃ SỬA ở 271, CHỨNG LIVE THÊM ở 272.** (a) 0 `pkill` trong 3 driver (kill theo pgid); chứng live: kill O8 driver sau poll 2 theo pgid, trap nhả vite lock đúng (`RELEASED hold_s=79`). (b) T2 live-$SUM branch nay ĐÃ CHẠY LIVE (fail-loud sau harness 50/0/0; md5 cả hai summary không đổi sau test — xem §10.1).
- **F-269-T8-1 (cũ): CÒN HIỆU LỰC.** rebuild-fixtures có `set -e` + verify sau mỗi encode. Chứng live đợt này: rebuild trên #256 4/4 VERIFY-OK exit 0 (sau wipe #22).
- **F-269-T8-2 (cũ): CÒN HIỆU LỰC — cơ chế báo hiệu :199 dùng thật lần thứ 4.** T8 claim 21:57Z, chạy đủ 5 pha, release sau khi xong; thư mục claim sạch. Không xung đột :199 đợt này (T56 không chạy harness).
- **F-268-T8-1 (cũ): CÒN HIỆU LỰC — chứng lại bằng test.** G3 SKIP trong `test-o8gate-glob-272t8.sh` dùng glob `POSTBOOT_PASS*`; test o8gate-glob chạy được đợt này trên #256: **9/9 PASS** (G5/G5b kiểm trực tiếp driver có glob + 2 danh sách dir DONG NHAT).
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269), KHÔNG CÓ DỮ LIỆU MỚI đợt này.** O8 không chạy nên không có S2 mới; trạng thái giữ nguyên từ 271.
- **Xvfb :197 mồ côi (271 — ĐÃ HẾT):** pid 69505 **ĐÃ CHẾT theo reboot #74** (kiểm 20:40Z: không còn process, không socket /tmp/.X11-unix/X197, không lock /tmp/.X197-lock; kiểm lại 20:52Z: không có Xvfb nào chạy). **Không cần kill gì** (không còn process mồ côi — reboot đã dọn). O8 không chạy nên :197 trống chưa được kiểm chứng bằng run chromium thật — ghi rõ, không suy diễn.
- **Src đổi giữa chừng (stabilizePreview.ts 21:54:37Z):** fd553a32 → 6fa0b7c8 sau khi W1 đóng, trước harness. Harness đo trên `6fa0b7c8` (cả 5 pha — đổi xảy ra trước launch). Người đổi chưa xác định (nghi P1) — T10/parent đối chiếu với P1. Không phải lỗi T8 (vite dev serve src hiện tại lúc launch).
- **Dist đổi giữa chừng (DpsjYYVi 20:48:40Z):** P1 rebuild dist trước S1; brief (q)-271 nói "dist chưa copy DpsjYYVi" đã lỗi thời lúc T8 đo (xem §8). Harness không dùng dist (vite dev) nên số đo không bị ảnh hưởng; chỉ ghi để T10/parent đối chiếu với P1 LIMITS §3.3 ("dist/ KHÔNG copy" mâu thuẫn với file trên đĩa).
- **GO giả không xuất hiện lần 2:** sau khe S1→D1a (20:55:46Z), marker hiện liên tục 20:55:50Z → 21:40:09Z; GO 21:40:09Z có trong log P3 + vắng liên tục sau đó + gate PASS. Bài học (o)-270 vẫn đứng.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
