# PHASE9_ROUND221_T7_LIMITS.md — T7 đợt 221 (scheduler)

- Luồng: T7 — verdict run 233 + CA #51 theo luật cf-cuối + theo dõi OUTAGE #12 + điều tra F-218-T7-1 (trường hợp thứ 5) + F-219-T7-1 (prune tiến thêm 2 run) + (m) #163 THÔ bàn giao.
- Đợt 221: đợt thứ 31 theo hướng mới. Mở lượt cron 21:35:51 +07 30/11/2026 (run 234). Hạn cờ ~17:00Z, hạn cứng 17:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round221-t7/appendix221.py` (24.913 B / md5 `2927d926b6fc07f299dfe40dc499658b`) + `appendix221.txt` (10.970 B / md5 `df12f7b832c4a3909f0a40cd75ff6f39`) — **FAILS: 0 — ALL PASS** (61 PASS, chạy lần cuối 15:28:36Z).
- T7 KHÔNG sửa aggregate-220, GAP, MEMORY.md; KHÔNG viết §14.2-220. T7: 0 vi phạm W1 (mọi lần ghi đều có gate-check tươi; chưa có cửa W1 nào được T4-221 ghi nhận tới 15:29Z — xem §9; LIMITS này ghi ~15:30Z, kiểm sau ghi vẫn không có cửa W1).

## §0. Bối cảnh — nguồn quyết + boot

- **Nguồn quyết duy nhất: aggregate-220 `~/workspace/repo-1/docs/PHASE9_ROUND220_LIMITS.md` — 40.370 B, md5 `82e10b4b83ce67520082c4e96dee68c3`** (bản PARENT — parent viết §14.2 trực tiếp, lượt cron 21:35 +07 30/11; kiểm trên đĩa 14:57Z 30/11 — KHỚP). Đợt 220 KHÔNG phải đợt sạch (T8 mất cờ + 3 vi phạm nhẹ W1 + 1 vi phạm cờ DECODE + T56 đóng muộn); tổng điền sẵn 26; đợt sạch GIỮ 17; parent-220 = lần thứ 239 liên tiếp đếm khớp T10.
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Boot #163 — btime 1796044288 = 13:11:28Z 30/11/2026, boot_id `8219530e-4781-4feb-88f4-c27f9e887380`** (brief giao; T4-221 kiểm lại trên đĩa: khớp). **Boot #162 ĐÃ CHẾT ~13:11:28Z** (sống 7.101 s). Đợt 221 mở **lượt cron 21:35:51 +07 30/11/2026, run 234** trên boot #163.
- **Boot #164 MỚI trong lúc run 234 chạy — btime 1796051490 = 15:11:30Z, boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`** (T4-221 kiểm độc lập trên đĩa 15:20Z; ước lượng ban đầu của T7 từ `/proc/1` mtime là 1796051497, lệch +7 s — ĐÃ ĐÍNH CHÍNH theo T4-221, xem §6). #163 chết ~15:11:30Z (sống 7.202 s). T10-221 sẽ đóng sổ trên #164; yên #89 sẽ đo HOÀN TOÀN trên #164 (T4-221).

## §1. Verdict run 233 — TIMEOUT; CA #51 TÍNH (theo luật cf-cuối)

