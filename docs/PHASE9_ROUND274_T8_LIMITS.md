# PHASE9 ROUND 274 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #260 (webkit 84l10 E4 PASS, webkit 85m4 P5 3 mẫu, chromium 84l10 E4 PASS, chromium 85m4 P5 0 mẫu, chromium 86n2 P6 KHÔNG-KẸT) + O8 3/3 run pass 21/21 (webkit att1 + att2 + chromium) — OBJECT-FIT FIX TÁI-VERIFY O8 LẦN 2. F-268-T8-3 HẾT: 0 lần delta +2 trong cả 5 pha (đứt chuỗi 5 đợt liên tiếp 269–273). Reboot #80 (#260→#261) 07:06:48Z SAU khi mọi đo hoàn thành (giữa lúc T8 viết LIMITS) — không ảnh hưởng số đo. T8: 0 F trong cửa DECODE-274.**
> Đợt mở 05:35:51Z 11/12/2026 (12:35:51 +07); hạn cứng 08:35:51Z (15:35:51 +07). FREEZE ~07:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~07:05–07:10Z).

## §1. Verdict — ĐO MỚI 274 (parent quyết FINAL ở §14.2-274)

- **Harness 5 pha (run 1 DUY NHẤT, boot #260): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 [1,1,1]), webkit 85m4 exit=0 (P2 W7 KHÔNG tái hiện lần 2 liên tiếp; P5 3 mẫu ~0,6 s), chromium 84l10 exit=0 (E4 PASS, W1 [1,1,1] — lần3 +1, KHÁC 269–273), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 KHÔNG-KẸT). ALL DONE 06:56:20Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137. Không có dòng DRIVER-EXIT trong log/summary. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (webkit 86n2=-1 = skip theo thiết kế).
- **O8 — 3/3 run pass, FULL PASS:** webkit att1 **exit=0 (21/21 SẠCH)**, webkit att2 **exit=0 (21/21 SẠCH)**, chromium **exit=0 (21/21 SẠCH)**. O8 DONE 07:01:32Z. Gate PASS poll 1 qua route (i) `POSTBOOT_PASS-f4abdf9b` của T56. S2 `MaskPanel + TrackPanel đều hiện` cả 3 run; S3/S5/S7 PASS cả 3 run; E0 sạch cả 3 run. **Object-fit fix TÁI-VERIFY O8 lần 2** — trên đúng src đã verify ở 273 (preview.tsx `fc77a247` + styles.css `6252a9a3` byte-identical; bundle DA3R7cKv giờ nằm trong dist/, xem §6.2 + §8).
- **F-268-T8-3 — HẾT (headline đợt này):** 0 lần delta +2 trong cả 5 pha (wk 84l10 [1,1,1], wk 85m4 P4 [1,1,1], cr 84l10 W1 [1,1,1], cr 85m4 P4 [1,1,1], cr 86n2 P4 [1,1,1]) — đứt chuỗi tái hiện 5 đợt liên tiếp (269, 270, 271, 272, 273). Xem §5.4/§5.5 + §14.
- **Đề xuất chuỗi (parent quyết):** O8 **15 → 16** (FULL PASS 3/3 của OWNER, lần tăng thứ 2 liên tiếp); 84l10-clean **3 → 4** (E4 PASS cả hai engine); 86n2-clean **17 → 18** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 19** (wk P5 3 mẫu + cr P5 0 mẫu; 0 restart do stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-273 (aggregate-273 91.204 B / `2785ec8d`, ĐỢT SẠCH #51)

- Đợt 273 = ĐỢT SẠCH #51; r273 = 14/31/31/29; 204–273 = 889/3.507/3.265/3.218. O8 14 → 15 (owner 3/3 FULL PASS 21/21 + T56 cross-check 3/3 khớp — object-fit fix ĐÃ VERIFY O8); 84l10-clean 2 → 3; 86n2-clean 16 → 17; stall 85m4 sạch đợt thứ 18. DECODE 292 → 294 (2 F). OUTAGE #31 + #32 TÍNH (tổng 30 → 32). CA #110/#111 đều KHÔNG TÍNH (nhạy); F-218 62 → 64; (c2) 15 → 16; nhạy 22 → 24; worker đổi muộn 21 → 23. (m) #257 = 1, #258 = 0 FINAL (n → 139/169); #259 = 1 QUAN SÁT. E-247 23 → 24. Reboot #77/#78 THẬT; **reboot #79 (boot #260) lúc 12:07:41 +07 SAU khi đóng 273**. W273 FINAL 47/572. (q) parent-273 = 79.
- Bàn giao (q)-273 cho T8-274: "harness/O8 trên #260 (KHÔNG phải #259 như chữ trong bàn giao — #259 ĐÃ CHẾT); theo dõi F-268-T8-3 (đợt thứ 5 liên tiếp ở 273); stall theo quy trình đã chốt". T8 làm đúng: mọi đo đợt này trên **#260** (boot sống duy nhất lúc đo; reboot #80 xảy ra 07:06:48Z sau khi đo xong — xem §3).

## §3. Boot — đo trên #260; reboot #80 SAU khi đo xong (07:06:48Z, giữa lúc viết LIMITS)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #260 | f4abdf9b | 05:07:41 (1796965661) | sống 7.147 s (chết 07:06:48Z, reboot #80; kiểm sống 05:40Z, 05:45Z, 06:29Z, 06:43Z, 06:58Z, 07:02Z, 07:05Z) | TẤT CẢ: kit build + selfcheck + fixtures 4/4 + 4/4 suite test + harness run 1 (5/5) + fail-loud sau harness 50/0/0 + O8 3/3 |
| #261 | eab773e5 | 07:06:48 (1796972808) | đang sống (kiểm 07:07Z, 07:08Z) | KHÔNG đo gì (reboot sau khi mọi đo T8 hoàn thành; chỉ viết LIMITS + .done + paths trên boot này) |

- **Reboot #79 #259→#260 lúc 05:07:41Z, TRƯỚC khi đợt mở 28 phút** (đợt mở 05:35:51Z). #259 sống 7.275 s (03:06:26Z → 05:07:41Z). /tmp WIPE #26 sau reboot #79 — T8 build kit + fixtures mới hoàn toàn trên #260 (không dùng lại gì từ #259).
- **Reboot #80 #260→#261 lúc 07:06:48Z — SAU khi mọi đo T8 hoàn thành** (harness xong 06:56:20Z, O8 xong 07:01:32Z; reboot xảy ra giữa lúc T8 viết LIMITS, 19 s sau khi ghi xong phần đầu LIMITS lúc 07:06:29Z). #260 sống 7.147 s (05:07:41Z → 07:06:48Z). Gate-check ngay trước lần append tiếp theo bắt được boot đổi (eab773e5, btime 1796972808) — đúng bài học gate-check-273 (kiểm boot trước mỗi lần ghi). /tmp WIPE #27 (bản /tmp của harness/O8 mất; mọi bằng chứng đã flush về kit dir — summary + 5 JSON harness + 3 JSON O8 + log đều còn, kiểm lại sau reboot: 5/5 JSON ok=True, summary md5 `bf517b1c` không đổi). T56 đang chạy O8 cross-check bị reboot cắt giữa att2 (xem §4). Không marker nào sót (W1 đóng ~06:41Z, DECODE GO 06:27:08Z — cả hai đã đóng trước reboot; gate-check trên #261 PASS 2/2). T4 draft ghi "Không reboot trong đợt (lần đầu kể từ 271)" lúc viết (~06:41Z) — đúng tới thời điểm đó; reboot #80 đến sau khi T4 draft xong.
- Đánh số reboot theo chuẩn P4 (parent (b)-270): #79 = #259→#260, #80 = #260→#261.
- Kernel 7.0.0-56-generic xuyên suốt (như 273).

## §4. Đối chiếu T56-274 / T5-274 / T4-274 / các lane đã nộp (đọc, không phải số của T8)

- **T56-274: POSTBOOT #260 ĐÃ CÓ (route i cho O8 của T8).** `POSTBOOT_PASS-f4abdf9b` 1.732 B, mtime 06:42Z ("POSTBOOT #260 PASS", boot=2026-12-11 05:07:41Z, btime 1796965661, boot_id f4abdf9b-…). Poll0 của T5 cho #260 (`t5-postboot-poll0-f4abdf9b.log`, 816 B, md5 `f5de442e`, 05:52:32Z, `KET LUAN: DU DIEU KIEN`) nằm trong dir round274-t56 — route (iii) cũng sẵn. T56 ghi rõ: poll0 chạy 10 s TRƯỚC khi marker DECODE-274 lên 05:52:42Z, gate CLEAR tại thời điểm đó.
- **T56-274 O8 cross-check: ĐANG CHẠY thì bị reboot #80 cắt.** att1 21/21 PASS (log 07:04Z), att2 bắt đầu 07:04:24Z, reboot #80 07:06:48Z cắt giữa att2 (o8-274t56.log mtime 07:06Z; T56 tự kiểm stale 07:07Z trên #261). T56 chưa nộp LIMITS lúc T8 viết (kiểm 07:02Z + 07:08Z) — cross-check att2/chromium là việc của T56 trên #261 hoặc ghi nhận bị cắt; T8 chỉ ghi những gì tự kiểm: att1 của T56 21/21 khớp hướng với att1 của T8.
- **T4-274 (draft, chưa nộp chính thức):** 3 attempts trên #260 (att1 06:28:40–~06:32:53Z, att2 ~06:33:53–06:36:53Z, att3 ~06:37:53–06:41:23Z theo marker watcher của T8); tickCost 70,0/71,0/73,0; B5 vi phạm attempt1 (RAM min 374 MB); poller verdict 06:41:38Z; poller chạy xuyên DECODE lần đầu với 0 lần ghi trong cửa. T4 dự kiến nộp sau FREEZE như 270–273 (chờ đối chiếu) — hành vi đúng theo brief của T4.
- **P1-274: chưa nộp LIMITS lúc T8 viết.** Arm P bench (bench-274-p.mjs 05:50Z); KHÔNG build bundle mới đợt này (dist/ vẫn DA3R7cKv — xem §8). P1 chờ DECODE (wait-decode274b.log 06:27Z) rồi mới làm tiếp.
- **P3-274: DECODE xong, chưa nộp LIMITS lúc T8 viết.** Driver-274: start 05:56:13Z, long att1 + normal-a/b/c/d att1 đều exit=0, GO 06:27:08Z (xem §11).
- **Các lane khác:** lúc T8 kiểm 07:02Z chưa lane nào nộp LIMITS/.done (P1, P2, P3, P4, T01, T1, T2, T4, T5, T56, T7, T9 đều chưa) — T8 viết trước FREEZE, đối chiếu đầy đủ là việc của T10/parent lúc đóng.

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #260

### §5.0 Driver — launch sau GO + sau W1 đóng, BOOT-CHECK-OK #260, claim :199 mới

- **Driver launch 06:43:11Z (gate-check PASS 06:43:11Z, sau khi W1 đóng ~06:41:23Z + xác nhận vắng 2 lần cách 60 s lúc 06:42:23Z), start 06:43:11Z, BOOT-CHECK-OK (#260)** — kit dựng sẵn cho #260 từ 05:44Z (xem §10.2). CHECK-FRESH-OK (smoke: `OK maxspan=0s wd=0 maxgap=0s`). RAM sampler pgid 96311, Balloon lúc start 4.503.096 kB, MemAvailable 2.088 MB. **XVFB-199-CLAIM-OK ngay**: claim `claim-t8-274-f4abdf9b.txt` — nhãn round ĐÚNG (F-271-T8-1 giữ từ 273). Xvfb :199 pid 96342. Không chờ vite lock ở pha 1 (T4 không giữ — attempt đã đóng; load5=1,42).
- **ALL DONE 06:56:20Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha; lock cuối nhả 06:56:20Z; cooldown ~15 s giữa các pha). **KHÔNG có dòng DRIVER-EXIT** (grep 0 kết quả cả log lẫn summary) — như 271/272/273.
- Src lúc chạy: preview.tsx **fc77a247** + styles.css **6252a9a3** + stabilizePreview.ts **29f227e4** KHÔNG ĐỔI cả 5 pha (kiểm trước harness 06:42Z + sau harness 06:56Z + sau O8 07:01Z — **khác 273**: đợt này src không đổi giữa chừng). Harness chạy trên vite dev (serve src trực tiếp).
- Summary `smoke/run-webkit-summary.txt` 23.925 B / md5 `bf517b1c` (không đổi sau fail-loud + sau reboot #80 — kiểm lại 07:07Z).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — run 06:43:14–06:45:06Z, exit=0

- **W1 3/3 PASS** — lần1 delta +1 (0→1); lần2 delta +1 (1→2); lần3 delta +1 (2→3). Hạ-cánh-về-target=true cả ba; errors=0. **KHÔNG +2** (như 272/273 webkit).
- **W2 PASS** — playhead cuối=30 (tới cuối=true), restart tự nhiên Δ=0, errors=0.
- **E4 PASS — `reachedEnd=true`** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện lần 2 liên tiếp; P5 3 mẫu) — run 06:45:21–06:48:15Z, exit=0, live_diags=0

- P1 PASS (không restart dư, extraEvents=[]); P2 **PASS** — reset xong 1.077 ms, extraEvents=[] (**W7-TÁI-HIỆN KHÔNG xảy ra — đợt thứ 2 liên tiếp sạch** sau 273); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba); **P5 PASS — seek kẹt dài nhất 3 mẫu (~0,6 s), extraEvents=[] — 0 restart do stall**. Script verdict "KẾT QUẢ: KHÔNG FAIL". JSON `m4-webkit-w7-report.json` ok=True.
- Ghi chú: P2 reset 1.077 ms (273: 3.204 ms; 272: 897 ms) — trong dải bình thường, không phải stall (P5 mới là probe stall thật).

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 [1,1,1]) — run 06:48:30–06:49:42Z, exit=0

- W1-lần1 PASS (delta +1, 0→1); W1-lần2 PASS (delta +1, 2→3 — counter đã là 2 lúc bắt đầu lần2, +1 trôi giữa hai lần, như 273); W1-lần3 PASS (delta +1, 4→5). **KHÔNG +2 ở W1-lần3 đợt này** (khác 269–273: lần3 +2 ở 269–272; 273 lần3 cũng +1 — xem §14 về F-268-T8-3). Hạ-cánh-về-target=true cả ba.
- W2 PASS (playhead cuối=29,967, Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=3,978, ended=true, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu; F-268-T8-3 KHÔNG tái hiện) — run 06:49:57–06:52:11Z, exit=0, live_diags=0

- P1 PASS (extraEvents=[]), P2 PASS (reset xong 698 ms, extraEvents=[]), P3 PASS (0 restart), P4-lần1 PASS (delta +1), P4-lần2 PASS (**delta +1** — **F-268-T8-3 KHÔNG tái hiện ở pha này**, khác 273: P4-lần2 +2), P4-lần3 PASS (delta +1), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `m4-webkit-w7-report.json` ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT; F-268-T8-3 KHÔNG tái hiện) — run 06:52:26–06:56:20Z, exit=0, live_diags=0

