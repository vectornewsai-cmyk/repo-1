# PHASE9 ROUND 264 — T8 LIMITS

Đợt 264 = đợt thứ 72 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 05:35:51Z 09/12/2026 (12:35:51 +07 09/12). Hạn nộp sớm
~07:35:51Z, hạn cứng 08:35:51Z 09/12/2026 (15:35:51 +07). KHÔNG PUSH.

**Nộp:** sau hạn nộp sớm (lý do §14) — trước hạn cứng. Boot đo: **#237**
(btime 1796795384 = 05:49:44Z, boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56`).
Brief gốc ghi boot #235 đã STALE (chết 05:23:52Z theo #55, trước khi mở
đợt); cập nhật khẩn của parent đổi sang #236, rồi #56 (05:49:44Z) đổi
sang #237 — harness/O8/E4 của T8-264 đo trên **#237**.

## §1. Verdict — ĐO MỚI 264 (parent quyết FINAL ở §14.2-264)

- **Harness T8-264 trên #237: 4/5 KHÔNG FAIL** (xem §7) — wk 84l10 E4
  PASS, wk 85m4 KHÔNG FAIL, cr 84l10 E4 PASS, cr 85m4 KHÔNG FAIL.
  Pha thứ 5 (cr 86n2) **BỊ GIẾT GIỮA CHỪNG bởi reboot #57 (07:49:54Z)**
  — không JSON, không verdict từ T8.
- **84l10-clean: 0 → 1 (ĐỀ XUẤT)** — owner wk 84l10 E4 PASS trên #237
  (ct=4, ended=true, restart 3→3, launch 07:39:06Z, sau verify PASS);
  T56-264 wk 84l10 PASS trên CÙNG boot #237 đối chứng (ct=4,
  ended=true). Đợt sạch đầu tiên sau khi GÃY ở 263 — tiền lệ 179
  (chuỗi tính lại từ 1).
- **Stall 85m4: SẠCH — đợt sạch thứ 10 (ĐỀ XUẤT)** — wk 85m4 +
  cr 85m4 đều KHÔNG FAIL trên #237; P1–P4 extra 0 cả hai; P5 wk:
  7 restart cuối-video (causeTag `ended-at-duration`, không phải
  stall), seek kẹt dài nhất 6 mẫu (~1,2 s); P5 cr: 0 mẫu.
  T56-264 cũng đề xuất đợt sạch thứ 10 (P5 wk 1 mẫu, P5 cr 0 mẫu).
- **86n2-clean: 9 → 10 (ĐỀ XUẤT, CÓ CAVEAT — parent quyết)** — bằng
  chứng là cr 86n2 của **T56-264** PASS trên #237 (P6 KHÔNG-KẸT,
  0 restart, JSON 207.803 B / `ae6a9c60`, 07:30:12Z). cr 86n2 của
  T8 KHÔNG hoàn thành (bị #57 giết). Parent quyết có chấp nhận
  9 → 10 trên bằng chứng T56 hay GIỮ 9 chờ T8-265 chạy lại.
- **O8: KHÔNG CHẠY đợt này (xem §8)** — chuỗi O8 GIỮ 13 (không có
  lần pass mới nào để tăng; bundle cuối BxpVwgFl chưa được đo O8).
- (m)/ENOSPC/Replay/CA: thuộc T2/T5/T7 — xem §12 (T2-264 đã nộp:
  (m) #235 = 1 FINAL, #236 = 0 FINAL đề xuất; ENOSPC #233–#236 =
  UNDETERMINED FINAL; Replay #232 = FULL FINAL).

## §2. Nền — neo parent-263 (agg `docs/PHASE9_ROUND263_LIMITS.md` 66.356 B / `f6d26ea0`)

- Đợt 263 = ĐỢT SẠCH #44; tổng điền sẵn GIỮ 41; (q) parent-263 = 61;
  r263 = 14/31/31/28; 204–263 = 762/3.194/2.998/2.954.
- (m)-263: O8 FULL PASS chuỗi 12 → 13 (bundle kGV2iAMw `ca7c2bf1`, lần thứ
  4 liên tiếp cùng bundle); 86n2-clean 8 → 9; stall 85m4 sạch đợt thứ 9;
  **84l10-clean GÃY 1 → 0** — T8 (owner) wk 84l10 FAIL E4 trên #235
  (ct=3,967, ended=false, restart 8 → 10; launch 04:03:55Z, trước khi
  replay xong); T56 wk 84l10 PASS trên CÙNG boot #235 KHÔNG ghi đè
  (chuỗi theo OWNER; tiền lệ 261). T8 harness #235: 4/5 PASS. T56 run 1
  trên #234: 3/5 rồi bị #54 ngắt.
- (m) #232 = 1 FINAL, #233 = 1 FINAL, #234 = 0 FINAL; n (m) 122/145;
  (m) #235 RAW = 1 (triple 14402/03/04 @03:54:43Z, legs
  56,240/56,360/56,431 ms, run 73bcb82d — T2-264 phán FINAL khi #235
  chết, nay #235 đã chết).
- CA #95 = KHÔNG TÍNH (run 73bcb82d SUCCEEDED, cf-final 14 s); chuỗi nhạy
  7 → 8; SUCCEEDED 18 → 19; F-218 47 → 48 (case #48 = 73bcb82d);
  (c2) GIỮ 11. CA #96 = run mở đợt 264 (4cc87e3e) — T7-264 ghi CHƯA PHÁN
  (đang chạy); T2-264: run đã bị requeue lên #237 theo #56, T7-265/
  parent phán khi run kết thúc.
- Reboot #53/#54 = REBOOT THẬT. DECODE 129 → 130 (1 F: F-263-T9-1).
  POSTBOOT #232/#234 PASS FINAL; #235 PASS (chưa FINAL); #233 KHÔNG
  PHÁN ĐƯỢC. Marker 153 → 154 (chỉ +#234). STALE 24 → 25. ENOSPC
  #231/#232 UNDETERMINED FINAL (chuỗi 133 → 135). Replay #230 FULL
  FINAL (chuỗi 5 → 6); #231 UNDETERMINED. Pin #231 KHÔNG GHIM FINAL;
  #232 KĐDK; #234 KHÔNG GHIM. E-247 GIỮ 11. RAM-min 263 frozen
  316.780/382.476. B2 #74 frozen 395; live #82 KHÔNG ĐẠT. Yên #128
  P3' 80 → 81. Tone chuỗi 17 → 18 (max 0,051036 dB, biên 0,0040 dB).
  (A) KHÔNG ĐẠT (chuỗi GIỮ 0). Sampler v2 KHÔNG CHẠY. H1 VẪN MỞ (arm F
  bị bác bỏ; GIỮ REVERT frame-2 + tracked=1 + −3).
- Cờ postboot đã xác minh trên đĩa (theo (p)(10)-263; T01-264 kiểm lại
  #235 lúc 05:38:46Z): #235 = 1.328 B / `46300636`; #234 = 1.489 B /
  `02a7f4c0`; #232 = 1.080 B / `0695831e`; #230 = 1.129 B / `d6f5c57f`.
  T56-263 ghi "1.329 B" cho #235 là SAI — xem §12 đính chính.

## §3. Reboot #55 + #56 — chỉ ghi bằng chứng, KHÔNG phán THẬT/KHÔNG (parent phán)

- **REBOOT #55 (#235→#236, 05:23:52Z):** btime 1796793832, boot_id
  `93a78179-24fb-4e81-b172-28d6d37c8005`; #235 sống 5.405 s; kernel
  7.0.0-56-generic giữ; journal #235 mất/reset; xảy ra TRƯỚC khi đợt
  264 mở (05:35:51Z), sau khi parent đóng 263 (~05:07Z). Xác minh độc
  lập bởi T1/T01/T7 + parent + T8 (05:38:30Z). Mục "Đợt 264 — MỞ" trong
  build-loop-log ghi sai boot #235.
- **REBOOT #56 (#236→#237, 05:49:44Z):** btime 1796795384, boot_id
  `992b3191-8f8b-4345-87d9-e8898dd6fe56`; #236 sống 1.552 s; /proc/1
  05:50:08.482Z (+24,5 s sau btime); kernel giữ 7.0.0-56-generic;
  uptime -s 05:49:44Z; journal chỉ idx 0 = #237 (journal #236
  mất/reset); /tmp bị wipe (lần wipe thứ 4 tính cả #53/#54/#55). #56
  xảy ra TRONG cửa DECODE S1 (xem §11). Boot hiện tại: **#237** (xác
  minh lại nhiều lần, lần cuối 07:40Z — boot_id + btime khớp).
- Hệ quả cho T8: kit re-baseline 2 lần (#236 lúc 05:39Z, rồi #237 lúc
  07:00:28Z–07:00:40Z sau GO 06:58:58Z); selfcheck + fixtures chạy lại
  trên #237; harness chạy trên #237 sau khi T56 repair xong (07:15Z).
- **REBOOT #57 (#237→#238, 07:49:54Z):** btime 1796802594, boot_id
  `ac4c77c3-3eb6-431c-82e1-d8d05983e932`; #237 sống **7.210 s**;
  /proc/1 07:50:12Z (+18 s); journal chỉ idx 0 = #238 (journal #237
  mất/reset); /tmp bị wipe (lần wipe thứ 5 tính cả #53/#54/#55/#56);
  dpkg.log reset 2 dòng; OS-intent replay đang chạy lúc 07:50Z
  (apt-get update pid 851). #57 xảy ra SAU FREEZE 07:35:51Z và sau
  khi P2-264b nộp (07:49:19Z); GIỮA harness T8-264 — giết
  session exec của T8 (SIGTERM) khi pha cr 86n2 đang chạy (launch
  07:48:03Z, chết ~07:49:54Z, ~1m51s trong pha). Boot hiện tại lúc
  nộp LIMITS: **#238** (xác minh 07:51:10Z — boot_id + btime khớp;
  kiểm lại 07:54:14Z sau cập nhật khẩn của parent).
  #57 KHÔNG phán THẬT/KHÔNG ở đây (parent phán). T8 KHÔNG re-baseline
  sang #238 (không đủ thời gian + lib WebKit chưa có trên #238 —
  xem §7/§8).

## §4. Đối chiếu harness T56-263 ĐẦY ĐỦ (T8 kiểm lại từ JSON gốc trên đĩa)

Kiểm lại độc lập bằng python từ JSON trong
`hidden_files/round263-t56/smoke/attempt1/` (8 JSON) — script
`/tmp/xcheck263.py`, kết quả lưu
`hidden_files/round264-t8/smoke/xcheck-263-verify.txt` (91 dòng).
**Cả 8 JSON khớp LIMITS T56-263 về verdict/size/thời gian.** (Lưu ý:
script đối chiếu gốc `/tmp/xcheck2.py`/`/tmp/xcheck4.py` đã MẤT theo
wipe #56 — kiểm lại bằng script mới viết lại, kết quả khớp từng số.)

### Run 1 — boot #234 (boot `1590cd9a`, 3/5, bị #54 ngắt)

- wk 84l10: 49.083 B / `03ec8af2`, ok=True, started 03:46:03.897Z,
  ended 03:48:18.172Z. W1 3/3, W2 PASS (playhead 30,
  **restartDeltaNatural=3**), E4 PASS ct=4 restart 7→7 ended=true.
- wk 85m4: 98.997 B / `81c6bc89`, ok=True, 03:48:44–03:51:59Z, P1–P5
  extra 0, P5 longestFrozenSeek 3 mẫu.
- cr 84l10: 44.837 B / `bd140fe1`, ok=True, 03:52:25–03:53:31Z, W2 PASS
  Δ=0 playhead 29.967, E4 PASS ct=4 restart 5→5 ended=false.
- cr 85m4: bắt đầu 03:53:51Z, bị #54 giết — không JSON.
- (cr 86n2 không chạy — run 1 dừng ở 3/5.)

### Run 2 — boot #235 (boot `a7258278`, 5/5, ALL DONE 04:31:57Z)

- wk 84l10: 35.314 B / `4a125af5`, ok=True, 04:20:20.659–04:21:33.295Z,
  E4 PASS ct=4 restart 3→3 ended=true. (Launch 04:20:20Z — SAU khi
  verify PASS 04:10:43Z, SAU khi libwebkitgtk cài xong 04:10:20Z.)
- wk 85m4: 123.168 B / `ec82b5c4`, ok=True, 04:21:56–04:24:15Z, extra 0,
  P5 longestFrozenSeek 1 mẫu.
- cr 84l10: 47.362 B / `ca8784a0`, ok=True, 04:24:33–04:25:30Z, W1 3/3
  (round 2 delta=+2, artifact đã ghi, ok=True), E4 PASS ct=4 restart
  6→6 ended=false.
- cr 85m4: 186.322 B / `d4ef40bb`, ok=True, 04:25:49–04:27:49Z, extra 0,
  P5 longestFrozenSeek 0 mẫu.
- cr 86n2: 222.134 B / `12782194`, ok=True, 04:28:05–04:31:48Z, P1–P5
  extra 0, P6 KHÔNG-KẸT 0 restart base=end=8.
- Summary live 37.792 B / `b8a95041`; snapshot 23.144 B / `25397d3a`;
  phase-gate 17/0/0 (20 dòng). Launch 1 lỗi Xvfb:199 lúc 04:12:09Z
  (T8 giữ); launch 2 lúc 04:18:43Z.
- `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.

**Kết luận §4: T56-263 KHỚP HOÀN TOÀN — 0 lệch verdict/size/thời gian.
Không có đính chính nào cho số T56-263 ngoài 2 mục ở §12 (đính chính
T8-263 §6, không phải số T56).**

## §5. Kiểm lại E4 webkit trên #235 (owner: T8) — phán 84l10-clean từ neo 0

Kiểm lại độc lập bằng python từ JSON trong
`hidden_files/round263-t8/smoke/attempt1/` (5 JSON) — cùng script
`/tmp/xcheck263.py`, kết quả trong `xcheck-263-verify.txt`. **Cả 5 JSON
khớp LIMITS T8-263 từng số.**

- wk 84l10: 41.052 B / `a2b63793`, **ok=False**, 04:04:01–04:05:46Z.
  W1 3/3, W2 PASS (Δ=0, playhead 30), **E4 FAIL: reachedEnd=false,
  finalCt=3,967, finalEnded=false, restartAfter3s=10, restartAtEnd=8
  (restart 8→10), finalPlaying=true, errors=[]**.
- wk 85m4: 98.343 B / `47ba4f98`, ok=True, extra 0, P5
  longestFrozenSeek **30 mẫu (~6,0 s — dài nhất kể từ khi đo P5)**.
- cr 84l10: 43.765 B / `8f61b656`, ok=True, E4 PASS ct=3,979 restart
  6→6 ended=true.
- cr 85m4: 178.543 B / `6ccd33be`, ok=True, extra 0, P5 0 mẫu.
- cr 86n2: 218.771 B / `9c73a819`, ok=True, P6 KHÔNG-KẸT 0 restart.
- (T8-263 LIMITS: 43.637 B / `8c909205`.)

**Đối chiếu cùng boot #235 — wk 84l10: T8 FAIL vs T56 PASS.** Cả hai
JSON đều thật (đã xác minh size/md5/ok/E4 từng trường). Khác biệt là
thời điểm launch: T8 launch 04:03:55Z, TRƯỚC khi replay xong
(libwebkitgtk cài 04:10:20Z); T56 launch 04:20:20Z, SAU verify PASS
04:10:43Z. 4 pha còn lại hai bên đều PASS. Phán (m)-263 đã chốt theo
owner (GÃY 1 → 0) — số liệu đối chiếu của T8-264 xác nhận cả hai JSON
đều thật, **không thay đổi phán đó**.

**Phán chuỗi 84l10-clean đợt 264: xem §7** — chuỗi đi từ neo 0 theo
(m)-263; chỉ tăng lại khi T8 tự PASS wk 84l10 trên #237 (T56-264 wk
84l10 PASS trên #237 KHÔNG phục hồi chuỗi — xem §6).

## §6. T56-264 harness trên #237 (không phải owner — chỉ đối chứng)

T56-264 LIMITS: 24.778 B / `2bb7534c`, nộp 07:33Z (.done có). Harness
5/5 KHÔNG FAIL, ALL DONE 07:30:19Z trên #237:
`ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.

- wk 84l10 KHÔNG FAIL 07:18:40Z (E4 PASS, ct=4, ended=true);
  wk 85m4 KHÔNG FAIL 07:21:38Z (P5 PASS, seek kẹt dài nhất 1 mẫu
  ~0,2 s, extraEvents=[]); cr 84l10 KHÔNG FAIL 07:23:10Z (E4 PASS,
  ct=3,972); cr 85m4 KHÔNG FAIL 07:25:56Z (P5 PASS, 0 mẫu);
  cr 86n2 KHÔNG FAIL 07:30:12Z (P6 KHÔNG-KẸT, 0 restart; P4-lần3 PASS).
- JSON (T8 kiểm size trực tiếp trên đĩa — KHỚP T56-264 §5 từng số):
  wk 84l10 43.351 B / `df821221` (started 07:16:30.388Z);
  wk 85m4 113.263 B / `10667298` (07:19:00.578Z);
  cr 84l10 45.401 B / `58e2de12` (07:21:58.598Z);
  cr 85m4 171.347 B / `201e34db` (07:23:38.256Z);
  cr 86n2 207.803 B / `ae6a9c60` (07:26:17.192Z). Cả 5 ok=True.
- Live summary 23.828 B / `03beae33`; snapshot 23.631 B / `1629ad01`.
  Phase-gate 18 dòng, 18 PASS / 0 FAIL.
- Đề xuất của T56-264: 86n2-clean 9 → 10; stall 85m4 sạch đợt thứ 10;
  **84l10-clean GIỮ 0** (chuỗi theo OWNER T8; T8 chưa chạy wk 84l10
  đợt này lúc T56 nộp).

## §7. Harness T8-264 trên #237 — 4/5 KHÔNG FAIL, pha 5 bị #57 giết

Driver: `run-webkit-264t8-5pha.sh` (kit round264-t8, đã re-baseline
sang #237 — EXPECT_BOOT `992b3191-…`, EXPECT_BTIME 1796795384).
Boot-check + check-fresh PASS trước khi chạy. Xvfb riêng :199
(pid 78055) + TỰ KILL khi xong (luật đứng) — nhưng script bị #57
giết nên Xvfb được dọn theo reboot, không còn process sót sau #57
(kiểm sau reboot: không còn Xvfb :199, không còn node clicktest).

### Diễn biến

- **Lần 1 (07:27:30Z): FAIL NGAY (exit 1, 07:27:37Z)** — Xvfb :199 đã
  có (pid 59862, của **T56-264** đang chạy harness 07:16–07:30:19Z).
  T8 KHÔNG kill process luồng khác; chờ T56 xong rồi chạy lại.
  Xem §14(3).
- **Lần 2 (07:36:01Z):** X199 FREE (lock đã gỡ). Phase-gate
  MARKER-HOLD ở driver-start 07:36:02–07:39:02Z (6 lần kiểm, W1-ACTIVE
  hiện ở cả 3 đường — T4 mở W1 attempt1-992b3191 ~07:34Z; đúng lệ
  T4-yên TRƯỚC, T8-harness SAU). Gate PASS 07:39:02Z (kiểm lần 7);
  harness chạy 07:39:02Z. Phase-gate các pha sau đều PASS (kiểm
  lần 8–20, 0 FAIL) tới launch cr 86n2 (07:48:03Z).
  (Lưu ý: log phase-gate trong /tmp đã MẤT theo wipe #57; file
  phase-gate trong kit (193 B) là bản cũ của lần 1 — các mốc gate
  lần 2 ghi theo working notes + dòng GATE-CHECK trong summary.)
- **Reboot #57 (07:49:54Z)** giết session exec của T8 (SIGTERM) khi
  cr 86n2 đang chạy (~1m51s trong pha). /tmp wipe theo #57 nên log
  chạy + scratch lần 2 mất; **4 JSON + 4 log pha + summary đã flush
  vào kit trước đó nên còn nguyên** (xem dưới). Không có lần chạy
  thứ 3 (không đủ thời gian trước hạn cứng + lib WebKit chưa có
  trên #238 — xem §8).

### Kết quả từng pha (JSON trong `hidden_files/round264-t8/smoke/attempt1/`)

- **wk 84l10: KHÔNG FAIL** — JSON 31.619 B / `10b030bc`, ok=True,
  started 07:39:07.969Z, exit=0, live_diags=0, lock giữ 112 s.
  W1-lần1/2/3 PASS (restartEndedVideo 0→1, 1→2, 2→3); W2 PASS
  (playhead 30, restartDeltaNatural=0); **E4 PASS: reachedEnd=true,
  finalCt=4, finalEnded=true, restartAfter3s=3, restartAtEnd=3
  (restart 3→3), finalPlaying=false, errors=[]**.
- **wk 85m4: KHÔNG FAIL** — JSON 108.598 B / `dd1ac477`, ok=True,
  started 07:41:14.806Z, exit=0, live_diags=0, lock giữ 164 s.
  P1 PASS extraEvents=[]; P2 PASS (reset 1.008 ms) extraEvents=[];
  P3 PASS extraEvents=[]; P4-lần1/2/3 PASS (delta=+1 mỗi lần);
  P5 CÓ-RESTART (+7, baseRestart 4 → endRestart 11) — cả 7
  extraEvents đều causeTag `ended-at-duration`, ct=30, dur=30
  (restart ở cuối tự nhiên của video 30 s, KHÔNG phải stall);
  **P5 longestFrozenSeekSamples=6 (~1,2 s)**. P1–P4 extra 0.
- **cr 84l10: KHÔNG FAIL** — JSON 46.245 B / `7d713dae`, ok=True,
  started 07:44:13.552Z, exit=0, live_diags=0, lock giữ 72 s.
  W1-lần1/2/3 PASS (restartEndedVideo 0→1, 2→3, 4→5); W2 PASS
  (playhead 30, restartDeltaNatural=0); **E4 PASS: reachedEnd=true,
  finalCt=4, finalEnded=true, restartAfter3s=6, restartAtEnd=6
  (restart 6→6), finalPlaying=false, errors=[]**.
- **cr 85m4: KHÔNG FAIL** — JSON 176.708 B / `3d631105`, ok=True,
  started 07:45:41.967Z, exit=0, live_diags=0, lock giữ 144 s.
  P1/P2/P3 PASS extraEvents=[]; P4-lần1/2/3 PASS (delta=+1);
  **P5 PASS (không restart dư trong 40 s sau reset),
  longestFrozenSeekSamples=0, extraEvents=[]**. P1–P5 extra 0.
- **cr 86n2: KHÔNG HOÀN THÀNH — bị #57 giết** — launch 07:48:03Z
  (phase-gate PASS kiểm lần 20), reboot 07:49:54Z. Không JSON, không
  log (scratch trong /tmp đã wipe). Không verdict từ T8 cho pha này.
- Summary live trong kit: `smoke/run-webkit-summary.txt` 19.879 B
  (mtime 07:48:03Z — ghi tới hết cr 85m4 released; chứa cả lần 1
  fail :199 + lần 2 đầy đủ 4 pha). File `smoke/attempt1/
  run-webkit-summary.txt` (1.126 B) là bản cũ của lần 1 — KHÔNG phải
  summary cuối (flush cuối chưa chạy do #57 giết script).
  **KHÔNG có dòng `ALL DONE` / `ec webkit:` nào cho lần 2** — vì
  script chết trước khi tới đó. T8 KHÔNG tự viết thêm dòng đó
  (chỉ ghi đúng những gì đã chạy).

**Kết luận §7: harness owner trên #237 = 4/5 KHÔNG FAIL, 1/5 chưa
chạy xong (do reboot, không do lỗi đo). E4 owner PASS cả webkit lẫn
chromium; stall 85m4 không tái diễn ở cả hai engine.**

## §8. O8 trên bundle cuối đợt 264 — KHÔNG CHẠY (ghi rõ lý do)

Bundle cuối: `index-BxpVwgFl.js` (1.814.120 B, md5
`d02b0425fcdd21253de025f71e6c4e8c`, mtime 05:43:51Z) — xem P1-264
§9: chứa code G với flag mặc định false → hành vi = baseline B;
build verify cuối của P1 (07:23:58Z) byte-identical với dist; P1
KHÔNG flip dist (COPY_DIST=0 cả 2 run); bundle cũ kGV2iAMw `ca7c2bf1`
không còn trên đĩa. Src consts cuối: MODE `frame`, STRIDE 2, CENTER
false, GAUSSIAN false (khôi phục sau rep2 lúc 07:16:19Z). Dist md5
không đổi qua mọi lần kiểm (05:44Z, 07:12Z, 07:14:59Z, 07:25:08Z,
07:31:35Z).

**O8-264 KHÔNG CHẠY — 0/3 lần, trên cả hai boot:**

| Lần chạy | Boot #237 | Boot #238 |
|---|---|---|
| WebKit attempt 1 | 0 | 0 |
| WebKit attempt 2 | 0 | 0 |
| Chromium | 0 | 0 |

**3 lý do, theo thứ tự:**

1. **Cổng O8 (O8-GATE) không mở:** `o8-driver-264t8.sh` chỉ chạy khi
   summary harness của T8 chứa `ec webkit: 84l10=0 85m4=0 86n2=0`
   hoặc `… 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (5/5 pha).
   Harness T8-264 chỉ có 4/5 (cr 86n2 bị #57 giết — xem §7), không
   có dòng `ec webkit:` nào. T8 KHÔNG bypass cổng này (cổng làm
   đúng việc của nó).
2. **Boot đo đã chết:** harness + O8 đều đo trên #237; #237 chết
   07:49:54Z theo #57. Boot mới #238 chưa có lib WebKit
   (libwebkitgtk VẮNG lúc 07:51Z; libevent CÓ — replay đang chạy)
   nên O8 webkit (att1 + att2) không thể chạy trên #238.
3. **Không đủ thời gian:** hạn cứng 08:35:51Z; chạy lại harness
   5 pha trên #238 (sau khi T56 repair xong) + O8 3 lần cần
   ~40 phút — vượt hạn.

**Kiểm lại bundle sau #57 (theo cập nhật khẩn của parent, 07:54:14Z):**
`index-BxpVwgFl.js` md5 `d02b0425fcdd21253de025f71e6c4e8c` — **KHÔNG
ĐỔI** (1.814.120 B, mtime 05:43:51Z); src consts không đổi (MODE
`frame`, STRIDE 2, CENTER false, GAUSSIAN false). #57 không làm
đổi bundle hay dist.

**Hệ quả: chuỗi O8 GIỮ 13** (không có lần pass mới nào). Bundle
BxpVwgFl chưa được đo O8 đợt này — parent quyết O8-265 đo trên
bundle nào (P1-264 §9(d) đề xuất GIỮ BxpVwgFl). T8 KHÔNG chạy O8
chạy lẻ (chỉ chromium) ngoài driver — 1/3 lần chạy không làm nên
verdict FULL PASS và sẽ phá chuẩn đo.

## §9. Stall 85m4 + 86n2-clean

- **Stall 85m4: SẠCH — đợt sạch thứ 10 (ĐỀ XUẤT).** Bằng chứng
  owner trên #237 (§7): wk 85m4 KHÔNG FAIL (P1–P4 extra 0; P5
  7 restart cuối-video, không phải stall; longestFrozenSeek 6 mẫu
  ~1,2 s); cr 85m4 KHÔNG FAIL (P1–P5 extra 0; longestFrozenSeek
  0 mẫu). Đối chứng T56-264 trên cùng boot #237: wk 85m4 P5
  1 mẫu, cr 85m4 P5 0 mẫu, đều KHÔNG FAIL. (m)-263: đợt sạch
  thứ 9. **Đề xuất chuỗi stall sạch 9 → 10.**
- **86n2-clean: 9 → 10 (ĐỀ XUẤT, CÓ CAVEAT — parent quyết).**
  Bằng chứng DUY NHẤT đợt này là cr 86n2 của T56-264 PASS trên
  #237 (P6 KHÔNG-KẸT, 0 restart; JSON 207.803 B / `ae6a9c60`,
  started 07:26:17.192Z, ALL DONE 07:30:19Z). cr 86n2 của T8
  KHÔNG hoàn thành (bị #57 giết — §7). Tiền lệ 84l10 (261/263)
  cho thấy chuỗi theo OWNER khi hai bên khác nhau — nhưng ở đây
  hai bên KHÔNG khác nhau (T56 PASS, T8 chưa có verdict), nên
  parent quyết có chấp nhận 9 → 10 trên bằng chứng T56 hay GIỮ 9
  chờ T8-265 chạy lại cr 86n2. T8 ghi rõ: **không tự tăng chuỗi
  bằng bằng chứng của luồng khác** — đề xuất trên là để parent
  phán, không phải verdict của T8.

## §10. Cờ postboot — kích thước/md5 đo trực tiếp trên đĩa

| Cờ | Size | md5 (8) | Trạng thái |
|---|---|---|---|
| POSTBOOT_PASS-a7258278 (#235) | 1.328 B | `46300636` | PASS FINAL (T2-264 (m) #235 = 1 FINAL đề xuất; T56-264 xác nhận nguyên vẹn sau khi #235 chết, đo 05:38Z + 05:56Z) |
| POSTBOOT_PASS-93a78179 (#236) | 1.097 B | `8c0085a2` | PASS FINAL (T56-264; đo 05:41Z + 05:56Z; poll0 = poll2 byte-identical 816 B / `b9fcbb42`) |
| POSTBOOT_PASS-992b3191 (#237) | 1.832 B | `8c8c2827` | PASS, CHƯA FINAL (boot còn sống; viết 07:15Z sau repair — xem dưới) |
| POSTBOOT_PASS (#234, theo (p)(10)-263) | 1.489 B | `02a7f4c0` | PASS FINAL |
| POSTBOOT_PASS (#232, theo (p)(10)-263) | 1.080 B | `0695831e` | PASS FINAL |
| POSTBOOT_PASS (#230, theo (p)(10)-263) | 1.129 B | `d6f5c57f` | PASS FINAL |

**#237 — repair tay (tiền lệ #234 / boot #45):** poll0 FAIL 05:56:37Z
(1.146 B / `1eeef260` — 5 lib thiếu, GST 0, 13/13 apt chưa cài);
recheck FAIL 06:15:32Z (byte-identical poll0); repair manual
06:59:32–07:14:20Z (14m48s): apt-get update OK (lists 3 → 75, cache
0 → 69; mirror chậm ~12 phút) + cài 13 gói; GST symlink → debroot
(269 file, vá tạm K1); dpkg 2 → 889 dòng (md5 `543eab51` — trùng số
dòng #234: 889); libc-bin cài 2.39-0ubuntu8.12 (lưu ý: #235/#236 cài
.13). Log repair 1.992 B / `09cc4f6d` + bản copy apt 59.896 B.
Verify PASS 07:14:34Z (907 B / `6123d999`); poll2 byte-identical
verify. Cờ viết 07:15Z.

**Selfcheck T8-264 trên #237 (kit round264-t8):**
- Trước repair (05:52:59.994Z): 6/6 lib THIẾU, gst-inspect VẮNG,
  plugin dir 0, libgst* 0, dpkg 2, cache 0, lists 3, MemAvailable
  2.676 MB, Balloon 3.969.800 kB (file 989 B — xem §14: đã bị ghi đè
  bởi lần chạy sau; các số này đã ghi trong working notes đợt 264).
- Sau repair (07:27:04Z): **6/6 lib CÓ**, plugin dir 269, libgst* 79,
  libgstreamer-1.0.so.0 CÓ, dpkg 889, cache 123, lists 75,
  MemAvailable 1.497 MB, Balloon 3.874.760 kB (file 976 B /
  `bfbe75cc`). gst-inspect VẮNG (gstreamer1.0-tools không nằm trong
  13 gói repair — đếm bằng plugin dir theo F-186-T8-1);
  gst-plugin-scanner VẮNG (F-192-T8-3 — ghi nhận, xem §14).
- Selfcheck #236 (05:39:51Z, trước S1): 6/6 lib CÓ, gst-inspect 1624,
  plugin dir 269, libgst* 79, dpkg 1.569, cache 180, lists 3,
  MemAvailable 830 MB, Balloon 5.697.268 kB (file 928 B).
- Fixtures rebuild trên #236 (05:40:26Z) + rebuild lại trên #237:
  6/6 md5 khớp kỳ vọng đợt 125 (hevc `ba0c7c62`, i7 `f05daed8`,
  h/m4/n2 `fbaa3d1a`, g `a1fb8549`); fail-loud 41/41 PASS 0 FAIL 0 SKIP;
  test-bootcheck-waiter 16/16 PASS; test-o8gate-glob 9/9 PASS;
  test-waiter-glob 21/21 PASS 0 FAIL 0 SKIP (boot test=992b3191,
  xong 07:04:51Z).

## §11. Cửa DECODE 264 + ứng cử viên F-264-T8-1 (đã phân giải: 0 F)

Cửa chính thức theo P3-264 LIMITS (55.651 B / `424787f6`, nộp 07:20Z;
quét DECODE 07:12:15Z, 249.768 file):

- S1 [05:47:35Z, 05:49:32Z]: 3 file — P3 2 + T56 1 (test-waiter-glob
  log, mtime 05:48:06.480Z trong S1). **1 nhóm mới (T56).**
- G1 [05:49:32Z, 05:51:25Z]: 5 file — toàn P3. **0 F theo tiền lệ.**
- D1a [05:51:25Z, 05:52:09Z] ABORTED: 4 file — P3 3 + T56 1
  (replay-watch log, birth 05:51:35Z trong D1a — cùng nhóm T56 đã
  tính ở S1, không thêm F).
- D1b [05:53:01Z, 06:10:46Z] QUOTA-KILLED (EDQUOT): 2 file — toàn P3.
  **0 nhóm mới.**
- D1c [06:14:38Z, 06:58:58Z] rerun sạch: 25 file — P3 17 + T5 4 +
  T4 3 + P4 1. **3 nhóm mới (T5, T4, P4).**
- Đề xuất DECODE 264 (parent phán): **130 → 134 (4 F: T56 qua S1;
  T5 + T4 + P4 qua D1c; G1 0 F)**. Caveat: log daemon T9 ghi liên tục
  thoát quét mtime (mtime cuối 07:04:04Z, sau GO) — theo luật
  mtime-tại-lúc-quét T9 = 0 F đợt này; nếu tính theo "daemon sống +
  ghi trong cửa" thì +1 F (135). repo-1: 0 file đổi trong mọi cửa
  theo quét. P3 bị BLOCKED 0 episode.
- **T8 tự kiểm: 0 vi phạm.** Trong S1/D1, T8 chỉ ghi output đo của
  chính mình trong `round264-t8/` + file /tmp; KHÔNG ghi gì vào
  repo-1 source hay dir của luồng khác. Gate-check PASS 2/2 trước
  mọi lần ghi (05:39:48Z, 05:52:28Z, 07:00:49Z, 07:27:22Z + phase-gate
  trước mỗi pha harness — xem §7).

**Ứng cử viên F-264-T8-1 — ĐÃ PHÂN GIẢI: KHÔNG PHẢI VI PHẠM (0 F).**
File selfcheck #237 ghi vào `smoke/` lúc 05:52:59.994Z — rơi vào
**khoảng trống [05:52:09Z, 05:53:01Z] giữa D1a và D1b** (P3 gỡ marker
05:52:09Z do driver bị kill, bắt đầu lại 05:53:01Z); gate-check PASS
2/2 lúc 05:52:28Z ngay trước đó cũng trong khoảng trống này. Theo cửa
chính thức P3-264 §13.2, file này ngoài mọi cửa S1/G1/D1a/D1b/D1c.
Quét DECODE của P3 (07:12:15Z) xác nhận độc lập: **"T7/P1/P2/T8/T1/T01
vắng mặt hoàn toàn trong mọi cửa theo quét"**. Tự báo ban đầu của T8
ghi cả hai cách đọc (marker-hiện vs wall-clock); với cửa chính thức
đã công bố, cách đọc wall-clock không còn căn cứ — **F-264-T8-1 KHÔNG
tồn tại**. (Bài học: ứng cử viên tự báo phải chờ cửa chính thức của
P3 mới phán; không tự miễn cũng không tự kết tội trước khi có cửa.)

## §12. Trạng thái nộp thực tế trên đĩa + đính chính

Kiểm trực tiếp trên đĩa lúc 07:54Z (kiểm lại toàn bộ sau #57 theo cập
nhật khẩn của parent — không copy danh sách đợt trước, bài học
(p)(9)-263). Lúc T8 nộp, chỉ còn T4 chưa nộp:

| Luồng | LIMITS | .done | Ghi chú |
|---|---|---|---|
| T01 | 6.630 B / `4f60bce3` | CÓ | GAP §191 append 05:40:25Z; GAP nay 2.301.153 B / `225a8a37` |
| T1 | 15.730 B / `02b88392` | CÓ | backfill VẪN REVERT; (m) #235 FINAL-eligible; sub-60 W264 = 33 run |
| T7 | 25.938 B / `9b47426e` | CÓ | CA #96 CHƯA PHÁN (run 4cc87e3e đang chạy — nay requeue lên #237); (m) #235 = 1 RAW |
| T9 | 40.479 B / `a30cfdbe` | CÓ | .done đã có lúc 07:52Z (file lớn từ 35.261 B lên 40.479 B sau #56) |
| P1 | 30.139 B / `a990ddcb` | CÓ | Arm G BỊ BÁC BỎ; GIỮ REVERT frame-2 + tracked=1 + −3; bundle cuối BxpVwgFl (xem §8) |
| P2 | 50.229 B / `6a6fe266` | CÓ | Nộp 07:49:19Z (.done mtime 07:49Z; LIMITS mtime 07:49:07Z) — sau khi T8 viết nháp §12 (lúc 07:40Z chưa có) |
| P3 | 55.651 B / `424787f6` | CÓ | (A) ĐẠT 0 mẫu; sampler v2 CHẠY lần đầu (11/20 = 55,0%); DECODE đề xuất 130 → 134 |
| P4 | 55.257 B / `0817b4b0` | CÓ | Nộp sau khi T8 viết nháp §12 (lúc 07:40Z chưa có); LIMITS mtime 07:51:57Z |
| T2 | 34.193 B / `887e87aa` | CÓ | (m) #235 = 1 FINAL, #236 = 0 FINAL (đề xuất); ENOSPC #233/#234/#235/#236 = UNDETERMINED FINAL (chuỗi 135 → 139); Replay #232 = FULL FINAL (chuỗi FULL 6 → 7) |
| T4 | — | — | CHƯA NỘP lúc 07:54Z — W1 attempt1-992b3191 chạy 07:34–~07:39Z (xem §14); kit đã có file phân tích attempt1 (`analyze-t4-attempt1-992b3191-*.txt`, 07:38–07:39Z) nhưng chưa có LIMITS; yên #129 chưa phán |
| T5 | 91.917 B / `23eecd85` | CÓ | Nộp sau khi T8 viết nháp §12 (lúc 07:40Z chưa có) |
| T56 | 24.778 B / `2bb7534c` | CÓ | POSTBOOT #237 PASS (repair tay); harness #237 5/5 KHÔNG FAIL |

**Đính chính (T8-264 phát hiện, kiểm độc lập trên đĩa):**

1. **T7-264 §3/§6 SAI giờ run 73bcb82d +7 phút:** ghi finished
   05:14:30Z / claimed 05:14:16Z và "trước #55 562 s". Xác minh bằng
   `date -d @epoch` (UTC): 1796792836 = **05:07:16Z**, 1796792850 =
   **05:07:30Z** (khớp parent (h)-263 + T1-264 kiểm trực tiếp); gap
   đúng tới #55 (05:23:52Z) là **982 s**, không phải 562 s. cf=14 s
   không đổi → verdict CA #95 KHÔNG TÍNH không đổi.
2. **T8-263 §6 ghi SAI W2 run-1 wk 84l10 của T56:** ghi "Δ=0" —
   JSON ghi **restartDeltaNatural=3** (verdict W2 vẫn PASS). Khoảng
   giờ ghi "03:44–03:48Z" cũng lệch — JSON startedAt 03:46:03.897Z.
   Chỉ sai số/giờ, không đổi verdict.
3. **T56-263 ghi SAI size cờ POSTBOOT #235 ("1.329 B"):** đúng
   **1.328 B / `46300636`** — T56-264 + T01-264 đo độc lập khớp nhau
   (T56-264 §1 đính chính (p)(10)-263; T8-264 xác nhận lại ở §10).
4. **T2-264 §1 (ghi để parent đối chiếu):** T2 ghi n (m) đề xuất
   122/145 → 123/146 (#235) → 123/147 (#236); CA #96 thuộc T7 — T2
   KHÔNG phán. T8 không phán lại các số này (thuộc T2/T7).

## §13. Kit 264 + batch/stage

- Kit round264-t8 build 05:39:33Z từ kit 263 (chỉ script/py/mjs, không
  copy scratch/log/output): 26 file; 0 tham chiếu boot cũ sót;
  bash -n + python ast + node --check đều sạch; waiter deadline
  08:35Z. Script build: `hidden_files/round264-t8/build-kit-264t8.sh`.
- Re-baseline 2 lần: sang #236 (05:39Z) rồi sang #237
  (07:00:28Z–07:00:40Z, script `/tmp/rebaseline-237-264t8.py` — file
  `rebaseline-236-264t8.py` gốc trong kit bị hỏng (OLD=NEW=93a78179
  do sed máy móc từ bản 263) — T8 viết script mới đúng trong /tmp
  thay vì dùng nó; file hỏng vẫn nằm trong kit làm bằng chứng).
  5 script đổi 93a78179→992b3191, btime 1796793832→1796795384, backup
  `.bak-boot236`; bash -n OK cả 5; EXPECT_BOOT=`992b3191-8f8b-4345-
  87d9-e8898dd6fe56`, EXPECT_BTIME=1796795384. Comment "Boot kỳ vọng"
  sửa đúng nhãn #237 (mở 05:49:44Z, #236 sống 1.552 s). Tham chiếu
  boot cũ còn sót duy nhất trong `smoke/bootcheck-*-extract.sh`
  (bằng chứng lần chạy test trên #236 — giữ nguyên đúng quy tắc).
- Suite tiền S1 trên #236 (đều trước S1 ~05:45:23Z): gate-check
  pre-fixtures PASS 2/2 (05:39:48Z); selfcheck #236 (05:39:51Z);
  fixtures rebuild 05:40:26Z (6/6 md5 khớp); fail-loud 41/41 PASS;
  test-bootcheck-waiter 16/16 PASS; test-o8gate-glob 9/9 PASS.
- Sau #56: gate-check post-56-check PASS 2/2 (05:52:28Z); fixtures
  rebuild lại trên #237; selfcheck #237 (05:52:59Z + 07:27:04Z);
  test-waiter-glob 21/21 PASS (07:04:51Z); gate-check pre-waiter
  PASS 07:00:49Z.
- **Batch/stage:** LIMITS này là file duy nhất của T8-264
  (`docs/PHASE9_ROUND264_T8_LIMITS.md`); paths file ghi 1 entry
  (xem §14). Không có code mới — chỉ LIMITS + bằng chứng trong kit.

## §14. Bất thường + bài học

1. **Hạn nộp sớm TRỄ:** nộp sau ~07:35:51Z vì (a) DECODE GO muộn
   06:58:58Z; (b) replay #237 đình trệ tới 06:59Z + repair tay tới
   07:15Z (cờ postboot #237 chỉ có lúc 07:15Z); (c) T56 chiếm Xvfb
   :199 tới 07:30:19Z (harness T8 lần 1 fail 07:27:37Z vì :199 bận —
   xem (3)); (d) W1 của T4 mở 07:36Z, harness T8 hold 180 s rồi mới
   chạy 07:39:02Z. Hạn cứng 08:35:51Z vẫn giữ được.
2. **EDQUOT — disk quota (không phải hết đĩa):** P3 D1b chết lặng do
   "Disk quota exceeded" trên btrfs `/home/hatch` (df vẫn báo 48G
   free); P1 run G đầu chết 06:11:52Z cùng lỗi (cả 3 lần flip const
   đều lỗi); P3 dọn 27 thư mục profile Chrome stale (~11 GB) rồi
   rerun D1c sạch. Nợ đứng "Dọn/tăng disk quota" vẫn còn — quota
   btrfs là trần cứng. **KHÔNG gộp EDQUOT vào chuỗi ENOSPC** (parent
   (e)-262/(e)-263).
3. **Xvfb :199 — va chạm với T56 (không phải lỗi):** harness T8 lần 1
   (07:27:30Z) fail ngay (exit 1, 07:27:37Z) vì Xvfb :199 đã có —
   pid 59862, của **T56-264** (`run-webkit-264t56-5pha.sh`, chạy
   07:16–07:30:19Z). T8 KHÔNG kill process của luồng khác; chờ T56
   xong (ALL DONE 07:30:19Z, lock nhả, socket unlink) rồi chạy lại
   07:36:02Z. Bài học: khi Xvfb :199 bận, kiểm `ps` xem chủ sở hữu
   trước khi kết luận socket sót — lần này là luồng khác đang chạy
   hợp lệ, không phải rác.
4. **W1 hold 180 s:** harness T8 lần 2 vào phase-gate MARKER-HOLD
   lúc driver-start (07:36:02Z–07:39:02Z, 6 lần kiểm, W1-ACTIVE hiện
   ở cả 3 đường) vì T4 mở W1 attempt1-992b3191 (~07:34Z, vite port
   5187). Đúng lệ đứng (T4-yên TRƯỚC, T8-harness SAU — quyết parent
   đợt 128 §12.3(b)). W1 đóng ~07:39Z; harness chạy 07:39:02Z.
   T4 attempt1 chỉ kéo ~5 phút (log cuối 07:36:43Z) — ngắn bất
   thường cho một attempt yên; T4 chưa nộp LIMITS lúc T8 viết §12 —
   parent/T10 đối chiếu verdict yên #129 khi T4 nộp.
5. **Selfcheck #237 pre-repair bị ghi đè:** script selfcheck ghi
   cùng tên file theo boot; lần chạy sau repair (07:27:04Z, 976 B /
   `bfbe75cc`) đã ghi đè file pre-repair (05:52:59Z, 989 B). Các số
   pre-repair đã ghi trong working notes đợt 264 + khớp chéo với
   selfcheck pre-repair của T56-264 (990 B, 0/6 lib, GST 0, dpkg 2,
   cache 0, lists 3 — T56-264 §1). Bài học: lần sau copy file
   selfcheck pre-repair ra tên riêng trước khi chạy lại.
6. **gst-plugin-scanner + gst-inspect VẮNG sau repair #237**
   (F-192-T8-3): gstreamer1.0-tools không nằm trong 13 gói T56 cài;
   T8 đếm plugin bằng plugin dir (269) theo F-186-T8-1 — phương pháp
   đo đã ghi rõ. Harness webkit vẫn chạy được (lib đủ 6/6, GST đủ
   isomp4 + libav theo verify của T56).
7. **`/tmp` wipe lần thứ 4** (tính cả #53/#54/#55): script đối chiếu
   gốc `/tmp/xcheck2.py`/`/tmp/xcheck4.py`/`/tmp/xcheck4-out.txt`/
   `/tmp/xcheck5.py` + file `/tmp/count-264-draft.py` (T01, 8.108 B)
   đã mất theo #56. T8 kiểm lại bằng script mới
   (`/tmp/xcheck263.py`); kết quả đối chiếu lưu trong kit
   (`smoke/xcheck-263-verify.txt`) để không mất theo wipe sau.
8. **Bundle flip trong đợt:** dist đổi `index-kGV2iAMw.js`
   (`ca7c2bf1`, 1.812.403 B) → `index-BxpVwgFl.js` (`d02b0425…`,
   1.814.120 B, build 05:43Z) do P1-264 sửa nguồn trước khi P3 build;
   bundle cũ không còn tồn tại ở đâu trên đĩa (find toàn ~/workspace
   = 0 hit — P1-264 §9). P3 đo HOÀN TOÀN trên bundle mới; P1 build
   verify cuối (07:23:58Z) byte-identical với dist. O8-264 đo trên
   BxpVwgFl — xem §8. Parent quyết giữ hay rebuild lại bundle
   (P1-264 §9(d) đề xuất GIỮ BxpVwgFl).
9. **Sampler v2 CHẠY lần đầu** (P3-264 §10.4: early-rate long+a
   11/20 = 55,0% > 15%; cờ `SAMPLER264-ON` 06:33:29Z) — ghi nhận cho
   parent; không thuộc brief T8.
10. **T9-264 LIMITS đã có .done** lúc 07:52Z (40.479 B / `a30cfdbe`)
    — mục này trong nháp §12 ghi "chưa có .done" lúc 07:40Z đã lỗi
    thời; bảng §12 đã cập nhật.
11. **REBOOT #57 giết harness T8 giữa pha cr 86n2** (07:49:54Z — xem
    §3/§7): session exec của T8 bị SIGTERM; /tmp wipe lần thứ 5
    (log chạy + scratch lần 2 mất). Chỉ 4/5 pha harness còn bằng
    chứng (JSON + log đã flush vào kit). T8 KHÔNG chạy lại trên
    #238: lib WebKit chưa có + không đủ thời gian trước hạn cứng.
    Bài học: flush JSON/log từng pha vào kit ngay khi pha xong (đã
    làm — nhờ đó 4/5 còn nguyên); summary cuối + phase-gate log
    vẫn nằm trong /tmp tới cuối lượt nên mất theo #57 — lần sau
    flush phase-gate log vào kit sau mỗi pha, không chờ cuối lượt.
12. **O8 KHÔNG CHẠY đợt này** (xem §8): cổng O8-GATE không mở
    (harness 4/5, thiếu dòng `ec webkit:`) + boot #237 đã chết +
    #238 chưa có lib WebKit + không đủ thời gian. Chuỗi O8 GIỮ 13.
    T8 KHÔNG bypass cổng và KHÔNG chạy O8 lẻ ngoài driver.
13. **ĐÍNH CHÍNH SỐ CỦA CHÍNH T8 (kiểm lại sau #57 theo cập nhật khẩn
    của parent):** bản LIMITS nộp lần đầu (07:53:26Z) ghi "#237 sống
    1.200 s" ở §3 — **SAI**. Đúng là **7.210 s** (1796802594 −
    1796795384 = 7.210; 05:49:44Z → 07:49:54Z = 2h00m10s — parent
    đã cho số này trong cập nhật khẩn, T8 xác minh lại bằng phép
    trừ trực tiếp lúc 07:54:14Z). Đã sửa trong bản LIMITS này; các
    số khác kiểm lại đều khớp (4 JSON harness, 2 cờ postboot, bundle
    d02b0425, toàn bộ bảng §12 — xem §14 mục kiểm lại).