- Run 233: rid `cf2d626f-1710-40ac-845e-9c16b2759005`; sched 1796038551 = 11:35:51Z 30/11/2026; status **TIMEOUT** (không phải SUCCEEDED/FAILED); finished 1796049576 = **14:39:36Z** (225 s SAU budget-end 1796049351 = 14:35:51Z — cũng là hạn cứng đợt 220); attempt 1; `worker_execution_timed_out` true; final gen `cron_boot_decb267624f24772946bca4618bd5471` (post-#163; lúc mở đợt gen là `cron_boot_1b041d319de74ed6a20916fd49e733bf` post-#162 — gen đổi qua reboot #163).
- Dispatch-gốc: eid 12569 dispatched 1796038551.131 (+0 s); claimed-gốc = 1796038551 (snapshot T7-220, +0 s).
- **Claimed BỊ viết lại qua 1 requeue CÓ event** (#163 13:12:11Z) **+ 1 lần cuối KHÔNG event**: claimed-cuối **1796049352** (14:35:52Z = budget-end + 1 s) = viết lại **+10.801 s**; started-cuối 1796044331 = viết lại **+5.780 s** (requeue #163). Xem §6 (F-218-T7-1, trường hợp thứ 5).
- Terminal signal `notify_main_agent_failed`, ts 1796049575; message (463 ký tự, toàn văn trong DB): "Lượt cron 220 bị timeout (execution_timed_out, 10800s). Đợt lớn đã được T10-220 đóng với aggregate docs/PHASE9_ROUND220_LIMITS.md (31,479 B, md5 67d3d431976217c7f84e1d8ec2ff65f2) và §14.2 để trống 34 byte, 10/12 flag đóng (T8 missing, T56 đóng muộn sau aggregate 14:32Z). Kiểm đếm độc lập của parent chạy song song chưa có kết quả tại thời điểm timeout, nên số liệu 204–220 chưa được khóa. Không có push, không có release. Vòng lặp sẽ tiếp tục lượt 221 21:35 +07." — Lưu ý: "10/12 flag" là số lúc T10-220 đóng sổ; parent §14.2(c)-220 đã nhận bổ sung T56 → 11/12. Error_text: "Ran out of its 10800s time budget before finishing; steps it finished stand, the rest did not run."
- **CA #51 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796049576 − 1796049352 = **224 s ≥ 60** ✓ — **CA #51 TÍNH (TIMEOUT)**.
  - cf-gốc = 1796049576 − 1796038551 = 11.025 s (chỉ để đối chiếu — không phải thành phần luật).
  - **→ Họ CA cộng dồn 44 → 45 = 26S/13T/6F.**
  - Run 233 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo cả hai cách tính (+1 s / +1 s — xem §3).
  - **Khác CA #50 (đợt 220):** verdict CA #51 KHÔNG NHẠY với cơ chế viết-lại-cuối — không có lần viết-lại-cuối không-event, cf-cuối vẫn là 5.245 s (≥ 60) — xem §6.
- **SUCCEEDED chain: 1 → 0** (run 232 S, run 233 T — đứt).

## §2. Run 232 — SUCCEEDED; CA #50 KHÔNG TÍNH (nhắc lại, parent (j)-220 đã phán)

- Run 232: rid `5515853a`; sched 1796027751 = 08:35:51Z 30/11/2026; status **SUCCEEDED**; finished 1796037779 = 11:22:59Z (772 s TRƯỚC budget-end 11:35:51Z); cf-cuối 56 s < 60 — **CA #50 KHÔNG TÍNH** (parent (j)-220 đã phán; họ CA lúc đó GIỮ 44; chuỗi SUCCEEDED 0 → 1 lúc đó).

## §3. Cửa sổ CA 7 ngày [1795455351, 1796049351] — CHUỖI cf-cuối (luật verdict)

- 56 run, 55 đã xong, span 594.000 s. Bảng 56 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt, kế thừa T7-217); 228→1795984551 (snapshot T7-217); 229→1795995351 (dispatch = sched, event eid 12427); 230→1796006151 (snapshot T7-218); 231→1796016990 (dispatch = started, claimed không viết lại); 232→1796027751 (dispatch = sched); 233→1796038551 (dispatch = sched); 234→1796049351 (dispatch 1796049576, +225 s — xem §4); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 9.520.
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 35 dòng, 16S/13T/6F, tổng 8.110.** Chuyển từ T7-220: rớt run 1949f57a (cf 7) + run 17c51ba6 (cf 8) — cả hai dưới 60, không thuộc chuỗi; thêm run 233 (TIMEOUT, cf 224) → 34 + 1 = 35 dòng; 7.886 + 224 = 8.110 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 36 dòng, 16S/13T/6F/1C, tổng 9.242.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. KHÔNG ĐỔI so với 220 (2 run rớt ra không flag; run 233 thêm vào không flag).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **8 run** — 6 run trên + 1795908951 (+358) và 1795930551 (+944). KHÔNG ĐỔI.
  - Run 233: KHÔNG flag cả hai cách (+1/+1). Run 234: đang chạy, chưa tính. Run 230: KHÔNG flag (+32/+32). Run 231: KHÔNG flag (−10.800/−10.761).
- **LƯU Ý (F-219-T7-1, xem §6): cửa sổ này KHÔNG CÒN trùng khớp đúng biên retention của DB** (min_sched 1795455351 = max_sched − 604.800 + 10.800 — lệch đúng 1 slot 3h). Mô hình "min = max − 604.800" của T7-220 ĐÃ BỊ BÁC đợt này.

## §4. Báo cáo cho MỌI run (theo (r)-219: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 56 run trong cửa sổ nằm ở appendix221.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 220–221 (giờ Z, epoch s):
  - **Run 230** (sched 1796006151 = 02:35:51Z 30/11): dispatch 1796006151 (+0); kết thúc theo lịch 1796016951 (05:35:51Z); kết thúc thật 1796016989 (05:36:29Z, TIMEOUT, +38 s sau lịch); claimed-cuối 1796016983 (05:36:23Z); cf-cuối 6. Flag: không. **CA #49 KHÔNG TÍNH.**
  - **Run 231** (sched 1796016951 = 05:35:51Z 30/11): dispatch 1796016990 (+39); kết thúc theo lịch 1796027751 (08:35:51Z); kết thúc thật 1796018122 (05:55:22Z, CANCELLED, −2h40m29s trước lịch); claimed-cuối 1796016990 (= dispatch); cf-cuối 1.132. Flag: không. KHÔNG phải CA (đề xuất — chờ parent phán; (j)-220 bản parent không phán ngược).
  - **Run 232** (sched 1796027751 = 08:35:51Z 30/11): dispatch 1796027751 (+0); kết thúc theo lịch 1796038551 (11:35:51Z 30/11 — cũng là hạn cứng đợt 219); kết thúc thật 1796037779 (11:22:59Z, SUCCEEDED, −772 s trước lịch); claimed-cuối 1796037723 (11:22:03Z); cf-cuối 56. Flag: không. **CA #50 KHÔNG TÍNH.**
  - **Run 233** (sched 1796038551 = 11:35:51Z 30/11): dispatch 1796038551 (+0); kết thúc theo lịch 1796049351 (14:35:51Z 30/11 — cũng là hạn cứng đợt 220); kết thúc thật 1796049576 (14:39:36Z, TIMEOUT, +225 s sau lịch); claimed-cuối 1796049352 (14:35:52Z); cf-cuối 224. Flag: không (+1/+1). **CA #51 TÍNH (TIMEOUT).**
  - **Run 234** (sched 1796049351 = 14:35:51Z 30/11): dispatch 1796049576 (+225 — trễ vì run 233 timeout 14:39:36Z); kết thúc theo lịch 1796059951 (17:35:51Z 30/11 — cũng là hạn cứng đợt 221); đang chạy (finished NULL); claimed 1796049576 (+225); gen `cron_boot_decb267624f24772946bca4618bd5471` (post-#163). Snapshot cho T7-222.
- Lưu ý giờ: số epoch làm chuẩn; giờ UTC đã đối chiếu bằng `date -d @<epoch>` (run 233 sched 11:35:51Z, finished 14:39:36Z, claimed-cuối 14:35:52Z; run 234 sched 14:35:51Z, started 14:39:36Z).

## §5. (m) THÔ — #163 (mới)

- **(m) #163 THÔ — requeue 43,304 / dispatched 43,479 / reattached 43,797** (eid 12593–12595, run 233, sau reboot #163). Cho T2-222. btime #163 = 1796044288 (13:11:28Z 30/11); #163 sống 13:11:28Z → 15:11:30Z = 7.202 s (khớp T4-221).
- Nhận xét: requeue ~43 s sau btime (mẫu #161–#163: 42–52 s; #161: 51,607 s; #162: 42,116 s; #163: 43,304 s); daemon hồi phục sau reboot trong vòng ~1 phút khi nó còn sống.

## §6. F-218-T7-1 (điều tra thêm — TRƯỜNG HỢP THỨ 5) + F-219-T7-1 (prune tiến thêm 2 run)

- **F-218-T7-1 (điều tra đợt 221 — bằng chứng mới, trường hợp thứ 5):** run 233 là trường hợp **thứ 5** claimed viết lại KHÔNG có event: claimed-cuối 1796049352 (14:35:52Z = budget-end + 1 s), không có event scheduler nào tại đó (gần nhất: reconciled 14:35:51.068Z, −0,932 s + timeout run 233 14:39:36.176Z, +224,176 s); 14:35:52Z = **+5.021 s sau reattach cuối (#163 13:12:11.797Z)**. Đối chiếu 5 trường hợp: run 228 claimed +2.271 s sau reattach cuối; run 229 +54 s; run 230 +1.730 s sau reattach cuối; run 232 +494 s; run 233 +5.021 s. **Phân biệt rõ 2 cơ chế (đã xác lập 5/5 run):** requeue → CÓ event (run 233: requeue #163 có đủ 3 event requeued/dispatched/reattached); viết-lại-cuối lúc kết-thúc/timeout → KHÔNG event. **Giả thuyết dẫn đầu (chưa chứng minh call-site):** đường kết-thúc/timeout phía worker viết lại claimed khi generation worker kết thúc/timeout. **Ủng hộ:** run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout mới viết, hủy thì không. **Hệ quả trực tiếp cho verdict đợt này (KHÁC CA #50):** nếu không có lần viết-lại-cuối không-event, claimed run 233 dừng ở reattach #163 (1796044331) thì cf-cuối = 5.245 s (≥ 60) — CA #51 VẪN TÍNH. Verdict này do đó KHÔNG NHẠY với cơ chế F-218-T7-1 — parent không cần lo cơ chế khi phán CA #51. F-216-T7-1 vẫn mở ở mức call-site (cần code/host-side để xác định ai ghi claimed lúc 14:35:52Z).
- **F-219-T7-1 (điều tra thêm — DB prune tiến thêm 2 run):** `scheduler.job_runs` job `vcut-build-loop` nay chỉ còn **56 run [1795455351, 1796049351]** — run 1949f57a (sched 1795433751, cf 7, timeout) **+ run 17c51ba6 (sched 1795444551, cf 8, succeeded) KHÔNG còn trong DB** (truy vấn sched ≥ 1795433751 trả 0 dòng cho cả hai sched; run 174/175 vẫn mất) dù T7-220 vẫn đọc được cả hai lúc ~11:43Z hôm nay. **Dự báo T7-220: 1949f57a bị prune — ĐÚNG; 17c51ba6 đứng đúng cutoff mới và còn lại — SAI (nó cũng bị prune).** Prune xảy ra trong (11:43Z, 14:58Z].
  - **Mô hình biên retention BỊ BÁC:** cửa sổ vcut span 594.000 s (min = max − 604.800 + 10.800), heartbeat span 603.000 s ([1795447250, 1796050250], 305 run — min +12.600 s, max +12.600 s, cân bằng 7 slot mỗi đầu), DR span 594.000 s ([1795456800, 1796050800], 143 run — min +21.600 s = 6 slot, max +14.400 s = 4 slot, mất ròng 2 slot). Không có mô hình đơn nào (max-based hay một lần quét now-based toàn cục) khớp cả ba bảng: max-based với luật ≤ khớp vcut + heartbeat nhưng lệch DR 2 slot; một lần quét now-based toàn cục đòi cutoff chung, trong khi cutoff suy ra từ min mỗi bảng khác nhau (heartbeat ≤ 1795447250, DR > 1795453200). Cơ chế prune chính xác (theo thời gian? theo lần tạo run mới của từng bảng? theo created_at?) VẪN CHƯA XÁC ĐỊNH — ghi nhận là câu hỏi mở, không phải thay đổi verdict. T7-220 ghi "cửa sổ trùng khớp đúng biên" chỉ đúng tình cờ vì không có run nào rơi vào khoảng lệch 10.800 s lúc đó.
  - Events 2.167 dòng (was 2.165; +2 ròng), min_eid 10459 (was 10405, +54), min_ts 1795446934.092 (was 1795434114.122, +12.820 s); terminal_signals 53 dòng (was 54) [1795466178, 1796049575] — −2 cũ nhất (signal run 1949f57a @1795444589 + run 17c51ba6 @~1795445612) +1 mới nhất (signal run 233 @1796049575) = 53.
  - **Dự báo:** run f253dced (sched 1795455351, đúng min hiện tại) có thể bị prune trước lượt T7-222 nếu cutoff vượt nó; appendix221.py là bản lưu duy nhất trong tương lai của 1949f57a + 17c51ba6 (giá trị DISP mang theo ở §S3 appendix: 1795433751 / 1795444590).
  - **Hướng xử lý (đề xuất cho parent — không đổi):** (1) tiếp tục chuỗi appendix làm archive duy nhất — đã là thực hành đúng; (2) họ CA cộng dồn (45) chỉ mang theo bằng số học, không tính lại từ DB được nữa — đã khóa từ 219; (3) nếu parent muốn archive bền hơn, cần snapshot định kỳ job_runs ra đĩa (quyết của parent, T7 không tự làm); (4) T7-222 tiếp tục theo dõi min mỗi bảng để xác định cơ chế prune.
- **F-218-T7-2 (nhắc lại):** terminal message run 228 lặp lại số bản điền sẵn 216 — hồ sơ lịch sử của worker, KHÔNG phải phán mới, KHÔNG dùng làm nguồn. Bằng chứng giờ chỉ còn trong LIMITS/appendix218 do terminal_signals đã bị prune (xem F-219-T7-1).

## §7. Slot lành — ĐỀ XUẤT 1 → 2: HB 6/6 + DR 3/3 + FP 3/3

- Cửa sổ từ T7-220 cutoff (dispatch run 233 11:35:51Z) tới cutoff đợt này (dispatch run 234 14:39:36Z):
  - **HB 6/6 đúng giờ** (event = sched − 316): 11:45:34, 12:15:34, 12:45:34, 13:15:34, 13:45:34, 14:15:34 — tất cả event = sched − 316 (sched đối chiếu job_runs heartbeat, đều succeeded); lũy kế 783 → **789**. **0 slot mất; 0 slot trễ-hồi-phục.**
  - **DR 3/3 đúng giờ** (event = sched): 12:00, 13:00, 14:00 — tất cả = sched; lũy kế 461 → **464**. **0 slot mất.**
  - **FP 3/3 đúng giờ** (event = sched): FP-18 11:41:54, FP-19 12:41:54, FP-20 13:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216). **0 slot mất; 0 slot trễ-hồi-phục.** FP-21 14:41:54 sau cutoff — thuộc cửa sổ T7-222.
- **Đề xuất: chuỗi slot-lành 1 → 2** (cửa sổ lành hoàn toàn lần thứ 2 liên tiếp; NẾU parent chấp nhận 0 → 1 của 220 — parent chưa phán về đề xuất 220 trong §14.2-220). Lưu ý: đợt 221 vẫn đang chạy; các slot sau cutoff (HB 14:45:34, FP-21 14:41:54, DR 15:00...) thuộc cửa sổ T7-222 và có thể làm đứt chuỗi tiếp theo — chuỗi 2 ở đây tính cho cửa sổ T7-221 (11:35:51Z–14:39:36Z).
- Đáng chú ý: cửa sổ này có **1 reboot (#163 13:11:28Z) nhưng 0 slot mất/trễ** — scheduler hồi phục trong ~1 phút, mọi slot chạy đúng giờ. Reboot #164 (15:11:30Z) nằm NGOÀI cửa sổ này (sau cutoff) — xem §6/§10.

## §8. Gap / OUTAGE / ngưỡng 1.580 s — KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ; NHƯNG SÁT NGƯỠNG LẦN NỮA

- Events đợt 221: **45 event** (eid 12569–12613, tới cutoff dispatch run 234 14:39:36Z), **16 nhóm** (luật appendix209 — nhóm hồi phục tách đôi vì FP-18 chạy 2 run [12573,12574] + succeeded đơn không có trong cửa sổ này), **15 gap**: 363.065 / 0.101 / 218.872 / 865.327 / 933.760 / **1.579.897** / 219.433 / 865.917 / 730.984 / 202.261 / **1.579.876** / 219.761 / 865.891 / 933.840 / 1.216.906 s. Gap biên: nhóm mở [12568,12569] của T7-220 kết thúc 11:35:51.131Z — gap đầu cửa sổ này tính từ 12569 (không đếm trùng gap 771.286 s của 220).
- **MAX GAP = 1.579.897 s** (HB 12:15:34.193Z → FP-19 12:41:54.089Z) — **dưới ngưỡng 1.580 s chỉ 0.103 s**.
- **Gap thứ hai 1.579.876 s** (HB 13:15:34.166Z → FP-20 13:41:54.042Z) — dưới ngưỡng chỉ 0.124 s.
- **0 gap vượt ngưỡng → KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ.** OUTAGE #12 vẫn là mới nhất (lặng 6.606.398 s đợt 219). Đợt 221 không bị mất lượt (run 234 mở đúng lịch 14:35:51Z, dispatch +225 s vì run 233 timeout — trễ dispatch, không phải mất lượt).
- **CẢNH BÁO NGƯỠNG (đề xuất parent xem lại, T7 không tự đổi):** 2 gap nhịp HB→FP bình thường trong cửa sổ này đều sát ngưỡng (0.103 s / 0.124 s) — sát thứ hai từng ghi sau kỷ lục 0.024 s đợt 220. Nhịp HB→FP là cấu trúc (FP hẹn 26m20s sau HB ≈ 1.580 s) nên ngưỡng 1.580 s giờ **gần như không còn biên an toàn** — FP-19 chỉ cần dispatch trễ thêm 103 ms là cửa sổ này đã ghi một "outage" giả. **Ngưỡng 1.580 s GIỮ NGUYÊN theo (i)-220** — chưa có outage giả nào xảy ra (điều kiện parent đặt để xem lại ngưỡng chưa tới); T7-222 tiếp tục theo dõi.
- **Quan sát mới:** FP-18 chạy 2 run (rid `b67b7e9a` + `41eedcc9`, dispatch cách nhau ~1 s) — tạo gap nhỏ 0.101 s giữa hai nhóm con; slot FP-18 vẫn đúng giờ, KHÔNG phải slot mất. Ghi nhận để T7-222 đối chiếu xem có lặp lại không.

## §9. W1 — 0 lần ghi trong W1 (chưa có cửa W1 nào được ghi nhận)

- windows.md T4-221 tới 15:29Z chỉ có ghi chú boot (yên #89 trên #164, btime 1796051490 — xem §10) — CHƯA có cửa W1 nào được T4-221 ghi nhận (yên #89 chưa bắt đầu đo; poll test đầu 15:18:25Z đã thấy boot mới). Gate-check tươi 3 đường marker (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round221-t4/W1-ACTIVE`) trước mỗi lần ghi: 15:23:39Z (ghi appendix221.py), 15:24:37Z (chạy appendix → appendix221.txt), 15:27:39Z (vá appendix), 15:28:36Z (chạy lại appendix), ~15:30Z (ghi LIMITS này) — đều 0 file W1-ACTIVE.
- T7: **0 lần ghi trong W1** — appendix221.py + appendix221.txt + LIMITS này viết khi không có cửa W1 nào mở (windows.md không ghi cửa nào trong khoảng đó; gate-check tươi trước mỗi lần ghi). Rút kinh nghiệm F-218-T7-3: kiểm gate TRONG CÙNG lệnh trước mỗi lần ghi + kiểm mtime/md5 ngay sau (đã áp dụng cho mọi lần ghi đợt này).
- Vi phạm W1 của các luồng khác (nếu có) là việc của T4-221/T9-221 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa ~15:29Z)

- **Đã mở 8 thư mục luồng đợt 221** trong hidden_files (P1, P2, P3, P4, T4, T5, T56, T9) + T7 (luồng này); T01/T2/T8/T10 chưa có thư mục lúc kiểm — T10-221 đối chiếu sau.
- T4-221: yên #89 sẽ đo HOÀN TOÀN trên #164 (ngân sách 3/3 nguyên — không attempt nào chạy trên #163; cùng mẫu F-220-T4-1: (r) ghi sai boot do viết trước reboot). POSTBOOT #164 CÓ cờ (round221-t56/POSTBOOT_PASS, watcher-221, poll0 15:22:11Z — replay-đầy-đủ; verdict replay #164 thuộc T5-221). POSTBOOT #163 CÓ cờ (round220-t56, watcher-220, poll0 13:25:10Z).
- GAP trên đĩa: chưa kiểm lại trong lượt này (thuộc T01-221 — viết GAP theo aggregate-220 bản parent; T7 không sửa GAP).
- Chờ push 204–220 = **222/581/534/508** (theo (q)-220 bản parent). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA cộng dồn: **44 → 45 = 26S/13T/6F** (CA #51 TÍNH — run 233 TIMEOUT, cf-cuối 224 ≥ 60; CA #50 KHÔNG TÍNH theo (j)-220; CA #49 KHÔNG TÍNH theo đề xuất — run 231 cancelled, chờ parent phán; nếu parent phán tính run 231: họ → 46 = 26S/13T/6F/1C).
- SUCCEEDED chain: 1 → **0** (run 233 TIMEOUT đứt chuỗi).
- Slot-lành chain: **đề xuất 1 → 2** (cửa sổ T7-221 lành hoàn toàn: HB 6/6, DR 3/3, FP 3/3; chờ parent phán cả đề xuất 0 → 1 của 220).
- Max gap: 1.579.976 s (220, không outage — sát 0.024 s) → **1.579.897 s (221, không outage — sát 0.103 s)**; ngưỡng 1.580 s GIỮ NGUYÊN (chưa có outage giả — xem §8).
- (m): **#163 THÔ 43,304/43,479/43,797** (cho T2-222).
- (q) neo cho T10-221 (theo parent-220 sau = 239): **T10-221 trước 240 → sau 241; điều phối-221 = 242; parent-221 trước 242 → sau 243.**
- Tổng điền sẵn GIỮ 26; đợt sạch GIỮ 17 (220 KHÔNG sạch — T8 mất cờ + 3 vi phạm nhẹ W1 + 1 vi phạm cờ DECODE + T56 đóng muộn).
- F-218-T7-1 (điều tra thêm): run 233 là trường hợp thứ 5 viết-lại-không-event; verdict CA #51 KHÔNG NHẠY với cơ chế này (không có viết-lại, cf vẫn 5.245 s ≥ 60) — xem §6.
- F-219-T7-1 (điều tra thêm): prune tiến thêm 2 run (1949f57a + 17c51ba6 đã mất khỏi DB; appendix221 là archive duy nhất); mô hình "min = max − 604.800 đúng biên" BỊ BÁC — xem §6.
- Boot #164 MỚI 15:11:30Z trong lúc run 234 chạy (btime 1796051490 do T4-221 kiểm độc lập; ước lượng ban đầu của T7 lệch +7 s, đã đính chính — xem §6/§10).
- **Đính chính của chính T7 trong lượt này:** btime #164 ước lượng ban đầu 1796051497 (từ `/proc/1` mtime − 13 s theo mẫu #162) SAI +7 s so với giá trị T4-221 kiểm độc lập trên đĩa (1796051490); appendix221.py đã được vá 7 chỗ (15:27:39Z) và chạy lại — vẫn **61 PASS / 0 FAIL** (md5 mới `2927d926…`; appendix221.txt mới `df12f7b8…`). Bài học: `/proc/1` mtime − 13 s chỉ là ước lượng, không thay được kiểm độc lập của T01/T56.

## Verdict

- **Run 233: TIMEOUT (14:39:36Z, 225 s sau budget-end). CA #51: TÍNH theo luật cf-cuối (cf-cuối 224 s ≥ 60). Họ CA 44 → 45 = 26S/13T/6F. SUCCEEDED chain 1 → 0.**
- **Run 232: SUCCEEDED (11:22:59Z). CA #50: KHÔNG TÍNH (parent (j)-220 đã phán).**
- **KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ: max gap 1.579.897 s, dưới ngưỡng 1.580 s chỉ 0.103 s — sát thứ hai từng ghi. Slot-lành: đề xuất chuỗi 1 → 2 (HB 6/6, DR 3/3, FP 3/3). Ngưỡng 1.580 s GIỮ NGUYÊN (chưa có outage giả).**
- **(m) #163 THÔ 43,304/43,479/43,797 (cho T2-222).**
- **F-218-T7-1: trường hợp thứ 5 viết-lại-không-event (run 233, 14:35:52Z) — nhưng verdict CA #51 KHÔNG NHẠY với cơ chế này (không có viết-lại, cf vẫn 5.245 s ≥ 60).**
- **F-219-T7-1: prune tiến thêm 2 run (1949f57a + 17c51ba6 mất khỏi DB; dự báo 17c51ba6 sống sót SAI); mô hình "cửa sổ đúng biên retention" BỊ BÁC (span 594.000 s, không phải 604.800 s).**
- **Boot #164 MỚI 15:11:30Z (btime 1796051490, T4-221 kiểm độc lập); run 234 requeue 15:12:28Z (+58,190 s sau btime — chậm hơn mẫu 42–52 s); HB 15:15:34 đúng giờ sau reboot.**
- **W1: T7 0 vi phạm (gate-check tươi trước mỗi lần ghi; chưa có cửa W1 nào được ghi nhận tới 15:29Z).**
- **Run 234 đang chạy, dispatch trễ +225 s (14:39:36Z) vì run 233 timeout — snapshot cho T7-222.**
- T7 đóng cờ.