- P3 PASS (extraEvents=[]), P4-lần1 PASS (delta +1), P4-lần2 PASS (delta +1), P4-lần3 PASS (**delta +1** — **F-268-T8-3 KHÔNG tái hiện lần nữa**, khác 273: P4-lần3 +2), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT** (element phát thường suốt 90 s chờ — 0 restart; trong 90 s chờ playhead=30, ct=30, paused=true, playing=false suốt; 10 s after-landing n=49/50, ct=30, playhead=30, seeking=false). JSON `n2-webkit-w7-report.json` ok=True.

## §6. O8 — 3/3 run pass, FULL PASS (tái-verify object-fit fix / bundle DA3R7cKv)

### §6.0 O8 — trạng thái + gate (PASS poll 1, route i)

- **O8 DONE 07:01:32Z, webkit1=0 webkit2=0 chromium=0 (3/3 run pass).** Driver start 06:58:22Z, BOOT-CHECK-OK (#260); **O8-GATE PASS poll 1 (06:58:23Z)** qua route (i) — `POSTBOOT_PASS-f4abdf9b` của T56 (1.732 B, mtime 06:42Z), gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Route (iii) cũng sẵn (T5 poll0-f4abdf9b, 816 B, 05:52:32Z, `KET LUAN: DU DIEU KIEN`) nhưng gate dừng ở route (i). PHASE-GATE-TONG-KET O8: kiểm=8 hold=0 mid-window=0. Lock acquire 06:58:22Z, release 07:01:33Z (vite sau release curl5560=000000 curl5554=000000). Att1 06:58:23–06:59:25Z; att2 06:59:26–07:00:31Z; chromium 07:00:31–07:01:32Z. Không chạy probe S1 (cả 2 att webkit PASS — driver bỏ qua theo thiết kế).
- O8 driver: `o8-driver-274t8.sh` (bash -n OK); lock ticket `t8-round274`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json). Xvfb :189/:197 của T8 đã dọn sau khi xong (không còn socket X197/X199 của T8 lúc kiểm 07:04Z; X189 pid 112268 start 07:04Z là của T56 cross-check — họ giữ vite lock `t56-round274` lúc đó, không phải sót của T8).
- Src lúc chạy (kiểm trước harness + sau harness + sau O8, không đổi): preview.tsx **fc77a247**, styles.css **6252a9a3**, stabilizePreview.ts **29f227e4**; o8w script md5 4994b4fc (không đổi từ 268), headed script c8acd72e (không đổi từ 268).

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium) — 21/21 cả 3 run

