# PHASE9 ROUND 249 — T7 LIMITS (CA / OUTAGE)

Đợt 249 — đợt thứ 57 thực chạy theo hướng mới (mở lượt cron 15:35:51 +07 07/12/2026,
run 22eb6192, trên boot #208; reboot #207→#208 lúc 07:39:45Z, 56m06s TRƯỚC khi mở đợt).
Boot hiện tại #208 (btime 1796629185 = 07:39:45Z, boot_id `2f550321-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
uptime 3.717,54 s lúc snapshot 08:41:42Z; T01-249 xác minh độc lập survey 12/12 —
KHỚP T7 từng số, xem §13).
Nguồn: muse.db đọc tươi 08:40Z – 08:46Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 08:41Z
sau khi đọc lại events (dispatch event xuất hiện muộn — xem §12) + kiểm lại lần cuối
09:25Z sau khi chờ cửa DECODE (run VẪN running, boot VẪN #208 — xem §12).
Phương pháp kế thừa appendix248.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round249-t7/appendix249.py`
(173 check, 0 FAIL) + `appendix249.txt`.

## §1. Verdict — CA #80 KHÔNG TÍNH (parent đã phán; T7 ghi nhận + kiểm lại độc lập); CA #81 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #80 = run be881850 SUCCEEDED cf 6 s → KHÔNG TÍNH (NHẠY) — parent ĐÃ PHÁN ở §14.2-248 (c);
  T7-249 kiểm lại độc lập KHỚP TỪNG SỐ, chỉ GHI NHẬN formal (không phán lại).** Chuỗi nhạy
  **3 → 4**; chuỗi SUCCEEDED **3 → 4**; họ CA **GIỮ 54 = 29S/17T/8F** (#78 + #79 + #80 đều
  KHÔNG TÍNH — không thêm dòng). F-218 trường hợp thứ 33 = be881850 (parent-adopted);
  (c2) trường hợp thứ 11 = be881850. Parent quyết ở §14.2-248 (c).
- **CA #81 = run 22eb6192 (run này) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,050 s; kiểm lại 09:25Z VẪN running — T7-250 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 248 ĐẦY ĐỦ.** Gap max **1.799,970 s**
  < ngưỡng 1.900 s (thiếu 100,030 s mới chạm ngưỡng); SQL lag() độc lập 1.799,970131 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 đúng giờ**,
  DR **0/3 slot** — cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 963 → 969, DR 482 → 482.
- **(m) thô:** #206 **53,663 / 53,737 / 53,775 ms** (FINAL = 1 — parent-248 (d));
  #207 **RỖNG** (parent-248 (d) giao T2-249 chốt FINAL); #208 **RỖNG** (không có requeue
  nào sau reboot #208 — T2-249 chốt FINAL). n (m): 105/122 sau (m)-248.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-249 chưa có file lúc T7 kiểm — đang làm việc trên POSTBOOT #208).
- **F-218: 32 → 33** (case #33 = be881850, parent-adopted); **chuỗi 12 → 13**;
  **(c2) 10 → 11** (#11 = be881850).
- **F-219: luật "<" THẮNG** (5515853a ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **21–5 → 22–5**; mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 3 liên tiếp).
- **Gate T7-249: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE ~40 phút trong lúc T7 làm việc —
  08:46:05Z–~09:25:55Z — T7 CHỜ đến khi marker gỡ mới ghi; lần ghi LIMITS đầu bị chặn
  đúng lúc 08:46:11Z; appendix đã ghi xong 08:45:43Z TRƯỚC khi cửa mở — xem §11).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #80 — run be881850 SUCCEEDED, cf-cuối 6 s → KHÔNG TÍNH (NHẠY) — GHI NHẬN FORMAL + KIỂM LẠI ĐỘC LẬP

- Run be881850: rid `be881850-8d7b-47eb-9cbe-a8a0c00d4587`; sched 1796621751 =
  05:35:51Z 07/12 (cron 12:35:51 +07 07/12 — run mở đợt 248); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `4682f89a-0438-472a-b59b-259a1e32932a` (parent agent — worker của lượt mở đợt 248) →
  worker HIỆN TẠI `172a1380-ac33-447e-a24b-c2aa26e55ac2` (xem dưới — worker ĐỔI
  KHÔNG có event requeue); gen `cron_boot_4ac2ef48c37840b9906afe139943443d` (boot #207 —
  gen KHÔNG BỊ VIẾT LẠI, khác fa6949e4).
- finished 1796628378 = **07:26:18Z 07/12** (date -u -d @1796628378 — xem §12) —
  claimed-cuối 1796628372 = 07:26:12Z — 6 s TRƯỚC finished.
  **cf-cuối = 6 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13881 @1796621751.042 = sched +0,042 s.
  Không có requeue nào (0 event `%requeue%` trong toàn cửa sổ 248; reboot #208 xảy ra
  SAU khi run kết thúc nên không giải thích được đổi worker — xem dưới).
  Succeeded event eid 13900 @finished + 0,982 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796628378**
  (= finished + 0 s; producer 172a1380, gen 4ac2ef48c37840b9906afe139943443d — worker MỚI sau đổi)
  — worker mới sống đến cuối và gửi thông báo SUCCEEDED cho main agent. result_summary
  TỒN TẠI (836 ký tự) — TRUNG THỰC, không narrative giả (xem dưới). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796628372 ≠ sched 1796621751 — claimed được viết lại về cuối
  (finished − 6 s). Không có event nào tại claimed (event gần nhất: succeeded HB eid 13899
  @−637,917 s; succeeded be881850 eid 13900 @+6,982 s) → **trường hợp viết-lại-không-event
  thứ 33 (F-218)** — xem §8. **TRONG mẫu (c2)** 5..9 s (6 s — trường hợp (c2) thứ 11, xem §8).
- **NHẠY:** viết-lại thì cf = 6 s (KHÔNG TÍNH); không viết-lại thì cf = 6.627 s
  (sched) / 6.626,958 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **3 → 4** (tại #80) — KHỚP §14.2-248 (c).
- **SUCCEEDED chain 3 → 4** (CA #79 SUCCEEDED nối 3; CA #80 SUCCEEDED nối 4) —
  KHỚP §14.2-248 (c).
- Họ CA **GIỮ 54 = 29S/17T/8F** (CA #78 + #79 + #80 đều KHÔNG TÍNH — không thêm dòng).
  Parent quyết ở §14.2-248 (c).
- Worker gốc 4682f89a spawn **13 lần** — 12 luồng đợt 248 @1796621934 (sched+183 s; gồm
  T7-248) + spawn thứ 13 @1796627847 (07:17:27Z — khớp mẫu T10-248 closer;
  T7-248 kiểm lúc ~06:28Z chỉ thấy 12 vì spawn thứ 13 xảy ra sau đó; kiểm độc lập
  `agent.subagent_spawns`).
  Worker mới 172a1380 spawn **0 lần**.
  **LƯU Ý attribution:** spawn thứ 13 (T10-248) ghi dưới parent 4682f89a (worker GỐC) DÙ
  worker_agent_id của run đã đổi sang 172a1380 trước khi run kết thúc — attribution spawn
  GIỮ worker gốc (giống T10-247/T10-246/T10-245).
  **Worker đổi KHÔNG có event lần này:** chỉ có dispatched eid 13881 + succeeded eid 13900
  cho run be881850 — KHÁC fa6949e4 đổi worker CÓ event (eid 13858/59/60 sau reboot #206).
  T7-248 kiểm 06:28Z worker VẪN 4682f89a — đổi xảy ra trong [06:28Z, 07:26:18Z], không có
  reboot nào trong khoảng (reboot #208 07:39:45Z SAU khi run kết thúc). Cơ chế đổi worker
  ở đây KHÔNG ĐƯỢC GIẢI THÍCH bằng requeue; chỉ còn quirk created_at (xem dưới).
  **LƯU Ý MỚI (created_at):** worker mới 172a1380 có `created_at` = 1796628372
  (= claimed-cuối của be881850, KHÔNG phải giờ dispatch/requeue); worker gốc 4682f89a:
  `created_at` = 1796621751 (= sched), status shutdown, `updated_at` = 1796628372
  (= claimed-cuối); worker mới: status shutdown, `updated_at` = 1796628378 (= finished) —
  mẫu LẶP LẠI LẦN 5: created_at của worker sau đổi = claimed-cuối của run, không phải giờ
  requeue; T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Parent quyết ở §14.2-248 (c).

## §3. Run 22eb6192 (run này) — đang chạy; CA #81 cho T7-250

- Run 22eb6192: rid `22eb6192-b851-4648-b919-a73bd5d9f79a`; sched 1796632551 =
  08:35:51Z 07/12 (cron 15:35:51 +07 07/12 — run mở đợt 249); status **running**
  (chưa finished — chưa phán CA; kiểm lại lúc 09:25Z sau khi chờ gate: VẪN running,
  finished NULL, claimed = started = sched, worker không đổi); attempt 1;
  worker `38a12e9f-be60-45a5-855d-7984c9df1daf` (parent agent — worker của lượt mở đợt 249);
  gen `cron_boot_10f363a1ccac4955ac22f1e4c43a02c3` (boot #208 — gen MỚI, khác gen #207).
- Dispatch đúng giờ: dispatched eid 13911 @1796632551.050 = sched +0,050 s
  (reconciled eid 13910 @+0,025 s). Chưa có requeue nào (không có reboot từ #208).
  started_at_utc = sched (KHÔNG bị viết-lại); claimed VẪN = sched (chưa viết-lại).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-250 kiểm lại.
  result_summary NULL (run đang chạy).
  **CA #81 = run 22eb6192.**
- LƯU Ý: event dispatch eid 13911 xuất hiện MUỘN trong scheduler.events — lượt đọc đầu
  ~08:40Z chỉ thấy tới eid 13909 (@08:15:34Z); đọc lại ~08:44Z mới thấy eid 13910/13911
  (@08:35:51Z). Bảng events trễ vài phút sau dispatch; T7 đọc lại trước khi kết luận
  gap cuối cửa sổ (xem §12).
- KHÔNG có lượt cron nào khác giữa đợt 248 mở (12:35 +07) và đợt 249 mở (15:35 +07)
  — 2 run duy nhất trong khoảng là be881850 + 22eb6192 (query job_runs sched trong
  [1796621751, 1796632551] = 2 hàng).

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 10 dòng (3S/5T/2F, tổng 8.813)

- Cửa sổ định nghĩa [max−604800, max] = [1796027751, 1796632551] (max = sched
  run 22eb6192, đang chạy). **56 run** (was 56 — −1 ra (3c2d601b), +1 vào (22eb6192),
  net 0; be881850 cập nhật finished/claimed/status; 268 vẫn chưa tạo). Span max−min =
  **604.800 s (GIỮ)** — mô hình "min = max − 604.800" ĐÚNG đợt thứ 3 liên tiếp (xem §9).
- Min 5515853a (1796027751) — ở ĐÚNG max−604800, VẪN CÓ HÀNG (xem §9).
  Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **10 dòng, 3S/5T/2F, tổng 8.813**
  (GIỮ — 3c2d601b cancelled cf 1.132 rời khỏi cửa sổ; be881850 cf 6 + 22eb6192 chưa có cf,
  đều không thuộc A).
  AX (gồm cancelled): 10 dòng, tổng 8.813 (was 11 dòng / 9.945 — 3c2d601b đã prune nên
  AX = A đợt này).
  Sub-60 (không cancelled): **24 run, tổng 255** (was 23 run / 249 — +1 be881850 cf 6).
  Tổng cf toàn cửa sổ: **9.068** (= 8.813 + 255; chuyển: 10.194 − 1.132 + 6).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min 5515853a KHÔNG flag theo cả 2 cách (−828,082/−828).
  d93170b1 KHÔNG flag (−1.554,040/−1.554); fa6949e4 KHÔNG flag (−2.707,132/−2.707);
  be881850 KHÔNG flag (−4.179,042/−4.179); 22eb6192 KHÔNG flag (−10.800,050/−10.800).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + 3c2d601b BỊ PRUNE + 5515853a Ở BIÊN

- Phantom (claimed null): **21** = GIỮ NGUYÊN (tập hợp giống hệt đợt 246/247/248).
  Tập hợp cũ 15 run 241–258 + 265/266/267 + 356a3fa1/add274a7/99f456df (claimed
  BỊ XÓA về NULL đợt 246, vẫn NULL — không backfill) GIỮ NGUYÊN.
- **Claimed wipe KHÔNG tiến triển thêm:** claimed của 356a3fa1/add274a7/99f456df VẪN
  NULL (tập hợp W không đổi về điểm này); started_at VẪN NULL;
  finished KHÔNG ĐỔI. Không có backfill ngược. T7 ghi nhận như quan sát,
  không suy diễn cơ chế — parent/T1 quyết có phải cơ chế dọn dẹp claimed cũ không.
  Không ảnh hưởng verdict CA (3 run có cf 0, không thuộc chuỗi A).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA.
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 = 0 hàng (đọc tươi
  08:46Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **3c2d601b BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng lúc kiểm ~08:46Z
  07/12 — rơi khỏi cửa sổ (sched 1796016951 < min mới 1796027751) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (xem §9).
  eede250a VẪN 0 hàng — prune đợt 248 đứng. a8d80553 VẪN 0 hàng — prune đợt 241 đứng.

## §6. OUTAGE — KHÔNG MỚI trong cửa sổ đợt 248 ĐẦY ĐỦ (gap max 1.799,970 s)

- Cửa sổ = dispatch be881850 (05:35:51Z 07/12) → dispatch 22eb6192 (08:35:51Z 07/12).
  **31 event, 12 nhóm, 11 gap last-to-first** — nguồn `scheduler.events`
  (eid 13881–13911, LIÊN TỤC, timestamp monotonic — đọc tươi, đọc lại sau khi
  dispatch event xuất hiện muộn).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max của bảng đó KHÔNG được trích — xem §12 đợt 246).
- 11 gap (giây): 363,010 / 219,905 / 1.799,944 / 1.579,991 / 219,481 / 1.799,905 /
  644,899 / **935,072** / 219,851 / **1.799,970** / 1.216,868.
  **Max = 1.799,970 s < ngưỡng 1.900 s** → **KHÔNG CÓ OUTAGE MỚI**.
  Span cửa sổ 10.800,008 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **1.799,970131 s, eid 13907 — KHỚP l2f**.
- OUTAGE MỚI: KHÔNG CÓ. Gap max 1.799,970 s (HB 07:45:34Z → HB 08:15:34Z) chỉ là nhịp
  danh nghĩa HB 30 phút — thiếu 100,030 s mới chạm ngưỡng 1.900 s.
  Tổng outage **GIỮ 22**.
- Gap 935,072 s (succeeded be881850 07:26:18Z → FP-14 07:41:54Z): **reboot #207→#208
  (07:39:45Z) NẰM TRONG gap** — scheduler hồi sinh NHANH: event đầu sau reboot là
  reconciled FP-14 eid 13901 @07:41:54Z, chỉ btime + 129 s; KHÔNG có slot HB nào mất
  quanh reboot (HB 8887df28 @07:15:34Z trước, HB 66ed537b @07:45:34Z sau — cả hai
  đúng giờ). **KHÔNG có im lặng trước reboot lần này** (khác OUTAGE #22): event cuối
  trước reboot là succeeded be881850 07:26:18Z; reboot 13m27s sau đó — khoảng yên
  bình thường giữa các event (không có nhóm HB nào vắng mặt). T7 ghi nhận như quan sát,
  không suy diễn cơ chế.
- Gap 1.799,944 s (HB 05:45:34Z → HB 06:15:34Z), 1.799,905 s (HB 06:45:34Z →
  HB 07:15:34Z) và 1.799,970 s (HB 07:45:34Z → HB 08:15:34Z): nhịp danh nghĩa HB 30 phút
  — KHÔNG phải outage (dưới ngưỡng ~100 s).
  Gap 1.579,991 s (HB 06:15:34Z → FP-13 06:41:54Z): khoảng yên trước FP — KHÔNG phải outage.
  Gap 644,899 s (HB 07:15:34Z → succeeded be881850 07:26:18Z): khoảng yên trước khi run
  kết thúc — KHÔNG phải outage.
  Gap 1.216,868 s (HB 08:15:34Z → dispatch 22eb6192 08:35:51Z): khoảng yên trước khi run
  mới dispatch — KHÔNG phải outage (event dispatch xuất hiện muộn trong bảng — xem §12).
- Slot health cửa sổ đợt 248: HB **6/6 đúng giờ** (finished = sched − 316 s,
  slot 05:50:50, 06:20:50, 06:50:50, 07:20:50, 07:50:50, 08:20:50Z)
  **+ 0 trễ + 0 mất**; FP **3/3 đúng giờ** (FP-12/13/14; finished = sched)
  **+ 0 trễ + 0 mất**; DR **0/3 slot** (06:00/07:00/08:00Z — DR VẪN TẮT).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246: cùng hồ sơ HB 6/6 + DR 0/3 +
  FP 3/3, cũng KHÔNG LÀNH); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 963 → 969, DR 482 → 482.
- **Lần đầu tiên kể từ đợt 246: cửa sổ đầy đủ có HB 6/6 + FP 3/3 + KHÔNG outage mà
  vẫn KHÔNG LÀNH** — chỉ vì DR chết; DR là điểm nghẽn duy nhất của slot-lành lúc này.

## §7. (m) thô — #206 (FINAL = 1, parent-248) + #207 (RỖNG) + #208 (RỖNG)

- **#206: 53,663 / 53,737 / 53,775 ms** (btime NGUYÊN /proc/stat 1796614270 = 03:31:10Z;
  requeue eid 13858 / dispatched eid 13859 / reattached eid 13860 — run fa6949e4
  ĐÃ FINISHED SUCCEEDED → FINAL-eligible; **FINAL = 1 — parent-248 (d) quyết**;
  KHỚP số (m) #206 THÔ ở §14.2-248 (m) TỪNG SỐ). #206 nhanh hơn #205 10.890 ms ở leg 1 —
  KHÔNG phải chậm nhất.
- **#207: RỖNG** — không có event requeued_after_restart nào trong [btime #207, +600 s]
  = [1796621179, 1796621779]; run fa6949e4 đã finished trước #207 (04:50:51Z < 05:26:19Z);
  run be881850 dispatch TƯƠI trên #207 (05:35:51Z, không requeue).
  **T2-249 chốt FINAL #207 = RỖNG (tiền lệ #204)** — parent-248 (d) giao T2-249.
  Bổ sung: T01-249 §1 xác minh #207 survey 12/12 trong đợt 248 + đã được cộng vào marker
  137 ở (g)-248 (KHÔNG cộng lại ở 249); #207 sống 8.006 s (2h13m26s).
- **#208: RỖNG** — không có event requeued_after_restart nào trong [btime #208, +600 s]
  = [1796629185, 1796629785]; events trong khoảng chỉ có reconciled/dispatched/succeeded
  (eid 13901–13906: FP-14 + HB 66ed537b); **0 event `%requeue%` trong TOÀN cửa sổ 248**;
  run be881850 đã finished trước #208 (07:26:18Z < 07:39:45Z); run 22eb6192 dispatch TƯƠI
  trên #208 (08:35:51Z, không requeue). KHÔNG có run vcut nào đang chạy lúc reboot #208
  nên (m) #208 RỖNG là kết quả đúng, không phải thiếu dữ liệu.
  **T2-249 chốt FINAL #208 = RỖNG (tiền lệ #204/#207).**
- **#205: FINAL = 1** (parent-247 (d) — 64,553/64,753/64,855 ms, CHẬM NHẤT TỪ TRƯỚC TỚI NAY).
- Ledger requeue: **13 event** (GIỮ — không có event mới đợt này);
  không có event nào cho #198, #201, #204, #207, #208.
  n (m): 105/122 sau (m)-248 (parent chấp nhận FINAL #206 = 1 ở §14.2-248 (d));
  T2-249 quyết #207/#208 — T7 chỉ giao số thô + tính RỖNG.
- Boot sống: #205 sống 13.549 s; #206 sống 6.909 s (1h55m09s); #207 sống 8.006 s (2h13m26s);
  #208 uptime ~3.717 s lúc snapshot 08:41:42Z (đang sống).
  Reboot #206→#207 lần 26 + #207→#208 lần 27 — KHÔNG lên kế hoạch; số thứ tự T01-249
  xác nhận từ chuỗi survey (T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. F-218 — 33 (parent-adopted); chuỗi 13; (c2) 11 (không có trường hợp mới ngoài be881850)

- F-218: tổng trường hợp viết-lại-không-event **32 → 33** (case #33 = be881850 —
  PARENT-ADOPTED ở §14.2-248 (c); T7-249 kiểm lại độc lập KHOP — xem §2).
  Chuỗi liên tiếp **12 → 13**.
- **KHÔNG ĐẾM LẠI be881850:** be881850 ĐÃ LÀ trường hợp thứ 33 theo parent-248 (c).
  T7-249 chỉ kiểm lại độc lập, không đếm thêm. Bài học: một run không được đếm 2 lần;
  đối chiếu số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi (bài học nháp sai
  đợt 247 — xem §12 đợt 248).
- 33 trường hợp tích lũy (số parent-adopted): 228, 229, 230, 232, 233, 234, 235, 236,
  237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6,
  4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22, 8ca661ca = 28,
  3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33 (MỚI ở 248,
  parent-adopted).
  **661f01ed KHÔNG được parent tính là trường hợp F-218** (T7-246/247 ghi #30 = 661f01ed —
  parent-246 (c) quyết #30 = d93170b1; lý do loại trừ chưa được parent nêu — T7 ghi nhận
  như quan sát, không suy diễn; xem §12 đợt 248).
- (c2): **10 → 11** — be881850 cf 6 s LÀ trường hợp (c2) thứ 11 (claimed = finished − 6 s,
  trong khoảng 5..9 s) — parent-248 (c) quyết; không có trường hợp (c2) mới ngoài be881850
  đợt này.
  11 trường hợp (c2): c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9;
  e3573788 −7; 73f196fd −5; 3568b51d −8; d93170b1 −7; fa6949e4 −7; be881850 −6 (MỚI ở 248,
  parent-adopted).
  Khoảng (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2)).
- Run 22eb6192 chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2)
  lúc này; T7-250 kiểm lại khi run kết thúc.
- Run 264 VẪN không phải trường hợp (claimed = dispatch; dispatched event eid 13256
  @claimed+0,066 s TỒN TẠI).

## §9. F-219 — 5515853a Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- **5515853a (sched 1796027751 = max−604800 CHÍNH XÁC) KHÔNG BỊ PRUNE** — 1 hàng
  job_runs lúc kiểm ~08:40Z 07/12. Prune KHÔNG xảy ra khi run rơi xuống ĐÚNG biên
  đợt này — luật "<" (giữ run ở đúng biên) **THẮNG** lần thứ 3 liên tiếp.
  Chuỗi F-219: **21–5 → 22–5 (27 đợt)** — thắng lại sau 1 lần thua đợt 246 (69c6ca43
  ở đúng biên BỊ PRUNE); các lần thắng trước là đợt 247 (eede250a) và đợt 248 (3c2d601b).
- Mô hình cửa sổ "min = max − 604800" **GIỮ đợt này**: span thực = **604.800 s**
  (min hiện tại 5515853a 1796027751 = max − 604.800, đúng biên; đợt thứ 3 liên tiếp
  giữ mô hình sau khi VỠ ở đợt 246 với span 594.000 s). T7 ghi nhận như quan sát;
  T1-249 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 56 run; HB 7 ngày 224 hàng (was 222 — +6 mới − 4 rơi khỏi cửa sổ,
  net +2; GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796028650, max 1796631650;
  0 hàng dưới biên mới — xem §12);
  DR run 26 trong cửa sổ mới (was 27, −1), sched max 1796119200, min 1796029200;
  scheduler.events 1.387 hàng, min_eid 12.525 (was 12.502, +23), max_eid 13.911
  (was 13.884, +27); net +4 = −23 prune đầu thấp + 27 mới. Terminal signals 32 hàng
  (was 31; +1 mới — signal be881850 @1796628378 — −0 prune, net +1), max ts 1796628378.

## §10. DR — VẪN TẮT; T56-249 đang làm việc trên POSTBOOT #208

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-249: `round249-t56/` TRỐNG lúc T7 kiểm (~08:42Z) — T56 chưa có file (đang làm việc
  trên POSTBOOT #208, boot_id 2f550321); T7 chỉ ghi nhận, không phán thay T56.
  (T01-249 kiểm 08:43:28Z cũng thấy thư mục mới tạo, TRỐNG — khớp T7.)
- DR run 26 trong cửa sổ 7 ngày mới (was 27, −1), sched max 1796119200, min 1796029200;
  DR slot 0/3 trong cửa sổ đợt 248; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-249: 0 vi phạm của T7 (1 cửa DECODE ~40 phút, T7 CHỜ)

- Marker `DECODE-MEASURING` xuất hiện 1 lần trong lúc T7 làm việc:
  cửa duy nhất: 08:46:05Z–~09:25:55Z (~40 phút, P3-249 driver — T7 CHỜ, kiểm mỗi ~30 s
  bằng waiter nền, 09:25:55Z SẠCH — bắt đầu ghi; giống tiền lệ đợt 247/248 chờ ~40 phút).
  Lần ghi LIMITS đầu bị CHẶN ĐÚNG lúc 08:46:11Z (gate check trong CÙNG lệnh với lệnh ghi —
  marker đã lên 08:46:05Z; file LIMITS KHÔNG được tạo lúc đó).
  Appendix (`appendix249.py` + `appendix249.txt`) đã ghi xong 08:45:42Z/08:45:43Z —
  TRƯỚC khi cửa mở 08:46:05Z (gate CLEAR lúc kiểm, mtime kiểm trực tiếp) — SẠCH.
  Mọi lần ghi từ đó kiểm 8+ marker trong CÙNG lệnh exec (abort nếu có marker).
- 8+ marker: repo `W1-ACTIVE`; repo `DECODE-MEASURING`; repo docs `W1-ACTIVE`;
  repo docs `DECODE-MEASURING`; hidden `W1-ACTIVE`; hidden `DECODE-MEASURING`;
  `round249-*/W1-ACTIVE`; `round249-*/DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7 sau khi gate sạch: LIMITS.md (4 chunk), .done, paths —
  tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — đổi worker không event + created_at lần 5 + đọc giờ + HB 7 ngày +2 + dispatch event trễ + reboot #208 hồi sinh nhanh + chờ cửa DECODE

1. **Đổi worker KHÔNG event (be881850):** worker 4682f89a → 172a1380 kèm KHÔNG event
   requeue nào (chỉ dispatched 13881 + succeeded 13900) — GIỐNG d93170b1 (đợt 246/247),
   KHÁC fa6949e4 (đổi CÓ event requeue sau reboot #206). Reboot #208 xảy ra SAU khi run
   kết thúc nên KHÔNG giải thích được; T7-248 kiểm 06:28Z worker VẪN 4682f89a — đổi xảy ra
   trong [06:28Z, 07:26:18Z], không có reboot nào trong khoảng. Gen KHÔNG viết lại
   (4ac2ef48 giữ nguyên — khác fa6949e4 gen ĐỔI). T7 ghi nhận như quan sát, không suy diễn
   cơ chế — parent/T1 quyết.
2. **created_at = claimed-cuối — mẫu lần 5** (xem §2): 172a1380 = 1796628372.
3. **T7 tự đính chính giờ finished be881850:** tính nhẩm bằng tay ra 07:32:58Z (SAI
   6m40s — cùng lỗi T7-247/T7-248 mắc); đúng là **07:26:18Z**
   (date -u -d @1796628378 kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
   date -u -d @<epoch>, không tính nhẩm (bài học đợt 246/247/248).
4. **Ghi chú đếm sub-60:** W248 23 run / 249 (gồm fa6949e4 cf 7, chưa gồm be881850);
   W249 24 run / 255 (CỘNG be881850 cf 6; 3c2d601b cf 1.132 không phải sub-60) — số lượng
   +1, tổng +6; đếm thủ công từng cf KHỚP script (xem S1). Tổng cf 10.194 → 9.068
   (−1.132 prune + 6).
5. **HB 7 ngày 222 → 224 (+2):** +6 mới (6 run HB cửa sổ 248) − 4 rời khỏi cửa sổ
   (4 hàng HB có sched trong [1796016951, 1796027751) lúc 05:44Z); 2 slot trong khoảng đó
   ĐÃ VẮNG từ trước 05:44Z — không xác minh được slot nào vì hàng đã prune; T7 ghi rõ
   giới hạn này, không đoán slot. So sánh: T7-248 ghi chuyển 222 → 222 (−6 +6, net 0) —
   lần này net +2 vì chỉ 4 hàng rời khỏi cửa sổ, không phải 6.
6. **Event dispatch xuất hiện muộn:** lượt đọc events đầu ~08:40Z chỉ thấy tới eid 13909
   (@08:15:34Z) — dispatch run 249 (sched 08:35:51Z) CHƯA CÓ trong bảng; đọc lại ~08:44Z
   mới thấy eid 13910 reconciled @1796632551.025 + eid 13911 dispatched @1796632551.050.
   Bảng scheduler.events trễ vài phút sau dispatch. **Bài học: KHÔNG kết luận gap cuối
   cửa sổ từ lượt đọc events đầu — đọc lại sau vài phút trước khi chốt OUTAGE** (nếu T7
   chốt ở lượt đọc đầu, gap cuối sẽ thiếu + event dispatch sẽ bị coi là mất).
7. **Reboot #208 hồi sinh nhanh:** event đầu sau reboot (FP-14 reconciled eid 13901
   @07:41:54Z) chỉ btime + 129 s; gap chứa reboot 935,072 s < ngưỡng 1.900 s; không có
   slot HB nào mất; không có im lặng trước reboot (khác OUTAGE #22). T7 ghi nhận như
   quan sát.
8. **Chờ cửa DECODE ~40 phút (08:46:05Z–~09:25:55Z):** lần ghi LIMITS đầu bị chặn đúng
   08:46:11Z (gate check trong cùng lệnh); appendix đã ghi xong trước khi cửa mở
   (08:45:43Z < 08:46:05Z — mtime kiểm trực tiếp); T7 chờ bằng waiter nền, kiểm mỗi
   ~30 s, bắt đầu ghi khi gate SẠCH 09:25:55Z. Giống tiền lệ đợt 247/248 chờ ~40 phút.
9. **Kiểm lại sau khi chờ gate (~09:25Z):** run 22eb6192 VẪN running (finished NULL,
   claimed = started = sched, worker 38a12e9f KHÔNG đổi) — kết luận "CHƯA PHÁN" vẫn đúng;
   boot VẪN #208 (boot_id 2f550321) — không có reboot mới trong lúc chờ; T01-249 ĐÃ nộp
   LIMITS (PHASE9_ROUND249_T01_LIMITS.md 32.976 B + .done, 08:45Z — xem §13); T2-249 CHƯA
   nộp LIMITS lúc T7 nộp cờ — T2-249 phán FINAL (m) #207/#208 sau, T7 chỉ giao số thô +
   tính RỖNG.

## §13. Ghi chú + nguồn

- Nguồn: §14.2-248 parent (agg 109.300 B / `a1ce72bd`, 381 dòng, đợt sạch #31,
  parent-248 = 31); GAP §176 (T01-249 append 08:42Z); agg-247 ổn định 67.431 B /
  `3014ee52`, 426 dòng; GAP 1.912.569 B / `9fa56c74`.
- Số liệu đợt 249 chờ T10-249 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- **Đối chiếu T01:** T01-249 LIMITS (32.976 B + .done, nộp ~08:44Z) KHỚP T7 từng số:
  btime #208 1796629185 = 07:39:45Z, boot_id `2f550321-…`, survey #208 12/12, reboot
  #207→#208 lần 27, #207 sống 8.006 s; T01-249 đính chính tiền đề brief ("#207 chỉ 5/12"
  là SAI — 5/12 là số của #206, gán nhầm cho #207; #207 đã survey 12/12 trong đợt 248
  + đã cộng vào marker 137 ở (g)-248 — KHÔNG cộng lại); marker đề xuất 137 → 138
  (chỉ +#208); cell #208 TRẦN lúc đo (lib 0/6, GST vắng, cache 0, replay chưa chạy
  lúc boot+~61m — T8-249 lưu ý khi chạy O8/harness); 4 daemon pid T9-248 đã chết cùng
  reboot (T9-249 KHÔNG cần kill lại); GAP §176 đã append 08:42Z theo §14.2-248 bản
  parent thật. T56-249 chưa nộp cờ lúc T01-249 nộp nên đối chiếu marker với T56 chưa
  thực hiện được — parent quyết ở §14.2-249.
- **Đối chiếu T2:** (m) #206 thô của T7 (53,663/53,737/53,775 ms) KHỚP §14.2-248 (m) của
  parent TỪNG SỐ (neo adopted); T2-249 chưa công bố số (m) của mình lúc T7 nộp cờ
  (không có LIMITS T2-249) — đối chiếu đầy đủ đợi T2-249 nộp; T2-249 phán FINAL #207/#208
  (cả hai RỖNG theo T7).
- T7 nộp cờ lúc ~09:26Z 07/12 (trong hạn nộp sớm ~10:35Z; chậm hơn thường lệ do CHỜ
  1 cửa DECODE ~40 phút + đọc lại events sau khi dispatch xuất hiện muộn).
- File đổi: `docs/PHASE9_ROUND249_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round249-t7/appendix249.py` + `appendix249.txt` (173 check, 0 FAIL).
  Paths: `phase9-round249-t7.txt` (2 entry). KHÔNG PUSH.
