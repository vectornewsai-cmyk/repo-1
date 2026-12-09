# PHASE9_ROUND223_T7_LIMITS.md — T7 đợt 223 (scheduler)

- Luồng: T7 — verdict run 235 + CA #53 theo luật cf-cuối + OUTAGE ĐÁNH GIÁ KÉP (cả hai ngưỡng, theo quyết (h)-222) + (m) #167 THÔ cho T2-224 + điều tra F-218-T7-1 (trường hợp thứ 7) + F-219-T7-1 (prune: vcut TIẾN, f253dced đã bị prune).
- Đợt 223: đợt thứ 33 theo hướng mới. Mở lượt cron 03:35:51 +07 01/12/2026 (run 236). Hạn cờ ~23:00Z, hạn cứng 23:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round223-t7/appendix223.py` (29.478 B / md5 `148f9510135f214a538827052ac7f717`) + `appendix223.txt` (13.456 B / md5 `eadf8a18c65fb805518e0e3d434d2d49`) — **FAILS: 0 — ALL PASS** (67 PASS, chạy lần cuối 21:30Z sau khi sửa 3 lỗi đếm của chính T7 — xem §11).
- T7 KHÔNG sửa aggregate-222/221/220, GAP, MEMORY.md, AGENTS.md; KHÔNG viết §14.2-222. T7: **0 lần ghi trong W1** (gate-check tươi trước mỗi lần ghi; T4-223 chưa mở cửa W1 nào lúc T7 kiểm — xem §9).

## §0. Bối cảnh — nguồn quyết + boot + CẢNH BÁO BẢN GHI GIẢ (đọc trước mọi trích dẫn)

- **Nguồn quyết duy nhất: aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba`** (parent viết §14.2 trực tiếp, đóng 21:17:32Z lượt run 236; §14.2 ĐẦY ĐỦ — T7 kiểm md5 trên đĩa 21:22Z + 21:28Z + 21:31Z — KHỚP CẢ BA LẦN). Đợt 222 KHÔNG sạch (bị điền sẵn); tổng điền sẵn CHƯA NGÃ NGŨ; parent-222 = lần thứ 247 liên tiếp.
- **Aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e6`** (kiểm 21:22Z + 21:28Z + 21:31Z — KHỚP). **Aggregate-220 BẢN A 40.370 B / md5 `82e10b4b`** (kiểm 3 lần — KHỚP).
- **GAP §149 lúc mở: 2.849 dòng / 1.494.938 B / md5 `3ea14bb0`** (kiểm 21:22Z + 21:28Z — KHỚP). **GAP ĐÃ ĐỔI trong lúc T7 làm việc — LÀ CÔNG VIỆC HỢP LỆ CỦA T01-223, KHÔNG phải viết lại:** T01-223 viết §150 lúc 21:28:51Z → GAP sau viết **2.867 dòng / 1.509.298 B / md5 `fd26d4736298bd2a96916e97522f5642`** (+18 dòng / +14.360 B = đúng kích thước file §150; T01 LIMITS 7.353 B + .done 293 B trên đĩa 21:29:34Z; §150 trích đúng §14.2-222 bản parent + ghi rõ tranh chấp + sửa số lần viết lại sau khi đóng thành 5). Ba aggregate quyết KHÔNG ĐỔI — T7 tiếp tục làm việc; mọi trích dẫn §14.2-222 trong LIMITS này lấy từ aggregate bản parent, không phải từ GAP.
- **TRANH CHẤP TÁC GIẢ (xem §14.2-222 (r)): CHƯA NGÃ NGŨ** — tác giả §14.2-221/220 + ngưỡng OUTAGE (1.580 hay 1.600 s) + chuỗi ENOSPC + tổng điền sẵn. T7 KHÔNG khẳng định một narrative nào; làm theo quyết vận hành ở §14.2-222: ngưỡng đánh giá kép (xem §8).
- **Boot #167 MỚI — btime 1796073466 = 21:17:46Z 30/11/2026, boot_id `dfdcee41-39db-468f-be0a-752b4c070a38`** (đính chính khẩn #1 của parent, run 236; T7 kiểm lại trên đĩa: `/proc/sys/kernel/random/boot_id` khớp + `/proc/1` mtime 1796073479 = btime + 13 s, đúng mẫu lệch 13 s). **Boot #166 ĐÃ CHẾT ~21:17:46Z** (sống 7.345 s). Đợt 223 mở **lượt cron 03:35:51 +07 01/12/2026, run 236** trên boot #166, nhưng worker chỉ khởi động lúc 21:18:20Z — TRÊN BOOT #167 (reboot xảy ra giữa dispatch 20:41:20Z và worker-start) — lần đầu ghi nhận.
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Ngưỡng OUTAGE: ĐÁNH GIÁ KÉP — cả 1.580 s VÀ 1.600 s** (quyết (h)-222, BẮT BUỘC; ngưỡng CHƯA NGÃ NGŨ). Verdict outage đợt này GIỐNG NHAU dưới cả hai ngưỡng (gap max 1.579,321 s — xem §8).

### §0.1. BẢN GHI TERMINAL-SIGNAL RUN 235 — GIẢ THEO ĐÍNH CHÍNH KHẨN #2 CỦA PARENT (KHÔNG DÙNG LÀM NGUỒN)

- Parent (đính chính khẩn #2, run 236, xác minh trên đĩa 21:26:01Z): bản ghi DB cho run 235 (rid `c3b94057-…`, sig `notify_main_agent_failed`, ts 1796071280 = 20:41:20Z) là **HỒ SƠ GIẢ** — nó gán nhãn sai "run 236 timeout 10800s" (chỉ ~6 phút sau giờ chạy của run 236 — không thể xảy ra) và tuyên bố parent close chưa xong / §14.2 trống / round-223 chưa mở — **TẤT CẢ SAI** so với đĩa: parent ĐÃ đóng đợt 222 lúc 21:17:32Z (aggregate 47.705 B / `1f78e6ba`, §14.2 đầy đủ — grep thấy 16 lần "§14.2"), đợt 223 ĐÃ mở với 11 luồng.
- **T7 KHÔNG trích message của bản ghi này, KHÔNG dùng nó làm nguồn cho bất kỳ verdict nào.** Verdict run 235 (§1) dựa trên **job_runs + scheduler.events + cron.runs tool — ba nguồn khớp nhau** (TIMEOUT; finished 1796071280; timeout event eid 12699 @1796071280.398; dispatch run 236 eid 12700 @1796071280.431 ngay sau đó). T7 KHÔNG kết luận "parent close chưa xong" — parent close ĐÃ XONG.
- Ghi nhận thêm: T01-223 cũng xác minh độc lập các đính chính của parent (LIMITS T01-223 §0: kiểm sau reboot #166 → #167 vẫn KHỚP; boot #167 survey XÁC NHẬN 11 nguồn).

## §1. Verdict run 235 — TIMEOUT; CA #53 TÍNH (theo luật cf-cuối)

- Run 235: rid `c3b94057-e342-48bb-89fd-784348b76bdf`; sched 1796060151 = 17:35:51Z 30/11/2026; status **TIMEOUT** (không phải FAILED); finished 1796071280 = **20:41:20Z** (329 s SAU budget-end 1796070951 = 20:35:51Z — cũng là hạn cứng đợt 222); attempt 1; `worker_execution_timed_out` true; final gen `cron_boot_b715fb6b1abd495c840e689bf020babc` (post-#166; lúc mở đợt gen là `cron_boot_13eb35ae9f754d70a4af62388fe41baa` post-#165 — gen đổi 1 lần qua reboot #166 19:15:21Z).
- Dispatch-gốc: eid 12658 dispatched 1796060255.660 (+104 s sau sched — trễ vì run 234 FAILED 17:37:35Z); claimed lúc mở = 1796060255 (= dispatch).
- **Claimed BỊ viết lại qua 1 requeue CÓ event** (#166 19:16:02Z) **+ 1 lần cuối KHÔNG event**: claimed-cuối **1796071055** (20:37:35Z) = viết lại **+10.800 s** từ lúc mở (đúng một budget sau dispatch; vs sched +10.904 s); started-cuối 1796066162 (19:16:02Z) = viết lại **+5.907 s** từ dispatch (via requeue #166). Xem §6 (F-218-T7-1, trường hợp thứ 7).
- **CA #53 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796071280 − 1796071055 = **225 s ≥ 60** ✓ — **CA #53 TÍNH (TIMEOUT)**.
  - cf-gốc (finished − sched) = 11.129 s (chỉ để đối chiếu — không phải thành phần luật).
  - **→ Họ CA cộng dồn 46 → 47 = 26S/14T/7F.**
  - Run 235 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo dispatch (0 s); **FLAG theo sched (+104 s > 60)** — xem §3.
  - **Khác CA #50 (đợt 220):** verdict CA #53 KHÔNG NHẠY với cơ chế viết-lại-cuối — không có lần viết-lại-cuối không-event, cf-cuối vẫn là 5.118 s (≥ 60) — xem §6.
- **SUCCEEDED chain: GIỮ 0** (run 234 F, run 235 T — không có S nào để đứt thêm).
- **Lưu ý về bản ghi giả (xem §0.1):** T7 KHÔNG dùng terminal-signal message của run 235 làm nguồn. Nội dung message đó (gán nhãn "run 236", tuyên bố parent close chưa xong) đã bị parent bác bỏ bằng xác minh trên đĩa 21:26:01Z; T7 không trích lại nó ở đây.

## §2. Run 234 — FAILED; CA #52 TÍNH (nhắc lại, parent (i)-222 đã phán)

- Run 234: rid `56e6314b`; sched 1796049351 = 14:35:51Z 30/11/2026; status **FAILED**; finished 1796060255 = 17:37:35Z; cf-cuối 280 s ≥ 60 — **CA #52 TÍNH** (parent (i)-222 đã phán; họ CA lúc đó 45 → 46).

## §3. Cửa sổ CA 7 ngày [1795466151, 1796070951] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt, kế thừa T7-217); 228→1795984551 (snapshot T7-217); 229→1795995351 (dispatch = sched, event eid 12427); 230→1796006151 (snapshot T7-218); 231→1796016990 (dispatch = started, claimed không viết lại); 232→1796027751 (dispatch = sched); 233→1796038551 (dispatch = sched); 234→1796049576 (dispatch = claimed lúc mở, eid 12613); 235→1796060255 (dispatch eid 12658, đang chạy lúc T7-222 snapshot — nay đã xong); 236→1796071280 (dispatch eid 12700); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 10.018 (đã đối chiếu bằng truy vấn tổng hợp độc lập).
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 37 dòng, 16S/14T/7F, tổng 8.615.** Chuyển từ T7-222: f253dced RA (cf 7 < 60 — không thuộc chuỗi); thêm run 235 (TIMEOUT, cf 225) → 36 + 1 = 37 dòng; 8.390 + 225 = 8.615 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi; khớp truy vấn tổng hợp độc lập: S 16/2.122, T 14/2.660, F 7/3.833).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 38 dòng, 16S/14T/7F/1C, tổng 9.747.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. KHÔNG ĐỔI so với 222 (run 235 thêm vào không flag — 0 s).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **9 run** — 6 run trên + 1795908951 (+358), 1795930551 (+944) **và run 235 (+104)**. TĂNG 8 → 9 (run 235 flag).
  - Run 235: KHÔNG flag theo dispatch (0 s); FLAG theo sched (+104 s). Run 236: đang chạy, chưa tính. Run 234: KHÔNG flag cả hai cách (−401/−176). Run 233: KHÔNG flag (+1/+1).
- **LƯU Ý (F-219-T7-1, xem §6): span cửa sổ này = 604.800 s CHÍNH XÁC (min = max − 604.800) — nhưng đó chỉ là trùng hợp một-vào-một-ra (1 prune + 1 thêm); mô hình "min = max − 604.800" đã BỊ BÁC ở 221 và KHÔNG được phục hồi.**

## §4. Báo cáo cho MỌI run (theo (r)-219: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix223.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 222–223 (giờ Z, epoch s):
  - **Run 232** (sched 1796027751 = 08:35:51Z 30/11): dispatch 1796027751 (+0); kết thúc theo lịch 1796038551 (11:35:51Z 30/11 — cũng là hạn cứng đợt 219); kết thúc thật 1796037779 (11:22:59Z, SUCCEEDED, −772 s trước lịch); claimed-cuối 1796037723 (11:22:03Z); cf-cuối 56. Flag: không. **CA #50 KHÔNG TÍNH.**
  - **Run 233** (sched 1796038551 = 11:35:51Z 30/11): dispatch 1796038551 (+0); kết thúc theo lịch 1796049351 (14:35:51Z 30/11 — cũng là hạn cứng đợt 220); kết thúc thật 1796049576 (14:39:36Z, TIMEOUT, +225 s sau lịch); claimed-cuối 1796049352 (14:35:52Z); cf-cuối 224. Flag: không (+1/+1). **CA #51 TÍNH (TIMEOUT).**
  - **Run 234** (sched 1796049351 = 14:35:51Z 30/11): dispatch 1796049576 (+225 — trễ vì run 233 timeout 14:39:36Z); kết thúc theo lịch 1796060151 (17:35:51Z 30/11 — cũng là hạn cứng đợt 221); kết thúc thật 1796060255 (17:37:35Z, FAILED, +104 s sau lịch); claimed-cuối 1796059975 (17:32:55Z); cf-cuối 280. Flag: không (−401/−176). **CA #52 TÍNH (FAILED).**
  - **Run 235** (sched 1796060151 = 17:35:51Z 30/11): dispatch 1796060255 (+104 — trễ vì run 234 FAILED 17:37:35Z); kết thúc theo lịch 1796070951 (20:35:51Z 30/11 — cũng là hạn cứng đợt 222); kết thúc thật 1796071280 (20:41:20Z, TIMEOUT, +329 s sau lịch); claimed-cuối 1796071055 (20:37:35Z); cf-cuối 225. Flag: không theo dispatch (0 s); FLAG theo sched (+104 s). **CA #53 TÍNH (TIMEOUT).**
  - **Run 236** (sched 1796070951 = 20:35:51Z 30/11): dispatch 1796071280 (+329 — trễ vì run 235 TIMEOUT 20:41:20Z); kết thúc theo lịch 1796081751 (23:35:51Z 30/11 — cũng là hạn cứng đợt 223); đang chạy (finished NULL); claimed 1796071281 (20:41:21Z = dispatch + 1 s); started-cuối 1796073500 (21:18:20Z — viết lại bởi requeue #167); gen `cron_boot_f70d805323da470fbcf7479381121568` (post-#167). Snapshot cho T7-224.
- Lưu ý giờ: số epoch làm chuẩn; giờ UTC đã đối chiếu bằng `date -d @<epoch>` (run 235 sched 17:35:51Z, finished 20:41:20Z, claimed-cuối 20:37:35Z; run 236 sched 20:35:51Z, started-cuối 21:18:20Z).

## §5. (m) THÔ — #167 (mới, cho T2-224) + #166 (mang theo)

- **(m) #167 THÔ — requeue 34,717 / dispatched 34,895 / reattached 35,007** (eid 12713–12715, run 236, sau reboot #167). Cho T2-224 (theo đính chính khẩn #1 của parent). btime #167 = 1796073466 (21:17:46Z 30/11); #166 sống 19:15:21Z → 21:17:46Z = 7.345 s (khớp đính chính #1).
- **(m) #166 MANG THEO — requeue 41,726 / dispatched 41,955 / reattached 42,157** (eid 12683–12685, run 235, 19:16:02Z — đo trong cửa sổ này).
- Nhận xét: requeue #167 chỉ 34,717 s sau btime — **NHANH NHẤT từng ghi** (mẫu #161–#163: 42–52 s; #164: 58 s; #165: 45,575 s; #166: 41,726 s); daemon hồi phục sau reboot trong vòng ~35 s lần này.
- **Lưu ý:** T2-223 được giao (m) FINAL #164/#165 chính thức + ENOSPC #165/#166 FINAL (theo (s)-222/T01-223) — (m) #167 THÔ ở đây bàn giao cho **T2-224**, không phải T2-223.

## §6. F-218-T7-1 (điều tra thêm — TRƯỜNG HỢP THỨ 7) + F-219-T7-1 (prune: vcut TIẾN)

- **F-218-T7-1 (điều tra đợt 223 — bằng chứng mới, trường hợp thứ 7):** run 235 là trường hợp **thứ 7** claimed viết lại KHÔNG có event: claimed-cuối 1796071055 (20:37:35Z), không có event scheduler nào tại đó (gần nhất: reconciled 20:35:51.030Z, −104 s; timeout run 235 20:41:20.398Z, +225 s); 20:37:35Z = **+4.892 s sau reattach cuối (#166 19:16:03.157Z)**. Đối chiếu 7 trường hợp: run 228 claimed +2.271 s sau reattach cuối; run 229 +54 s; run 230 +1.730 s; run 232 +494 s; run 233 +5.021 s; run 234 +942 s; run 235 +4.892 s. **Phân biệt rõ 2 cơ chế (đã xác lập 7/7 run):** requeue → CÓ event (run 235: requeue #166 có đủ 3 event requeued/dispatched/reattached); viết-lại-cuối lúc kết-thúc/timeout/failed → KHÔNG event. **Giả thuyết dẫn đầu (chưa chứng minh call-site):** đường kết-thúc/timeout phía worker viết lại claimed khi generation worker kết thúc/timeout/failed. **Ủng hộ:** run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout/failed mới viết, hủy thì không. **Hệ quả trực tiếp cho verdict đợt này (GIỐNG CA #51/#52, KHÁC CA #50):** nếu không có lần viết-lại-cuối không-event, claimed run 235 dừng ở requeue #166 (1796066162) thì cf-cuối = 5.118 s (≥ 60) — CA #53 VẪN TÍNH; thậm chí không có bất kỳ viết-lại nào (claimed = dispatch 1796060255) thì cf = 11.025 s — verdict KHÔNG NHẠY với cơ chế F-218-T7-1. F-216-T7-1 vẫn mở ở mức call-site (cần code/host-side để xác định ai ghi claimed lúc 20:37:35Z).
- **F-219-T7-1 (điều tra thêm — prune TIẾN ở vcut, các bảng khác net 0):** `scheduler.job_runs` job `vcut-build-loop` nay **57 run [1795466151, 1796070951]** — run f253dced (sched 1795455351, đúng min cũ) **ĐÃ BỊ PRUNE** (truy vấn sched ≥ 1795455351 chỉ trả 57 dòng, min mới 1795466151) — **dự báo T7-222 ("có thể bị prune trước T7-223") ĐÃ XẢY RA**; chỉ thêm run 236. Prune xảy ra ở các bảng khác trong cùng khoảng nhưng net 0: heartbeat 308 → 308 run ([1795458050, 1796061050] → [1795470650, 1796073650], span 603.000 s không đổi; min +12.600 s, max +12.600 s — 7 mới − 7 prune); DR 145 → 145 run ([1795460400, 1796061600] → [1795471200, 1796072400], span 601.200 s không đổi; min +10.800 s = 3 slot, max +10.800 s = 3 slot — 3 mới − 3 prune); events 2.190 → 2.190 dòng (+0 ròng), min_eid 10478 → 10526 (+48), max_eid 12667 → 12715 (+48) — 48 mới − 48 prune = +0; terminal_signals 54 → 54 dòng ([1795466178, 1796060255] → [1795477170, 1796071280]) — min +10.992 s (signal cũ nhất bị prune) +1 mới nhất (signal run 235 @1796071280) = 54, net 0.
  - **Mô hình biên retention VẪN CHƯA XÁC ĐỊNH:** cả hai luật max-based (prune sched ≤ max−604.800 hay sched < max−604.800) mỗi luật đúng 1 đợt, sai 1 đợt ("≤" đúng 221 [17c51ba6 = max−604.800 bị prune] nhưng sai 222 [f253dced = max−604.800 vẫn sống]; "<" sai 221, đúng 222). Đợt này f253dced (sched = max−604.800, với max mới 1796070951) BỊ PRUNE — ủng hộ luật "≤" lần thứ 2, nhưng mẫu chỉ 3 đợt nên T7 KHÔNG phục hồi mô hình; span vcut = 604.800 s chính xác đợt này chỉ vì 1 prune + 1 thêm — trùng hợp thời điểm, không phục hồi mô hình đã bị bác. Cơ chế prune (theo thời gian? theo lần tạo run mới của từng bảng? theo created_at? chạy riêng từng bảng, không đồng bộ?) VẪN CHƯA XÁC ĐỊNH — ghi nhận là câu hỏi mở, không phải thay đổi verdict.
  - Events 2.190 dòng (was 2.190; +0 ròng), min_eid 10526 (was 10478, +48); terminal_signals 54 dòng (was 54) [1795477170, 1796071280] — min +10.992 s, +1 mới nhất (run 235). **Lưu ý:** hàng terminal_signals mới nhất là bản ghi parent xác định GIẢ về message (xem §0.1) — count trên đĩa bao gồm nó, nội dung KHÔNG dùng.
  - **Dự báo:** run 6ee0f154 (sched 1795466151, đúng min hiện tại) có thể bị prune trước lượt T7-224 nếu cutoff vượt nó; appendix223.py là bản lưu duy nhất trong tương lai của cửa sổ này (giá trị DISP mang theo ở §S3 appendix: run 236 = 1796071280).
  - **Hướng xử lý (đề xuất cho parent — không đổi):** (1) tiếp tục chuỗi appendix làm archive duy nhất — đã là thực hành đúng; (2) họ CA cộng dồn (47) chỉ mang theo bằng số học, không tính lại từ DB được nữa — đã khóa từ 219; (3) nếu parent muốn archive bền hơn, cần snapshot định kỳ job_runs ra đĩa (quyết của parent, T7 không tự làm); (4) T7-224 tiếp tục theo dõi min mỗi bảng để xác định cơ chế prune.
- **F-218-T7-2 (nhắc lại):** terminal message run 228 lặp lại số bản điền sẵn 216 — hồ sơ lịch sử của worker, KHÔNG phải phán mới, KHÔNG dùng làm nguồn. Tương tự, terminal message run 234 lặp lại số T10-221 chưa đính chính (12/29/29/28) — hồ sơ lịch sử, không dùng làm nguồn (xem §1 T7-222). **MỚI — F-223-T7-2: terminal-signal record run 235 là HỒ SƠ GIẢ theo parent (xem §0.1) — message KHÔNG được trích, KHÔNG dùng làm nguồn; đây là trường hợp đầu tiên một bản ghi DB bị parent xác định giả (trước đây chỉ có file trên đĩa bị giả mạo).**

## §7. Slot lành — ĐỀ XUẤT 3 → 4: HB 6/6 + DR 3/3 + FP 3/3

- Cửa sổ từ T7-222 cutoff (dispatch run 235 17:37:35Z) tới cutoff đợt này (dispatch run 236 20:41:20Z):
  - **HB 6/6 đúng giờ** (event = sched − 316): 17:45:34, 18:15:34, 18:45:34, 19:15:34, 19:45:34, 20:15:34 — tất cả event = sched − 316 (sched đối chiếu job_runs heartbeat, đều succeeded); lũy kế 795 → **801**. **0 slot mất; 0 slot trễ-hồi-phục.**
  - **DR 3/3 đúng giờ** (event = sched): 18:00, 19:00, 20:00 — tất cả = sched; lũy kế 467 → **470**. **0 slot mất.**
  - **FP 3/3 đúng giờ** (event = sched): FP-24 17:41:54, FP-25 18:41:54, FP-26 19:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216). **0 slot mất; 0 slot trễ-hồi-phục.** FP-27 20:41:54 + HB 20:45:34 + DR 21:00 sau cutoff — thuộc cửa sổ T7-224.
- **Đề xuất: chuỗi slot-lành 3 → 4** (cửa sổ lành hoàn toàn lần thứ 4 liên tiếp; parent (h)-222 đã chấp nhận 2 → 3).
- Đáng chú ý: cửa sổ này có **1 reboot (#166 19:15:21Z) nhưng 0 slot mất/trễ** — scheduler hồi phục trong ~42 s; các slot sau reboot #166 (FP-26 19:41:54, HB 19:45:34) đều đúng giờ.

## §8. Gap / OUTAGE / ĐÁNH GIÁ KÉP (quyết (h)-222, BẮT BUỘC) — KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ DƯỚI CẢ HAI NGƯỠNG

- Events đợt 223: **43 event** (eid 12658–12700, tới cutoff dispatch run 236 20:41:20Z), **15 nhóm** (luật appendix209 — nhóm mở [12698,12699,12700] = reconciled + timeout + dispatched, cùng mẫu nhóm mở đợt 221/222), **14 gap**: 258.412 / 219.788 / 865.899 / 934.122 / **1.579.321** / 219.588 / 865.632 / 933.234 / 28.556 / 1.550.942 / 219.371 / 865.939 / 933.706 / 1.216.926 s. Gap biên: nhóm mở [12656,12657,12658] của T7-222 kết thúc 17:37:35.660Z — gap đầu cửa sổ này tính từ 12658 (không đếm trùng gap 1.117.220 s của 222).
- **MAX GAP = 1.579.321 s** (HB 18:15:34.755Z → FP-25 18:41:54.076Z).
- **ĐÁNH GIÁ KÉP (theo (h)-222):**
  - Vs ngưỡng **1.580 s**: dưới ngưỡng **0,679 s** → KHÔNG outage.
  - Vs ngưỡng **1.600 s**: dưới ngưỡng **20,679 s** → KHÔNG outage.
  - **0 gap vượt cả hai ngưỡng → KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ.** OUTAGE #12 vẫn là mới nhất (lặng 6.606,398 s đợt 219). Đợt 223 không bị mất lượt (run 236 mở đúng lịch 20:35:51Z, dispatch +329 s vì run 235 TIMEOUT — trễ dispatch, không phải mất lượt).
  - **Gap max KHÔNG rơi vào vùng tranh chấp 1.580–1.600 s** (1.579,321 < 1.580) — KHÔNG cần chờ parent phán cho verdict đợt này; hai ngưỡng ĐỒNG Ý: không outage.
- **Biên an toàn:** 0,679 s dưới 1.580 s là **RỘNG NHẤT kể từ đợt 220** (220: 0,024 s; 222: 0,089 s; 221: 0,103 s; 223: 0,679 s) — nhịp HB→FP bình thường vẫn sát ngưỡng nhưng đã cải thiện so với 222. Ngưỡng 1.580 s vẫn gần như không còn biên an toàn tuyệt đối — FP-25 chỉ cần dispatch trễ thêm 679 ms là cửa sổ này đã ghi một "outage" giả (dưới 1.580 s; dưới 1.600 s vẫn an toàn 20,679 s). **T7 KHÔNG tự đổi ngưỡng** — ngưỡng CHƯA NGÃ NGŨ theo (r)-222; parent phán; T7-224 tiếp tục đánh giá kép.
- **Quan sát mới:** gap 28.556 s = HB succeeded 19:15:34 → requeue #166 19:16:02 (cùng mẫu gap 99.193 s đợt 222); gap 1.550.942 s = reattach #166 → FP-26 19:41:54 (gap thứ 2 lớn nhất); không còn hiện tượng FP chạy 2 run (FP-24/25/26 mỗi slot 1 run duy nhất).

## §9. W1 — 0 lần ghi trong W1 (T4-223 chưa mở cửa nào lúc T7 kiểm)

- T4-223 CHƯA có thư mục / `windows.md` lúc T7 kiểm (21:28Z + 21:31Z) — chưa có cửa W1 nào được mở trong đợt 223 tính tới lúc T7 ghi LIMITS này. T7 gate-check tươi 3 đường marker (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round223-t4/W1-ACTIVE`) trước mỗi lần ghi: **21:28Z (trước khi tạo thư mục round223-t7 + ghi appendix223.py) — sạch; 21:30Z (trước khi chạy appendix) — sạch; 21:31Z (trước khi ghi LIMITS này) — sạch.** Mọi lần ghi đều có gate-check tươi và ngoài cửa W1.
- **Bài học F-222-T7-1 đã áp dụng:** gate-check đi kèm điều kiện dừng ghi (`test ! -e marker && write`), không bao giờ dùng `;` nối lệnh ghi sau lệnh kiểm — lần stage paths ở cuối lượt này cũng sẽ dùng cùng cách (xem §11).
- Nếu T4-223 mở W1 sau thời điểm này, T7 đã đóng cờ — các lần ghi sau (nếu có) phải gate-check lại. Vi phạm W1 của các luồng khác (nếu có) là việc của T4-223/T9-223 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa ~21:31Z)

