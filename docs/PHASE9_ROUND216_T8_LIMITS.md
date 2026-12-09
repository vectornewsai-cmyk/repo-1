# PHASE9_ROUND216_T8_LIMITS.md — T8 đợt 216 (harness vite 6/6 + O8 + V5 + theo dõi E4 FAIL, trên boot #154)

**Đợt 216** (mở lượt cron 00:35:51 +07 30/11/2026 = 17:35:51Z 29/11, run 227; hạn cờ ~20:00Z, hạn cứng 20:35:51Z 29/11/2026). Đợt thứ 26 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-215 `docs/PHASE9_ROUND215_LIMITS.md` (**83.105 B, md5 `b6424fc1`** — §14.2-215 do parent viết trực tiếp lượt handoff 00:39 +07 30/11/2026, run 226; xem §V + F-216-T8-4 về việc bản brief ban đầu là bản điền sẵn). **Boot đo THỰC TẾ #154** (b076c771, btime 18:33:13Z — KHÔNG phải #153 như brief, do reboot giữa đợt, xem §1b). **T8 đóng 19:45Z — TRONG hạn cờ ~20:00Z.**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#154) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 19:27:54Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #154. **Chuỗi 6/6: 7 → 8 (đề xuất).** 84l10 WebKit PASS **10 → 11** (đề xuất); 86n2-P1 WebKit PASS **35 → 36** (P1 PASS 19:16:58.508Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **E4 FAIL — KẾT LUẬN FLAKE ĐỨNG (phân tích §D2, parent phán cuối).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct=4, ended=true; W1-lần1 đồng bộ chỉ **1,2 s**). Bằng chứng phân biệt nay 7/7 điểm khớp luật "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (FAIL 9,9 s/6,5 s; PASS 0,7 s/0,7 s/1,0 s/1,8 s/1,2 s). Không sửa code.
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ HAI LIÊN TIẾP:** WebKit 85m4 PASS (exit=0, 19:16:08Z), P3 waitForPlaySync PASS 19:15:12.207Z — playhead tiến bình thường, không đóng băng ở 0.633; 0 dòng WATCHDOG-137.
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (19:31:46Z + 19:32:40Z + 19:33:38Z; DONE 19:33:38Z).** Trên thư mục GST thật 269 .so (replay #154 cài 18:38:44Z) — KHÔNG symlink.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **9 → 10** (đề xuất); B2 **10 → 11** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #84 0/1, theo T4-216) nên tối đa 3/5 chân dù P4/T9 chưa đóng; 2 chân của T8 đạt (harness 6/6 ✓ + O8 3/3 ✓).
- **Yên #84: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-216: LIMITS 33.322 B, `9cbb398c`, 19:07Z; .done 1.752 B, `8be37608`, 19:08:53Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần 1** (#83 1/1 → #84 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818.
- **Gate: GATE-FOUND poll=35 19:08:56Z trên boot #154 (waiter-2) — waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa).** T4 đo trên #153 (att1) + #154 (att2/3), harness chạy trên #154 — cùng mẫu đợt 214/215 (T4 đo trên boot cũ hơn, harness chạy trên boot mới sau reboot), gate phán HỢP LỆ về thực chất theo tiền lệ (g1)-214 (xem §1b; parent/T10 phán cuối).
- **REBOOT #154 GIỮA ĐỢT (18:33:13Z):** #153 chết sau 2h03m29s (7.409 s); waiter-1 + watcher canh .done của T8 chết theo reboot; /tmp fixture mất — rebuild lại sau gate, md5 khớp đợt 125 (4/4).
- **RAM balloon max 5.617.916 kB (87,2% trần)**; mean 5.215.865 kB; avail min 478 MB (19:27:19Z, pha Chromium 86n2).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa — parse bằng python, xem §8; 13 poll im lặng trong cửa theo đúng luật F-203-T8-1; 3 dòng "trùng giờ cửa" trong log chỉ là nội dung .done của T4 được `cat` vào lúc GATE-FOUND, không phải lần ghi trong cửa — xem F-216-T8-3).
- **§14.2-215 THẬT ĐÃ ĐƯỢC DÙNG LÀM NGUỒN QUYẾT** (83.105 B, `b6424fc1`, SẠCH — lần sạch thứ 16 theo hồ sơ đứng, xem §V; T8 đọc bản điền sẵn lúc bắt đầu ~18:14Z rồi đọc lại bản thật sau khi T4 phát hiện việc thay thế lúc 19:00Z — xem F-216-T8-4).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 16:29:44Z | **Boot #153 (4b695790) bắt đầu** (btime; #152 chết ~16:29:44Z, sống 1h59m12s). |
| 17:35:51Z | Đợt 216 mở (run 227 sched). |
| 18:15:12Z | **Aggregate-215 BỊ THAY §14.2** (bản điền sẵn `f8928869` 81.656 B → bản parent thật `b6424fc1` 83.105 B — T8 đọc bản điền sẵn lúc bắt đầu, xem F-216-T8-4). |
| ~18:16Z | T8 setup: copy + relabel script 215t8→216t8; symlink diag-stall 3 nơi → 216t8. |
| 18:17:55Z | Selfcheck #1 trên #153: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 .so. |
| ~18:18Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca khớp hệt 214. Fixture /tmp còn nguyên 4/4 md5 (trên #153). |
| 18:19:25Z | Waiter-1 khởi động (deadline 20:00Z). Poll 1: t4=0 postboot=1 (#153). |
| 18:19:56–18:24:22Z | **W1a (attempt1 T4, #153).** Waiter poll im lặng trong cửa (poll 2–5 không ghi). |
| 18:33:13Z | **REBOOT GIỮA ĐỢT — boot #153 chết; boot mới b076c771 (#154).** Waiter-1 chết theo reboot (poll cuối 15 lúc 18:33:26Z — linger 13 s sau btime mới, xem F-216-T8-2); watcher canh .done của T8 chết (SIGTERM); /tmp fixture mất. |
| 18:33:13Z | **Boot #154 (b076c771) bắt đầu** (btime; #153 sống 2h03m29s = 7.409 s). |
| 18:34:53Z | Waiter-2 khởi động lại trên #154 (APPEND log, không truncate). Poll 1: t4=0 postboot=0. |
| 18:35:20Z | Selfcheck #2 trên #154: libs 6/6 CÓ; **GST chưa replay xong** (gst-inspect VANG, plugin dir 32 .so, dpkg 331 dòng). |
| 18:37:55Z | Waiter-2 poll 4: postboot=1 (qua đường (b) gate0wait của T4 — xem §1b). |
| 18:38:44Z | **POSTBOOT_PASS #154 CÓ** (T56-216, poll=0, replay-day-du, dpkg 1.510). |
| 18:43:30–18:48:21Z | **W1b (attempt2 T4, #154).** Waiter poll im lặng trong cửa (poll 10–14 không ghi). |
| 18:49:06–18:52:36Z | **W1c (attempt3 T4, #154).** Waiter poll im lặng trong cửa (poll 16–18 không ghi). |
| 19:08:29Z | **T4 .done v1** (1.751 B, `a8f1de21`) — yên #84 0/1. |
| 19:08:53Z | **T4 .done v2** (1.752 B, `8be37608`) — viết lại, thêm dòng Paths (xem F-216-T8-5). |
| 19:08:56Z | **GATE-FOUND poll=35 (waiter-2)** — t4=OK (đường .done thật) + postboot đường (a) + no-lock. |
| 19:11:51Z | Selfcheck #3 trên #154: libs 6/6, GST 269, gst-inspect 1.624, dpkg 1.510. |
| ~19:12Z | Rebuild fixture lần 2 (sau reboot #154): md5 khớp đợt 125 (4/4). |
| 19:12:18–19:27:54Z | **Harness 6/6 trên #154, ALL DONE 19:27:54Z, toàn exit=0.** |
| 19:30:47–19:33:38Z | **O8 3/3 PASS** (S1 PASS cả 3, 21/21 mỗi lần). O8 DONE 19:33:38Z. |
| ~19:34Z | Hậu kiểm replay (pre = post, diff trống). |
| 19:38Z | T8 đóng LIMITS này (TRONG hạn cờ ~20:00Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND216_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter-2 poll 35 đã thấy t4=OK ngay khi .done v2 ghi xong 19:08:53Z (3 s trước poll).
- **Waiter-1 (18:19:25Z–18:33:26Z, boot #153): 15 poll thử, 11 dòng ghi, t4=0 postboot=1 suốt.** t4=0 là ĐÚNG lúc đó (T4 chưa ghi .done). Poll 2–5 (18:20:25–18:23:25Z) im lặng trong W1a (đúng luật F-203-T8-1: poll trong bộ nhớ, không ghi). **Chết theo reboot #154 18:33:13Z** (poll cuối 15 lúc 18:33:26Z, 13 s sau btime mới — linger host-side, xem F-216-T8-2).
- **Waiter-2 (18:34:53Z–19:08:56Z, boot #154): 35 poll thử, 26 dòng poll + GATE-FOUND poll=35.** Poll 1–3: postboot=0 (POSTBOOT #154 chưa có — replay-watch mới respawn); **poll 4 (18:37:55Z): postboot=1 qua đường (b)** (log gate0wait live của T4 chứa "KET LUAN: DU DIEU KIEN chay WebKit" + btime #154 — POSTBOOT_PASS #154 chỉ ghi 18:38:44Z, sau poll 4); từ poll 5 postboot=1 qua đường (a) `round216-t56/POSTBOOT_PASS` chứa boot b076c771. Poll 10–14 im lặng trong W1b; poll 16–18 im lặng trong W1c. **GATE-FOUND: CÓ (poll=35 waiter-2, 19:08:56Z). WAIT-DEADLINE: False** (gate gặp trước deadline 20:00Z). **REBOOT: False trong log waiter-2** (khởi động mới trên boot mới nên không ghi dòng `!!! REBOOT` — reboot được ghi rõ ở đây và §1, không giấu; waiter-1 cũng không ghi dòng REBOOT vì chết trước khi kịp poll sau reboot).
- **Tổng log waiter: 37 dòng "poll " + 1 dòng GATE-FOUND + 12 poll im lặng trong cửa** (4 trong W1a + 5 trong W1b + 3 trong W1c = 12; 37 + 12 + 1 = 50 poll thử). **0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 18:19:56–18:24:22Z, W1b 18:43:30–18:48:21Z, W1c 18:49:06–18:52:36Z — xem F-216-T8-3 về 3 dòng "trùng giờ cửa" chỉ là nội dung .done được cat vào).
- **Cơ sở thực chất để chạy harness 19:12:18Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #84 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 18:52:36Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, watcher T4 thoát 18:52:36Z); (3) vite lock TRỐNG lúc 19:11:21Z (0 ticket + 73 cooldown); (4) POSTBOOT #154 = 1 (ghi 18:38:44Z, poll=0, replay-day-du); (5) selfcheck #3 trên #154: libs 6/6 + debroot 269 plugin + gst-inspect 1.624 dòng. **Cùng mẫu đợt 214/215** (T4 đo trên boot cũ hơn → harness chạy trên boot mới sau reboot, parent phán GATE-FOUND về thực chất ở (g1)-214/(g1)-215).
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #154, KHÁC boot T4 đo attempt1 (#153). Chuỗi một-boot của HARNESS vẫn nguyên vẹn (cả 6 pha trên #154); chỉ quan hệ "cùng boot với T4" là đứt do reboot sau khi attempt1 xong (18:33:13Z, sau W1a 18:24:22Z). Attempt2/3 của T4 chạy trên #154 (cùng boot với harness) — chỉ attempt1 là trên #153. T4 LIMITS §1 ghi rõ reboot giữa đợt; T8 không tự sửa LIMITS T4.
- Postboot trên boot #154 = 1 theo đường (a) `round216-t56/POSTBOOT_PASS` chứa boot b076c771 (watcher-216 ghi 18:38:44Z, "replay-day-du", dpkg 1510 dòng). Đường (b) đã dùng trước đó (poll 4, 18:37:55Z — gate0wait live của T4). Cờ cũ #153 lưu POSTBOOT_PASS-4b695790.

## §A. O8 — 3/3 PASS, S1 PASS (GST CÓ; T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-216t8.sh`, relabel 215t8→216t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-216t8.mjs` md5 `5629780f` — y hệt 209/210/211/212/213/214/215; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–215) chạy SAU harness (ALL DONE 19:27:54Z), trên boot #154:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 19:30:48–19:31:46Z | 0 | **PASS: S1** 19:31:02.418Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 19:31:46–19:32:40Z | 0 | **PASS: S1** 19:31:57.831Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 19:32:40–19:33:38Z | 0 | **PASS: S1** (JSON stamped); 21/21 pass, 0 fail |
  O8 DONE 19:33:38Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId b076c771. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng; `PASS: S1` 6 dòng (3 attempt × 2 — log + JSON).
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay #154 cài 18:38:44Z, gst_sys=269); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT` (debroot 269 plugin, còn nguyên qua reboot). Đối chiếu: 213 PASS trên thư mục thật 269 (#149); 214 PASS trên thư mục thật 269 (#151, replay sau reboot); 215 PASS trên thư mục thật 269 (#153, replay sau reboot); 216 PASS trên thư mục thật 269 (#154, replay sau reboot).
- O8 3/3: chân O8 của FULL PASS ĐẠT (216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3) — nhưng FULL PASS đợt này KHÔNG CÓ vì chân yên đã ✗ (xem §E (b)). **T01-216 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-216 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-215 thật)

### D1. Kẹt #35 không tái hiện lần thứ hai liên tiếp (WebKit 85m4 đợt 216 PASS)

- P1 PASS 19:14:32.377Z; P2 PASS 19:14:49.119Z; P3 waitForPlaySync PASS 19:15:12.207Z — playhead tiến bình thường, không đóng băng ở 0.633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=7s, HB128=19). **KẾT QUẢ: KHÔNG FAIL 19:16:07.125Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay hai đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — KẾT LUẬN FLAKE ĐỨNG (bằng chứng phân biệt là thời gian đồng bộ W1-lần1)

- **Đợt 216: E4 PASS 19:13:33.649Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **1,2 s** (playhead=0.967, ct=1.1); W1-lần2 1,7 s; W1-lần3 1,1 s.
- **Bảng đối chiếu 7 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

  | Đợt / lần chạy | W1-lần1 sync | E4 | Ghi chú |
  |---|---|---|---|
  | 201 lần fail | **9,9 s** (chậm nhất từng ghi ở lần1) | **FAIL** (ct 3.967, ended=false, restart 7→7) | Boot #131 mới sau reboot + repair |
  | 201 chạy lại | **0,7 s** | PASS (ct=4, ended=true, restart 4→4) | Cùng boot #131, cùng cây — FAIL không tái hiện |
  | 212 | 0,7 s | PASS | |
  | 213 | 1,0 s | PASS | |
  | 214 lần fail | **6,5 s** (+ W1-lần2 timeout đồng bộ rồi 10,0 s) | **FAIL** (ct 3.9, ended=false, restart 7→8) | Lần chạy WebKit đầu tiên trên #151 (16 phút sau boot) |
  | 215 | **1,8 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #153 NHƯNG boot đã 66 phút tuổi lúc harness chạy, GST replay xong 16:33:20Z |
  | 216 | **1,2 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #154, boot đã 39 phút tuổi lúc harness chạy, GST replay xong 18:38:44Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 7/7 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 216 là điểm PASS thứ 5 liên tiếp với sync nhanh, củng cố luật (không phải 1–2 điểm lẻ).
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (216 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 216: OK maxspan=0s wd=0 maxgap=10s, HB128=7) — fail verdict, không phải stall. Đợt 216: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=10s, HB128=7.
- 84l10 fail/kẹt (WebKit) nay **5/39 ≈ 13%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-216 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-216 KHÔNG làm** (harness đã 6/6 + O8 + đóng sổ trong hạn cờ sau reboot; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #154 DUY NHẤT

Driver đầy đủ `run-webkit-216t8.sh` (copy `run-webkit-215t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 19:12:22–19:13:42Z | 0 | `KHÔNG FAIL` 19:13:34.857Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 19:13:57–19:16:08Z | 0 | `KHÔNG FAIL` 19:16:07.125Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 19:16:24–19:20:25Z | 0 | `KHÔNG FAIL` 19:20:16.363Z; **P1 PASS 19:16:58.508Z**; live_diags=0 |
| 4 | Chromium 84l10 | 19:20:40–19:21:41Z | 0 | `KHÔNG FAIL` 19:21:39.714Z; live_diags=0 |
| 5 | Chromium 85m4 | 19:21:56–19:23:57Z | 0 | `KHÔNG FAIL` 19:23:56.934Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 19:24:13–19:27:54Z | 0 | `KHÔNG FAIL` 19:27:54.726Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 19:13:34.856Z vs 19:13:34.857Z — lệch 1 ms, cùng mẫu đợt 215). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #154; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 7 → 8 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 215). 84l10 WebKit PASS 10 → 11 (đề xuất); 86n2-P1 WebKit PASS 35 → 36 (đề xuất).
- RAM sampler `ram-216t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=32 dòng. Balloon min 4.940.376 / **max 5.617.916 kB (87,2% trần)** / mean 5.215.865 kB; avail min 478 MB (19:27:19Z, pha Chromium 86n2, load1 1,12) / max 1.495 MB. Max balloon lúc 19:27:49Z (cuối pha Chromium 86n2, avail 832 MB).
- Quan sát nhỏ (không phải lỗi sản phẩm): Chromium 84l10 W1-lần2 delta=+2 (19:20:56.046Z) — "gồm bắn lặp do ghi đè ended còn bật — artifact test" (log của script tự ghi); W1-lần1/lần3 delta=+1 bình thường, E4 PASS. Ghi lại để đợt sau đối chiếu, không điều tra thêm đợt này.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- Không phải H1 (T4 đã đóng, poller thoát 18:52:36Z, 0 attempt lúc harness chạy 19:12:18Z), không phải H2 (ENOSPC — dpkg.log #154 1.510 dòng ổn định; ENOSPC #152/#153 FINAL xem T9-216/T56-216).

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — ĐO LẠI từ đĩa đợt này)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 216 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #154 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215 + 1 ca #35 đã có từ 214; chạy lại sau harness, kết quả hệt tiền kiểm)

| Ca | Kết quả |
|---|---|
| planb-b2-setup-150s | TRIGGER @125s via=f (tag=setupProject setup) |
| planb-b2-startplaying-150s | TRIGGER @125s via=f (tag=startPlaying start) |
| planb-b2-p6wait-150s-wd | TRIGGER @125s via=wd (tag=P6-wait wait) |
| planb-b2-p6wait-150s-nowd | OK maxspan=150s wd=0 maxgap=5s |
| planb-b2-p6-clean-90s | OK maxspan=85s wd=0 maxgap=5s |
| planb-b2-setup-clean-60s | OK maxspan=55s wd=0 maxgap=5s |
| planb-b2-samplefor-150s | TRIGGER @125s via=f (tag=sampleFor P5-phaseB-long, playhead=3.333 ct=3.335) |
| planb-b2-waitforplaysync-150s-wd | TRIGGER @125s via=wd (tag=waitForPlaySync P3, playhead=0.633 ct=0.233) |

Chạy với `--now=last_ts --until=last_ts` (tiền lệ 209–215; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 215: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 10s | 7 |
| WebKit 85m4 | OK | 5s | 0 | 7s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 8s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 7s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 7s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 9 → 10 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 10 → 11 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10).
- **B2 dữ kiện #27: KHÔNG ĐO ĐƯỢC từ phía T8** (T9-216 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-216 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 pha WebKit 84l10 đợt này = **7** (W2 6 dòng + E4 1 dòng), đợt 215 ghi 6 — khác biệt 1 dòng là do E4 sampleFor elapsed=5s có mặt trong log đợt này; không phải trigger, không đổi verdict. Các pha khác khớp hệt 215 (19/39/5/19/39).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~18:18Z + hậu kiểm ~19:34Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 215 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-216t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 215 — không thêm entry log mới vào tập hồi quy đợt này; log 216 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 215) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #154)

- Selfcheck #1 18:17:55Z (#153 — trước reboot): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật — replay #153 cài từ 16:33:20Z đợt 215); libgst* 79; dpkg 1.510; cache 174; lists 39. Balloon 5.800.692 kB.
- **Selfcheck #2 18:35:20Z (#154 — sau reboot, TRƯỚC replay): libs 6/6 CÓ; gst-inspect VANG; plugin dir 32 .so; libgst* 34; dpkg.log 331 dòng.** Bằng chứng replay #154 chưa xong lúc đó — harness KHÔNG chạy lúc này (gate postboot=0 chặn đúng).
- **Selfcheck #3 19:11:51Z (#154 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so; libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 39. Balloon 5.608.416 kB.** Debroot còn nguyên qua reboot: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot + replay nhanh).
- **GST #154 lúc O8: thư mục thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #154 cài 18:38:44Z (T56-216; replay-watch-216.log ghi gst_sys=269 từ 18:38:44Z). KHÔNG có symlink GST → debroot trên #154 lúc O8. gst-plugin-scanner vẫn VANG trên #154 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- Postboot độc lập T8 ~19:11Z (#154): libs CÓ + debroot 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot + replay; hệ thống lúc đó đã 269 plugin).
- Balloon ~5,62 GB max lúc harness (19:27:49Z); max sampler 5.617.916 kB (87,2% trần) — cao hơn 215 (86,7%) không đáng kể.

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot mới #154 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 19:12:18–19:27:54Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); **kẹt #35 KHÔNG tái hiện lần thứ hai liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #84 **0/1 LƯỢT HỢP LỆ** (T4-216: attempt1 median 105,0 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B1+B2; attempt2 exit 3 PAGE-WEDGED fail-closed; attempt3 median 52,5 ms KHÔNG HỢP LỆ — LOP B VI PHẠM chỉ B2, load1 max 4,09 sát biên; theo T4-216). P4 harness: theo P4-216 (chưa đóng lúc T8 đóng).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) nên tối đa 3/5 chân (harness 6/6 ✓ + O8 3/3 ✓; parity P4 + live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ P4-216/T9-216). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **7 → 8** (đợt 6/6 — lần đầu kể từ 215; tiền lệ (g1)-209); 84l10 WebKit PASS **10 → 11**; 86n2-P1 WebKit PASS **35 → 36**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 7/7 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=35 19:08:56Z (waiter-2, đường .done thật + postboot #154) — TÍNH LÀ HỢP LỆ (đề xuất).** T4 đo attempt1 trên #153 + attempt2/3 trên #154, harness chạy trên #154 (reboot 18:33:13Z sau khi attempt1 xong); cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 19:11:51Z (xem §1b) — cùng mẫu đợt 214/215 đã được parent phán hợp lệ ở (g1)-214/(g1)-215 thật. **Boot đo thực tế #154 (btime 18:33:13Z), không phải #153 như brief — reboot 18:33:13Z giữa đợt.**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **9 → 10** (đề xuất); B2 **10 → 11** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #27 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-216 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-216 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-216 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3).
- **(m)** Yên #84 **0/1 LƯỢT HỢP LỆ** (attempt1 median 105,0 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B1+B2; attempt2 16/20 exit 3 PAGE-WEDGED, fail-closed, không tính; attempt3 median 52,5 ms KHÔNG HỢP LỆ — LOP B VI PHẠM chỉ B2, load1 max 4,09 sát biên; theo T4-216). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần 1** (#83 1/1 → #84 0/1); **P3' GIỮ 60** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct, P7 158/158); chuỗi median n=55 GIỮ, mean 47,8818 (~47,9). Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-216). Lag5 0 sự kiện (theo T4-216). **B2 #27 + live-check #35: T9-216 chưa đóng lúc T8 đóng — T10 lấy từ T9-216.** (m) #56 attempt 58: theo T2-216 (T2-216 đã đóng lúc T8 đóng). (m) #152 FINAL: theo T2-216. Boot #153 (4b695790, btime 16:29:44Z) chết ~18:33:13Z, sống 2h03m29s (7.409 s); boot #154 (b076c771, btime 18:33:13Z) là boot hiện tại, T01-216 survey (T01-216 đã đóng — GAP §143 xem T01-216). Holder GIỮ 0; harness (A) theo T56-216. ENOSPC: theo T56/T9-216.
- **(n)** Boot đo #154 (b076c771, btime 18:33:13Z); 0 pha harness nào chạy trên boot khác (#153 đã chết trước khi harness chạy — reboot 18:33:13Z). **Số run/CA/OUTAGE/lặng/E-247: T7-216 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7-216, T8 không tự đặt số.**
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 18:16–18:18Z + selfcheck #1 18:17:55Z — trước W1a 18:19:56Z; waiter-2 khởi động 18:34:53Z + selfcheck #2 18:35:20Z — sau W1a, trước W1b 18:43:30Z; selfcheck #3 19:11:51Z + rebuild fixture 19:12:05Z + harness 19:12–19:27Z + O8 19:30–19:33Z — sau W1c đóng 18:52:36Z). Chuỗi 0 vi phạm **0 → 1 (đề xuất CÓ ĐIỀU KIỆN: chỉ khi parent phán đợt 216 sạch W1 toàn diện — tiền lệ đợt 179/206: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1; T4-216 báo NHIỀU lần ghi/tải nặng trong cửa của luồng khác ở W1a/W1c (F-216-T4-1..7) — parent/T10 phán; nếu có vi phạm thì chuỗi GIỮ 0).** **GATE: GATE-FOUND poll=35 19:08:56Z (waiter-2, đường .done thật + postboot #154)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round216-t8/` (repo), KHÔNG stage — tiền lệ 201–215; xem §9). **T7-216 + T9-216 + P4-216 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7-216/T9-216/P4-216 + T10-216; T8 không tự đặt số thay. Chuỗi (q) theo mẫu (q)-215 thật: T10-216 trước 220 → sau 221; điều phối-216 = 222; parent-216 trước 222 → sau 223 (parent-215 thật = 219; tổng điền sẵn 24; đợt sạch GIỮ 16).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-216t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 215 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 1,2 s) + đối chiếu 201/212/213/214/215 (xem §D2).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 216T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #154 không đổi file repo).
- Script 216t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 215t8→216t8 đổi nội dung tự trỏ nên md5 khác 215t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `9ecd2791`, diag-stall `27ff188c`, extract `9bfe288c`, wait-t4-t5 `bdb491ad` (**ĐỔI — FLAG_T4 sang ROUND216 + deadline 17:00Z → 20:00Z + POSTBOOT fallback round215-t56**), wait-t4-t5-late `11c52a34` (cùng sửa, deadline 20:35Z), run-webkit `1d7004b2`, run-chromium `93730a40` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `242964ed`, replay-f-fix `1fa390de`, replay-wallclock `5328e39f` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `ca183cc9`, o8-driver `889f5e49`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `119abe78` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `b4c28295` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `69406ad0`, verify-163 `29cd518a`, run-diag-84l10-w2setup `03b94847`, run-diag-84l10-rerun `69bf028a`, run-control-86n2-std `e6c162aa`, run-pilot-86n2-hb128 `a44afba9`, run-pilot-chromiumonly `583adf9f`. GHI CHÚ: (1) run-chromium-216t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file (boot4b695790 + bootb076c771); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 17:00Z → 20:00Z, waiter-late 17:35Z → 20:35Z; (5) waiter-1 chết theo reboot #154 18:33:13Z — waiter-2 khởi động lại 18:34:53Z (APPEND log, không truncate — F-192-T8-1).
- Symlink `t8-diag-stall.sh` → `diag-stall-216t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round216-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-216t8.py, chạy ~19:34Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — lock file 18:49Z, KHÔNG có process Xvfb :193 nào chạy; KHÔNG phải của T8 — Xvfb của T8 là :199, socket + lock file đã unlink; X193 là sót của luồng khác, xem F-216-T8-7).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 19:27:54Z; O8 driver nhả trong trap cleanup 19:33:38Z); hàng đợi: 0 ticket + 74 cooldown.
- Boot lúc extract: `b076c771` | btime 1795977193 — **ĐÚNG boot đo** (#154; boot mở đợt #153 — có reboot trong đợt 18:33:13Z, xem §1b).
- Waiter: 37 dòng poll ghi trong log + GATE-FOUND True (poll=35 waiter-2 19:08:56Z) + WAIT-DEADLINE False; REBOOT False trong log waiter-2 (khởi động mới trên boot mới — reboot ghi ở §1/§1b, không giấu).
- GST sau O8: thư mục thật 269 .so (kiểm lúc O8 19:30–19:33Z); không còn hidden; lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-216). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-216 chưa đóng lúc T8 đóng — T10 lấy từ T7-216); không xác định ENOSPC/E-247/B2 #27/live-check #35 (T9-216 chưa đóng lúc T8 đóng).
- T01-216 survey #153/#154 — T8 không tự đặt số #153/#154 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-216 viết GAP §143 (đã đóng lúc T8 đóng).
- gst-plugin-scanner VẮNG trên #154 (CÓ gst-inspect 1.624 dòng sau replay) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-215 thật (đã xác minh là quyết thật của parent — xem §V) — chỉ ghi bằng chứng; phán xử gate §1b thuộc T10-216/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất 2 chân của T8 đạt + chân yên ✗; parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 216 (F-216-T4-1..8 theo T4-216 — parent phán ở §14.1(p1)-216); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.

## §8. LỖI MỚI + NỢ CŨ

- **F-216-T8-1 (reboot #154 giết waiter-1 + watcher .done + /tmp fixture — MỚI, ghi nhận, không phải lỗi):** reboot 18:33:13Z giết waiter-1 (poll cuối 15 lúc 18:33:26Z), watcher canh `.done` của T8 (SIGTERM sau ~13 phút), poller T4-216, và /tmp fixture. T8 khởi động lại waiter-2 (18:34:53Z, APPEND log) + watcher mới; rebuild fixture sau gate (md5 khớp đợt 125, 4/4). Bài học: sau mỗi reboot phải kiểm lại toàn bộ tiến trình nền + fixture của mình, không giả định chúng còn sống.
- **F-216-T8-2 (waiter-1 poll linger sau reboot — MỚI, ghi nhận, không phải lỗi):** poll 15 lúc 18:33:26Z (13 s SAU btime #154) vẫn ghi boot cũ 4b695790 — host-side cache boot_id + đồng hồ cell nhảy, cùng mẫu F-215-T5-2 (poll qua biên reboot ghi boot cũ + md5 đóng băng cũ). Không ảnh hưởng gate (waiter-2 khởi động mới trên #154, poll 1 ghi đúng boot b076c771).
- **F-216-T8-3 (3 dòng "trùng giờ cửa W1" trong log waiter — MỚI, ghi nhận, KHÔNG PHẢI VI PHẠM):** parse python tìm 1 dòng trong mỗi cửa W1a/W1b/W1c — cả 3 đều là nội dung file `.done` của T4 được waiter `cat` vào log lúc GATE-FOUND 19:08:56Z (dòng "Cua W1: W1a 18:19:56-18:24:22Z..." là văn bản MÔ TẢ cửa, không phải lần ghi trong cửa). 0 dòng poll có timestamp trong cửa (poll 2–5 W1a + 10–14 W1b + 16–18 W1c im lặng đúng luật). Bài học: parse W1 phải loại dòng trích nội dung file khác, không đếm thô theo giờ trong chuỗi.
- **F-216-T8-4 (aggregate-215 bản brief là bản điền sẵn lần 24 — MỚI, ghi nhận, T8 tự phát hiện qua T4):** brief giao aggregate-215 81.656 B / `f8928869` với lời ghi "§14.2 do parent viết trực tiếp" — thực ra là bản điền sẵn (tiến trình run 227 viết trong lúc parent làm việc); parent thay bằng quyết thật 83.105 B / `b6424fc1` lúc 18:15:12Z, trong lúc T8 đang setup. T8 đọc bản điền sẵn lúc bắt đầu (~18:14Z) rồi đọc lại bản thật sau khi T4 phát hiện việc thay thế (F-216-T4-10, 19:00Z). Các quyết T8 dùng (g1)/(g2)/(j1)/(p1) giống hệt hai bản; khác biệt đã ghi rõ ở §V (q: parent-215 = 219 không phải 218; đợt sạch GIỮ 16, 215 KHÔNG sạch; (n): run 226 TIMEOUT; (s) bị bác hoàn toàn). Bài học đứng: **kiểm lại md5 aggregate ngay trước khi đóng LIMITS, không chỉ lúc bắt đầu** — T8 đã kiểm lại 19:34:20Z + 19:38:48Z (b6424fc1, không đổi sau khi thay).
- **F-216-T8-5 (T4 .done viết lại sau khi ghi — MỚI, ghi nhận, không phải lỗi T8):** T4 .done v1 1.751 B (`a8f1de21`) @19:08:29Z → v2 1.752 B (`8be37608`) @19:08:53Z (thêm dòng Paths); nội dung thực chất không đổi; waiter dùng bản v2 (GATE-FOUND 19:08:56Z). T10 kiểm bản cuối; T8 ghi cả hai bản làm bằng chứng.
- **F-216-T8-6 (check-fresh `--now=last_ts` theo chữ rơi về giờ hiện tại — MỚI, đã sửa trong đợt):** gọi `check-fresh --now=last_ts --until=last_ts` thì `_parse_ts("last_ts")` trả None → rơi về `datetime.now()` → báo TRIGGER giả do im lặng sau khi pha kết thúc (silence 324–945 s). Đã gọi lại đúng bằng timestamp cuối thật của từng log → 6/6 OK. Bài học: "last_ts" không phải giá trị hợp lệ cho `--now/--until` — phải trích timestamp cuối từ log trước rồi truyền vào (tiền lệ 209–215 dùng cùng cách, chỉ khác là họ trích đúng).
- **F-216-T8-7 (X193 stale lock — MỚI, ghi nhận, KHÔNG phải của T8):** `/tmp/.X193-lock` (18:49Z) còn trên đĩa nhưng không có process Xvfb :193 nào chạy; Xvfb của T8 là :199 (socket + lock đã unlink). X193 là sót của luồng khác (T4/P3/P4 dùng :193 trong đợt); T8 không xóa file của luồng khác, chỉ ghi nhận.
- **F-215-T8-1 KHÔNG LẶP LẠI (waiter kiểm đúng đường .done thật):** waiter-2 tìm thấy .done thật ngay poll 35 (3 s sau khi .done v2 ghi xong).
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào (0 dòng poll có timestamp trong cửa; mọi lần ghi khác đều ngoài cửa). Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md 18:15Z; reboot #154 xảy ra sau khi T4 đóng attempt1, mọi marker cũ đã chết theo reboot). **(p1)-213 ĐÃ PHÁN: F-212-T8-5 KHÔNG TÍNH VI PHẠM** — bài học đứng: kiểm lại độ tươi của W1-ACTIVE sau mỗi reboot.
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 19:07Z, .done 19:08:53Z) + có POSTBOOT_PASS mới cho boot đo #154 — và KHÔNG chạy gì trên boot #153 đã chết (chỉ selfcheck #1 + tiền kiểm replay chạy trên #153 trước reboot — đó là kiểm tra, không phải harness).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215 — không còn nợ corpus.

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round216-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND216_T8_LIMITS.md`** — tiền lệ 15 đợt liên tiếp (201–215: paths file của T8 chỉ chứa LIMITS). Scripts 216t8 + log/smoke + JSON harness + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round216-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round216-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–215, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-216t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~19:43Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-215 **83.105 B, md5 `b6424fc1`** (§14.2-215 do parent viết trực tiếp, lượt handoff 00:39 +07 30/11/2026, run 226 — **thay thế bản điền sẵn của tiến trình run 227 trong lúc parent làm việc, xem (q)**). T8 kiểm live lúc bắt đầu ~18:14Z thấy bản điền sẵn 81.656 B / `f8928869` (khớp brief điều phối); **bản đó BỊ THAY lúc 18:15:12Z** (F-216-T4-10 phát hiện lúc T4 đóng, 19:00Z; T8 đọc lại bản thật ngay sau đó); kiểm lại 19:34:20Z + 19:38:48Z: **b6424fc1 không đổi sau khi thay**. **§14.2-215 BỊ ĐIỀN SẴN (lần thứ 24); tổng điền sẵn 23 → 24; đợt sạch GIỮ 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214) — đợt 215 KHÔNG sạch. **Parent-215 = 219** (chuỗi (q) thật: T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219). **§14.2-214 LÀ quyết thật của parent** (Chuỗi B THẬT — parent phán ở (q)-215 thật); mục (s) "mâu thuẫn 206–209 CHƯA NGÃ NGŨ" của bản điền sẵn bị parent BÁC HOÀN TOÀN (nguồn gốc 206–209 ĐÃ NGÃ NGŨ; bản A `c188812b` là giả mạo).
- **Trạng thái đĩa lúc T8 đóng (~19:43Z):** aggregate-215 83.105 B `b6424fc1` ✓ (không đổi sau khi thay); T4 LIMITS 33.322 B `9cbb398c` (19:07Z) ✓ + .done 1.752 B `8be37608` (19:08:53Z) ✓; GAP chưa kiểm lại đợt này (T01-216 viết §143 — T01-216 đã đóng lúc T8 đóng; T10-216 kiểm GAP). **KHÔNG có thư mục `round216-fabricated-*`; KHÔNG có script giả mạo parent mới** (kiểm ~19:35Z: /tmp không có file `*parent*`/`*fabricat*`/`*count*`/`xx216*`/`yy216*`/`ww216*` mới; T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-216t8.py do chính T8 viết từ bản 215t8).
- **Quét LIMITS đợt 216 đã đóng lúc T8 đóng (19:37Z):** P1/P2/P3/T01/T2/T4/T56/T5 đã đóng (8/12 cờ — T10-216 quét lại đủ 12/12 khi đóng aggregate); T7-216 + T9-216 + P4-216 chưa đóng lúc T8 đóng. T4 LIMITS trích aggregate-215 `b6424fc1` + §14.2-215 thật, khớp brief đã đính chính; T4 .done CÓ (1.752 B, 19:08:53Z — waiter-216 tìm thấy ngay nhờ sửa F-215-T8-1).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).

## Verdict

**HARNESS 6/6 TRÊN BOOT #154 + O8 3/3 + V5 15/15 GIỮ LIVE — ĐỀ XUẤT CHẤP NHẬN.** E4 FAIL kết luận FLAKE ĐỨNG (luật sync lần1, 7/7 điểm khớp). Kẹt #35 không tái hiện lần thứ hai liên tiếp, đã vào corpus từ đợt 215. Gate GATE-FOUND 19:08:56Z (waiter kiểm đúng đường .done thật). T8 0 vi phạm W1. Yên #84 0/1 nên FULL PASS KHÔNG CÓ. T8 đóng TRONG hạn cờ ~20:00Z.