- **WebKit att1 (exit=0, 06:58:23–06:59:25Z): 21/21 True.** JSON `o8w-clicktest-report-attempt1.json` 10.256 B (`run.bootId=f4abdf9b`, pid 108390). S0 setup PASS; S1 tắt auto-proxy PASS; S2 import + thêm clip + cô lập + chọn clip PASS, **S2 `MaskPanel + TrackPanel đều hiện khi chọn clip video` PASS**; S3 bật mask + đặt hình học PASS; S4 mask tĩnh đúng vị trí 2 thời điểm PASS; S5 gắn quỹ đạo + mask bám track (2 thời điểm + lúc đang phát) PASS; S6 (b1/b2a/b2b/b3/b4) gợi ý O5 PASS; S7 cô lập clip B + bóng nằm giữa mask 2 thời điểm PASS; **E0 PASS** (không lỗi JS/pageerror/crash).
- **WebKit att2 (exit=0, 06:59:26–07:00:31Z): 21/21 True.** JSON `o8w-clicktest-report-attempt2.json` 10.256 B (pid 109061). Cùng danh sách 21 bước, tất cả True — giống hệt att1.
- **Chromium (exit=0, 07:00:31–07:01:32Z): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.621 B (pid 109809). Cùng cấu trúc 21 bước (bản headed: S3 ellipse cx 35% w/h 30%; S5 file input thật; S7 video đứng yên, mask bám track). Precheck: `previewFix=True` (preview.tsx có marker 'đợt 87'), hint 8/8 keys merged. **E0 PASS** (không lỗi JS/unhandledrejection).