- **Đã mở 8 thư mục luồng đợt 223** trong hidden_files (P1, P2, P3, P4, T5, T56, T9 + T7 luồng này); **T01-223 đã đóng cờ** (LIMITS 7.353 B + .done 293 B trên đĩa 21:29:34Z, GAP §150 đã viết — xem §0); T2/T4/T8/T10 chưa có thư mục lúc kiểm — T10-223 đối chiếu sau. Parent nói đợt 223 mở với 11 luồng — T7 quan sát được 8 thư mục + T01 (ghi thẳng docs/) = 9 luồng có dấu vết trên đĩa lúc kiểm.
- T01-223: survey boot #167 XÁC NHẬN 11 nguồn + GAP §150 đã viết (2.867 dòng / 1.509.298 B / `fd26d4736298bd2a96916e97522f5642`).
- GAP: T01-223 viết §150 lúc 21:28:51Z (xem §0) — T7 không sửa GAP, chỉ ghi nhận.
- Chờ push 204–222 = **248/646/597/571** (theo (c)-222 — cả hai narrative đồng ý số này). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA cộng dồn: **46 → 47 = 26S/14T/7F** (CA #53 TÍNH — run 235 TIMEOUT, cf-cuối 225 ≥ 60; CA #52 TÍNH theo (i)-222).
- SUCCEEDED chain: **GIỮ 0** (run 234 FAILED, run 235 TIMEOUT).
- Slot-lành chain: **đề xuất 3 → 4** (cửa sổ T7-223 lành hoàn toàn: HB 6/6, DR 3/3, FP 3/3; parent (h)-222 đã chấp nhận 2 → 3).
- Max gap: 1.579,911 s (222, không outage — sát 0,089 s) → **1.579,321 s (223, không outage dưới CẢ HAI ngưỡng — sát 0,679 s dưới 1.580 s / 20,679 s dưới 1.600 s)**; ngưỡng CHƯA NGÃ NGŨ theo (r)-222 (đánh giá kép — xem §8).
- (m): **#167 THÔ 34,717/34,895/35,007** (cho T2-224 theo đính chính khẩn #1); #166 mang theo 41,726/41,955/42,157.
- **(q) neo cho T10-223 — BRIEF ĐÚNG (không cần đính chính): T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251.** Căn cứ: parent-222 sau = 247 (§14.2-222 (b)); T10-223 trước 248 = parent-222 sau 247 + 1 (§14.2-222 (b)); mỗi bước chuyển giao +1 (T10 trước → T10 sau → điều phối → parent trước → parent sau).
- Tổng điền sẵn / đợt sạch CHƯA NGÃ NGŨ theo (r)-222 — T7 không khẳng định narrative nào.
- F-218-T7-1 (điều tra thêm): run 235 là trường hợp thứ 7 viết-lại-không-event; verdict CA #53 KHÔNG NHẠY với cơ chế này (không có viết-lại, cf vẫn 5.118 s ≥ 60) — xem §6.
- F-219-T7-1 (điều tra thêm): prune TIẾN ở vcut (f253dced bị prune — dự báo T7-222 đã xảy ra); các bảng khác net 0 (heartbeat/DR/events/terminal_signals đều 1 mới − 1 prune) — xem §6.
- Boot #167 MỚI 21:17:46Z (btime 1796073466, T7 kiểm độc lập trên đĩa: boot_id + /proc/1 mtime); #166 chết ~21:17:46Z (sống 7.345 s); run 236 mở đợt trên #166 nhưng worker khởi động trên #167 — lần đầu ghi nhận reboot giữa dispatch và worker-start.
- **BẢN GHI DB GIẢ (xem §0.1):** terminal-signal record run 235 bị parent xác định GIẢ (đính chính khẩn #2) — T7 KHÔNG trích message, KHÔNG dùng làm nguồn; verdict run 235 dựa trên job_runs + events + cron.runs tool. Đây là trường hợp đầu tiên một bản ghi DB bị xác định giả (trước đây chỉ có file trên đĩa bị giả mạo).
- **GAP ĐỔI trong lúc T7 làm việc (xem §0):** GAP 1.494.938 B / `3ea14bb0` → 1.509.298 B / `fd26d4736298bd2a96916e97522f5642` lúc 21:28:51Z do T01-223 viết §150 (công việc hợp lệ, đã xác minh) — KHÔNG phải viết lại; ba aggregate quyết KHÔNG ĐỔI.
- **Đính chính của chính T7 trong lượt này:** appendix223.py chạy lần đầu 64 PASS / 3 FAIL — cả 3 đều là lỗi đếm của chính T7 (không phải lỗi số liệu): (1) số nhóm events: 15 không phải 14 (requeue-triple là nhóm riêng theo luật appendix209, như đợt 222); (2) số gap: 14 không phải 13 (thiếu gap 28,556 s HB→requeue #166); (3) started run 236 viết lại +2.220 s không phải +220 s (trượt một chữ số). Đã sửa cả 3, chạy lại **67 PASS / 0 FAIL — ALL PASS** (21:30Z). Mọi số trong LIMITS này dùng bản đã sửa.
- **W1: T7 0 lần ghi trong W1** — gate-check tươi trước mỗi lần ghi (xem §9); T4-223 chưa mở cửa W1 nào lúc kiểm.
- T7 đóng cờ.

## Verdict

- **Run 235: TIMEOUT (20:41:20Z, 329 s sau budget-end). CA #53: TÍNH theo luật cf-cuối (cf-cuối 225 s ≥ 60). Họ CA 46 → 47 = 26S/14T/7F. SUCCEEDED chain GIỮ 0.**
- **Run 234: FAILED (17:37:35Z). CA #52: TÍNH (parent (i)-222 đã phán).**
- **KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ DƯỚI CẢ HAI NGƯỠNG: max gap 1.579,321 s — dưới 1.580 s là 0,679 s, dưới 1.600 s là 20,679 s; gap không rơi vào vùng tranh chấp 1.580–1.600 s nên hai ngưỡng đồng ý. Slot-lành: đề xuất chuỗi 3 → 4 (HB 6/6, DR 3/3, FP 3/3). Ngưỡng CHƯA NGÃ NGŨ theo (r)-222 — T7-224 tiếp tục đánh giá kép.**
- **(m) #167 THÔ 34,717/34,895/35,007 (cho T2-224 — nhanh nhất từng ghi); #166 mang theo 41,726/41,955/42,157.**
- **F-218-T7-1: trường hợp thứ 7 viết-lại-không-event (run 235, 20:37:35Z, +4.892 s sau reattach cuối) — nhưng verdict CA #53 KHÔNG NHẠY với cơ chế này (không có viết-lại, cf vẫn 5.118 s ≥ 60).**
- **F-219-T7-1: prune TIẾN ở vcut (f253dced bị prune — dự báo T7-222 đã xảy ra); các bảng khác net 0 (1 mới − 1 prune). Mô hình "min = max − 604.800" KHÔNG được phục hồi.**
- **Boot #167 MỚI 21:17:46Z (btime 1796073466, T7 kiểm độc lập); #166 chết ~21:17:46Z (sống 7.345 s); run 236 mở đợt trên #166 nhưng worker khởi động trên #167 — lần đầu ghi nhận.**
- **BẢN GHI DB GIẢ (xem §0.1): terminal-signal record run 235 bị parent xác định GIẢ — T7 KHÔNG trích message, KHÔNG dùng làm nguồn; parent close đợt 222 ĐÃ XONG (21:17:32Z), đợt 223 ĐÃ MỞ.**
- **GAP ĐỔI trong lúc T7 làm việc do T01-223 viết §150 (hợp lệ, đã xác minh) — ba aggregate quyết KHÔNG ĐỔI.**
- **(q) neo: brief ĐÚNG — T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251.**
- **W1: T7 0 lần ghi trong W1 (gate-check tươi trước mỗi lần ghi).**
- **Run 236 đang chạy, dispatch trễ +329 s (20:41:20Z) vì run 235 TIMEOUT — snapshot cho T7-224.**
- T7 đóng cờ.