### §6.2 O8 — verdict tái-verify object-fit fix (parent quyết): FIX TÁI-VERIFY LẦN 2

- **Kết luận:** object-fit fix **TÁI-VERIFY O8 lần 2** (3/3 run 21/21 trên cùng src đã verify ở 273). Phạm vi đo chính xác:
  - (a) O8 serve vite dev src trực tiếp, KHÔNG serve file dist (tiền lệ mọi đợt). Fix files **preview.tsx `fc77a247` + styles.css `6252a9a3` byte-identical với src mà P1-272 build ra DA3R7cKv** (T8 kiểm trực tiếp trước harness 06:42Z + sau harness 06:56Z + sau O8 07:01Z — không đổi).
  - (b) Bundle file DA3R7cKv **nay nằm trong dist/** (`apps/web/dist/assets/index-DA3R7cKv.js` md5 `2ae285d9c9916a07b478cbd5914fb3ab`, 1.861.794 B, copy vào dist/ 05:49Z đợt này — khác 273: dist/ lúc đó vẫn DpsjYYVi). Md5 khớp từng ký tự với P1-273 B-verify.
  - (c) Src lúc O8 chạy có stabilizePreview.ts `29f227e4` — **giống hệt src lúc O8-273 chạy** (không còn điểm "mới hơn DA3R7cKv 1 file" như caveat (c) của 273 §6.2 theo nghĩa so với lần verify trước; so với baseline build DA3R7cKv `fd553a32` vẫn khác 1 file không thuộc fix, không nằm trên đường O8 kiểm).
- **Đề xuất: O8 15 → 16.** 3/3 run pass của OWNER lần thứ 2 liên tiếp (273: 14 → 15; 274: 15 → 16). T56 cross-check att1 21/21 khớp hướng (att2 bị reboot #80 cắt — parent đối chiếu khi T56 nộp).

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- S2 `MaskPanel + TrackPanel đều hiện` PASS 3/3 run O8 độc lập đợt này (T8 att1 + att2 + chromium). F-268-T8-4 vẫn sửa gốc (P1-269); cộng dồn: 5/5 run đợt 271 + 3/3 run T56 đợt 272 + 3/3 run T8 đợt 273 + 3/3 run T8 đợt này (+ att1 T56 đợt này 21/21). Không có bằng chứng hồi quy.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 19 (đề xuất).** Run 1: wk P5 3 mẫu (~0,6 s) + cr P5 0 mẫu — cả hai đều PASS, 0 restart do stall (extraEvents=[] cả hai; wk P2 KHÔNG +1 đợt này — W7 không tái hiện lần 2 liên tiếp). Chuỗi tính theo P5 (probe stall thật), như 271/272/273. Không có stall thật nào đợt này; mọi mẫu kẹt đều là artifact đo ngắn (≤3 mẫu, ≤0,6 s) trong ngưỡng PASS.
- **86n2-clean: 17 → 18 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing).
- **84l10-clean: 3 → 4 (đề xuất).** Run 1: wk E4 PASS + cr E4 PASS (cả hai tới cuối, restart không đổi sau 3 s).

## §8. Bundle + src — DA3R7cKv nay trong dist/; src không đổi trong đợt; P1 không build bundle mới

- **Bundle DA3R7cKv — trong dist/ từ đợt này:** `apps/web/dist/assets/index-DA3R7cKv.js` md5 **`2ae285d9c9916a07b478cbd5914fb3ab`**, 1.861.794 B, mtime 05:49Z 11/12 (copy vào dist/ đợt này; 273 dist/ vẫn DpsjYYVi). Khớp từng ký tự với P1-272 gốc + P1-273 B-verify. CSS `index-DKca3f66.css` 96.416 B cùng mtime.
- **P1-274 không build bundle mới** (kiểm dir round274-p1 lúc 07:02Z: không có dist274 staging; arm P bench-274-p.mjs 05:50Z + wait-decode274b.log 06:27Z; chưa nộp LIMITS). Không có bundle nào mới hơn DA3R7cKv để verify đợt này — O8 tái-verify trên src của DA3R7cKv.
- **Src drift trong đợt 274 (find mtime trên `apps/web/src`, mốc mở đợt 05:35:51Z):** chỉ 1 file đổi — `apps/web/src/lib/reverseAudio274P3.test.ts` (34.496 B, 05:46:56Z, test của P3) — **KHÔNG import bởi file src nào khác** (grep 0 kết quả ngoài chính nó) nên không ship trong bundle. Ba file đo (preview.tsx `fc77a247`, styles.css `6252a9a3`, stabilizePreview.ts `29f227e4`) không đổi từ cuối đợt 273 xuyên suốt harness + O8 đợt này.
- **T8 không rebuild bundle đợt này** (khác 273): src byte-identical với src lúc T8-273 rebuild ra CLLd2B_0 (7eccf65e, 1.861.552 B) nên rebuild lại chỉ cho cùng kết quả; dist/ đã chứa DA3R7cKv đúng md5. Nếu parent muốn rebuild chứng lại, làm được trong ~30 s ngoài cửa đo.
- **Kết luận đo lường:** harness 5 pha + O8 3 run đều đo trên vite dev với preview.tsx `fc77a247` + styles.css `6252a9a3` + stabilizePreview.ts `29f227e4` (một src duy nhất, không đổi giữa chừng — khác 273).

## §9. Postboot + selfcheck — kiểm trực tiếp trên #260

- **Selfcheck #260** (05:45:21Z, 928 B, `smoke/selfcheck-postboot-274t8-bootf4abdf9b.txt`): **6/6 lib CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7), gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 182, lists 37, MemAvailable **1.016 MB**, Balloon **5.158.496 kB**. (Boot đã chết 07:06:48Z — bằng chứng postboot cho #260 giữ nguyên giá trị cho số đo trên #260.)
- T5 poll0 #260 (05:52:32Z, 816 B, `KET LUAN: DU DIEU KIEN`) — route (iii). T56 POSTBOOT_PASS-f4abdf9b (1.732 B, 06:42Z) — route (i), O8-274 dùng file này. T56 selfcheck của họ (06:41:39Z): 6/6 lib, GST 1624/269, dpkg 1569 — khớp T8.
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — 4/4 CHẠY ĐƯỢC trên #260 (trước S1) + fail-loud sau harness

| Suite | Kết quả #260 |
|---|---|
| test-fail-loud | **48/0/0** (05:46Z, trước harness) + **50/0/0 SAU harness** (06:57:42Z — xem dưới) |
| test-bootcheck-waiter | **16/16** (05:47Z) |
| test-waiter-glob | **21/0/0** (boot test=f4abdf9b; gate-check 05:48:07Z, xong ~05:52Z — trước S1 05:52:42Z) |
| test-o8gate-glob | **9/9** (G1/G2/G5/G5b/G6/G7/G8 + G3'/G4' iso; gate-check 05:52:13Z, log ghi cuối 05:52:20Z — **22 s trước khi marker S1 lên 05:52:42Z**, xem §11) |

- **T2 live-$SUM branch — CHẠY LIVE lần thứ 4 liên tiếp (271, 272, 273, 274):** test-fail-loud chạy SAU harness (06:57:42Z, live $SUM tồn tại) đạt **50/0/0** — hơn 48 là 2 check T2 nhánh live (backup + khôi phục live $SUM + kiểm md5). Md5 kit summary `bf517b1c…` (23.925 B) không đổi sau test (khôi phục byte-identical) và không đổi sau reboot #80 (kiểm lại 07:07Z).
- Check-fresh khôi phục byte-identical (smoke: `OK maxspan=0s wd=0 maxgap=0s` — như 271/272/273; kiểm trong fail-loud T1 + CHECK-FRESH-OK ở đầu harness).

### §10.2 Kit — build cho #260 ngay đầu đợt (không cần re-point như 273)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round274-t8/` dựng từ round273-t8 bằng `build-kit-274t8.sh` (chỉ copy script, không scratch/log/JSON; sed 273→274, boot #260; waiter deadline 05:35 → 08:35; O8 driver GIỮ round cũ + BỔ SUNG round274-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK). Build 05:43–05:44Z (gate-check PASS 05:43:12Z + 05:44Z trước khi build — S1 mở 05:52:42Z, sau khi build xong).
- **Nhãn 274T8 đúng ngay từ build** (F-273-T8-0 giữ: gate-check log ghi `GATE-CHECK-274T8`; grep sau build: 0 sót `273T8`, 0 sót `round273-t8`, 0 sót `273t8`, 0 sót boot cũ efb47299/2829eaa7/btime cũ ngoài build-kit).
- **F-271-T8-1 (cũ): chứng lại bằng grep + claim live.** build-kit-274t8.sh có quy tắc `round273-t8` → `round274-t8` + grep kiểm sau build (0 sót); claim label `t8-273` → `t8-274` (claim harness thật là `claim-t8-274-f4abdf9b.txt`). 0 `pkill` trong 3 driver (F-270-T8-2); kill theo pgid cả 3 driver; POSTBOOT_PASS* glob ×9 trong test-o8gate-glob (F-268-T8-1).
- Fixture rebuild 1 lần trên #260 (F-269-T8-1: `set -e` + verify sau mỗi encode): 05:45Z **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125; kiểm md5 trực tiếp sau rebuild).
- Vite lock: ticket `t8-round274` (harness acquire/release bình thường cả 5 pha; O8 acquire 06:58:22Z, nhả 07:01:33Z sau khi xong — trap nhả lock đúng).
- Claim :199: file claim `claim-t8-274-f4abdf9b.txt` (nhãn đúng); claim đã release sau khi xong — thư mục claim sạch (chỉ còn PROTOCOL.md + 2 script, kiểm 07:04Z).

### §10.3 RAM sampler trong harness (run 1, #260)

- `smoke/ram-274t8-webkit.log`: **29 mẫu có timestamp** (06:43:11–06:56:12Z, run 1 duy nhất; 31 dòng gồm header + dòng phân pha chromium). MemAvailable 903–2.374 MB (đầu 2.089, cuối 1.121; **min 903 MB** lúc 06:53:42Z trong pha chromium 86n2); balloon 3.621.792–4.577.680 kB; load5 lúc cuối 3,88. Avail min 903 MB — thoải mái hơn 273 (min 658 MB) nhờ không reboot giữa đợt + ít lane chạy chồng lúc harness (T4 đã đóng, DECODE đã GO).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (GO xác minh 3 nguồn; W1 xác minh riêng)

- DECODE-274: S1 mở **05:52:42Z** (marker cả hai đường, 0 B); D1a driver-274 start 05:56:13Z (long att1 + normal-a/b/c/d att1 đều exit=0); **GO 06:27:08Z** (`MARKER DECODE-MEASURING GO (driver-274 ket thuc binh thuong)` trong driver-274.log + dòng trap cùng giờ). T8 xác minh GO bằng 3 nguồn: GO trong DLOG P3 + marker vắng 2 lần cách 60 s (watcher của T8: vắng 06:27:48Z + 06:28:49Z) + gate-check PASS trước khi launch harness (06:43:11Z).
- **Khoảng hở marker S1→D1a (~05:55–05:56Z):** watcher của T8 thấy marker vắng ở lần kiểm 05:55:48Z rồi hiện lại 05:57:48Z (driver đặt marker khi start 05:56:13Z). Watcher KHÔNG báo GO giả ở khoảng hở này vì đòi thêm dòng GO — nhưng dòng GO nó tìm thấy sau đó là chữ trong script `run-all274.sh` (chứa sẵn chuỗi `DECODE-MEASURING GO`), không phải DLOG thật; T8 xác minh lại bằng DLOG thật (`driver-274.log` dòng 13) trước khi đo. Xem F-274-T8-0 (§14).
- **Sát cửa nhất đợt này:** test-o8gate-glob ghi log cuối 05:52:20Z, marker S1 lên 05:52:42Z — **margin 22 s**. Gate-check của test (05:52:13Z) thấy marker vắng đúng sự thật; mọi lần ghi của test (log + file giả iso đã xóa sạch) đều trước khi marker lên. T5 poll0 cũng xong 05:52:32Z (10 s trước marker). Không lần ghi nào của T8 rơi vào cửa DECODE.
- **W1 (T4 attempt1 + attempt2 + attempt3 trên #260):** att1 06:28:40–~06:32:53Z, att2 ~06:33:53–06:36:53Z, att3 ~06:37:53–06:41:23Z (theo marker watcher của T8, kiểm mỗi 30 s; khoảng hở ~60 s giữa các attempt là marker gỡ tạm). Mọi lần ghi của T8 đều ngoài cửa W1: kit build/selfcheck/fixtures/4 suite test xong trước S1; harness launch 06:43:11Z (sau khi W1 đóng + xác nhận vắng 2 lần cách 60 s lúc 06:42:23Z); O8 06:58:22Z. **Harness KHÔNG chạy trong cửa W1** (không lặp F-273-P2-1).
- **T8: 0 F.** Phase-gate harness run 1: 17 kiểm / 0 hold / 0 mid-window; O8: 8 kiểm / 0 hold / 0 mid-window.
- DECODE tổng đợt này là việc của P3 (T8 không đếm). Repo-1 đổi trong cửa là việc của P3/P1 (T8 không đóng góp file repo-1 nào trong cửa; rebuild fixture + suite test ghi trong kit dir của mình + /tmp, đều trước S1).

## §12. Bảng nộp đợt 274 (kiểm trên đĩa lúc viết LIMITS — số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND274_T8_LIMITS.md` | (xem báo cáo nộp) | (xem báo cáo nộp) | viết ~07:05–07:10Z, gate-check PASS ngay trước mỗi lần ghi (kể cả sau reboot #80) |
| 2. `.done` | `docs/PHASE9_ROUND274_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round274-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc đo: #260 (f4abdf9b, btime 1796965661); boot lúc chốt nộp: **#261** (eab773e5, btime 1796972808, reboot #80 07:06:48Z sau khi đo xong) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265 + gate-check-273).
- Harness 274: **5/5 pha exit=0** (webkit 84l10=0, webkit 85m4=0, chromium 84l10=0, chromium 85m4=0, chromium 86n2=0). O8: **3/3 run pass 21/21** (webkit1=0, webkit2=0, chromium=0). Chuỗi đề xuất: O8 **15 → 16**; 84l10-clean **3 → 4**; 86n2-clean **17 → 18**; stall 85m4 **sạch đợt thứ 19**. **F-268-T8-3 HẾT** (0 lần +2).

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND274_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round274-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): HẾT Ở ĐỢT 274 — 0 lần delta=+2 trong cả 5 pha, đứt chuỗi tái hiện 5 đợt liên tiếp (269–273).** Chi tiết: wk 84l10 W1 [1,1,1]; wk 85m4 P4 [1,1,1]; cr 84l10 W1 [1,1,1] (lần3 +1 — 269–272 lần3 +2, 273 lần3 +1 nhưng +2 xuất hiện ở cr 85m4 P4-lần2 + cr 86n2 P4-lần3); cr 85m4 P4 [1,1,1]; cr 86n2 P4 [1,1,1]. Tổng 15 lần đo delta (3 W1-wk + 3 P4-wk + 3 W1-cr + 3 P4-cr-85m4 + 3 P4-cr-86n2) đều +1. Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung — ghi nhận đúng bản chất: artifact bắn lặp không tái hiện đợt này; parent quyết đóng F-268-T8-3 hay giữ mở theo dõi thêm (T8 đề xuất: ghi HẾT, theo dõi thêm 1 đợt nữa trước khi đóng hẳn vì artifact từng biến mất 1 pha rồi quay lại).
- **F-274-T8-0 (mới — T8 TỰ SỬA QUY TRÌNH): GO-watcher match nhầm chữ trong script.** Watcher chờ GO của T8 grep chuỗi `DECODE-MEASURING GO` trong cả dir round274-p3 và match `run-all274.sh` (script chứa sẵn chuỗi đó trong lệnh echo/trap) thay vì DLOG thật. Marker vắng là thật (GO thật 06:27:08Z) nên kết luận không sai, nhưng bằng chứng yếu hơn chuẩn 3 nguồn. T8 xác minh lại bằng DLOG thật (`driver-274.log` dòng 13: `06:27:08 MARKER DECODE-MEASURING GO (driver-274 ket thuc binh thuong)`) trước khi đo. Bài học đứng: watcher GO chỉ grep file DLOG (`driver-<round>.log`), không grep cả dir (script điều khiển chứa sẵn chuỗi GO).
- **Reboot #80 giữa lúc viết LIMITS (07:06:48Z):** gate-check trước lần append bắt được boot đổi — cơ chế gate-check-trước-mỗi-lần-ghi hoạt động đúng (bài học gate-check-273). Mọi số đo hoàn thành trước reboot trên #260; bằng chứng đã flush về kit dir nên /tmp WIPE #27 không mất dữ kiện nào (5/5 JSON harness ok=True + summary md5 không đổi, kiểm lại sau reboot). T56 O8 cross-check bị cắt giữa att2 — việc của T56 ghi nhận; att1 của T56 (21/21) đã có trước reboot.
- **F-273-T8-0 (cũ): GIỮ — nhãn 274T8 đúng từ build-kit** (grep sau build 0 sót 273T8; log gate-check ghi `GATE-CHECK-274T8`).
- **F-271-T8-1 (cũ): chứng lại bằng grep + claim live.** 0 sót `round273-t8` sau build; claim harness thật là `claim-t8-274-f4abdf9b.txt`.
- **F-270-T8-2 (cũ): chứng live lại.** (a) 0 `pkill` trong 3 driver (kill theo pgid); O8 driver nhả vite lock đúng sau khi xong (07:01:33Z, curl 000000/000000). (b) T2 live-$SUM branch chạy live lần thứ 4 liên tiếp (fail-loud sau harness 50/0/0; md5 summary không đổi sau test + sau reboot).
- **F-269-T8-1 (cũ): CÒN HIỆU LỰC.** rebuild-fixtures có `set -e` + verify sau mỗi encode; chứng live đợt này: rebuild trên #260 4/4 VERIFY-OK exit 0.
- **F-269-T8-2 (cũ): CÒN HIỆU LỰC — cơ chế báo hiệu :199 dùng thật lần thứ 6.** T8 claim 06:43Z, chạy đủ 5 pha, release sau khi xong; thư mục claim sạch. Không xung đột :199 đợt này.
- **F-268-T8-1 (cũ): CÒN HIỆU LỰC — chứng lại bằng test.** G3 SKIP trong `test-o8gate-glob-274t8.sh` dùng glob `POSTBOOT_PASS*`; test o8gate-glob chạy được đợt này trên #260: **9/9 PASS** (G5/G5b kiểm trực tiếp driver có glob + 2 danh sách dir ĐỒNG NHẤT, đã bổ sung round274-t56).
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269), THÊM BẰNG CHỨNG đợt này.** O8 3/3 run S2 TrackPanel=true (xem §6.3).
- **F-272-T8-1 (cũ — O8 không chạy được do thiếu postboot sau reboot giữa đợt): QUY TRÌNH GIỮ ĐÚNG đợt này.** T56 tạo POSTBOOT_PASS-f4abdf9b cho #260 (06:42Z) + T5 poll0 #260 (05:52:32Z) — O8 gate của T8 PASS ngay poll 1 (06:58:23Z). Khác 272 (không lane nào tạo bằng chứng cho boot mới).
- **F-272-T8-2 (cũ — P2 W7 tái hiện làm FAIL pha): KHÔNG tái hiện đợt thứ 2 liên tiếp** (273 + 274 đều sạch; wk P2 reset 1.077 ms PASS). Đề xuất cũ (loại event ended-at-duration khỏi đếm P2) vẫn để parent/T10 quyết — 2 đợt sạch liên tiếp làm yếu thêm nhu cầu sửa.
- **Src không đổi giữa chừng đợt này** (khác 273: stabilizePreview.ts đổi 03:59:06Z giữa harness): harness + O8 đo trên cùng 1 src (fc77a247/6252a9a3/29f227e4) — so sánh với 273 sạch hơn.
- **W1 chạy SAU GO đợt này** (T4 attempt 06:28:40–06:41:23Z, ngay sau GO 06:27:08Z; khác 273: W1 chạy trước S1). T8 chờ W1 đóng mới launch harness — không vi phạm, nhưng harness bắt đầu muộn hơn (06:43Z) so với nếu W1 chạy trước S1. Ghi để parent/T10 cân lịch đợt sau.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
