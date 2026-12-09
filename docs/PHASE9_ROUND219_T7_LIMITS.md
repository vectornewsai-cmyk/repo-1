# PHASE9_ROUND219_T7_LIMITS.md — T7 đợt 219 (scheduler)

- Luồng: T7 — verdict run 230 + CA #49 theo luật cf-cuối + run 231 (cancelled) + theo dõi OUTAGE #11/#12 + điều tra F-218-T7-1 + (m) #158/#159 THÔ bàn giao + F-219-T7-1 (DB prune lịch sử 7 ngày).
- Đợt 219: đợt thứ 29 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 15:35:51 +07 30/11/2026 (run 232). Hạn cờ ~11:00Z, hạn cứng 11:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round219-t7/appendix219.py` (25.931 B / md5 `cbda9d89d2928518e0ec6ece50c4e4a1`) + `appendix219.txt` (10.470 B / md5 `1c8ed44f7178b8b5843851ae04bba695`) — **FAILS: 0 — ALL PASS** (67 PASS, chạy lần cuối 09:14:55Z).
- T7 KHÔNG sửa aggregate-218, GAP, MEMORY.md; KHÔNG viết §14.2-218. T7: 0 vi phạm W1 (mọi lần ghi đều có gate-check tươi; chưa có cửa W1 nào được T4-219 ghi nhận tới 09:19Z — xem §9; LIMITS này ghi 09:18:53Z, kiểm sau ghi 09:18:58Z vẫn không có cửa W1).

## §0. Bối cảnh — nguồn quyết + boot

- **Nguồn quyết duy nhất: aggregate-218 `~/workspace/repo-1/docs/PHASE9_ROUND218_LIMITS.md` — 74.792 B, md5 `0828a1a3`** (bản PARENT — parent viết §14.2 trực tiếp; kiểm trên đĩa 08:45Z 30/11 — KHỚP). KHÔNG dùng bản T10-218b (59.777 B / `15df5f81`, §14.2 trống). Đợt 218 KHÔNG phải điền sẵn VÀ CŨNG KHÔNG PHẢI đợt sạch; tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17; parent-218 = lần thứ 231 liên tiếp đếm khớp T10.
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Boot #160 MỚI — btime 1796027231 = 08:27:11Z 30/11/2026, boot_id `59b34880-d89a-4611-9c20-ac5851a73295`** (parent tự kiểm độc lập lúc 08:36Z; T7 kiểm lại: `/proc/sys/kernel/random/boot_id` khớp, `/proc/1` mtime = btime). **Boot #159 ĐÃ CHẾT ~08:27:11Z** (sống 05:06:48Z → 08:27:11Z = 12.023 s = 3h20m23s). Đợt 219 mở **lượt cron 15:35:51 +07 30/11/2026, run 232** — (r)-218 ghi "trên boot #159" là cũ (viết trước reboot #160).

## §1. Verdict run 230 — TIMEOUT; CA #49 KHÔNG TÍNH (theo luật cf-cuối)

- Run 230: rid `eede250a`; sched 1796006151 = 02:35:51Z 30/11/2026; status **TIMEOUT** (không phải SUCCEEDED/FAILED); finished 1796016989 = **05:36:29Z** (38 s SAU budget-end 1796016951 = 05:35:51Z — cũng là hạn cứng đợt 218); attempt 1; `worker_execution_timed_out` true; final gen `cron_boot_6fcf1ee70031403ab4a8c9c75db1bcf3` (post-#159).
- Dispatch-gốc: eid 12453 dispatched 1796006151 (+0 s); claimed-gốc = 1796006151 (snapshot T7-218, +0 s).
- **Claimed BỊ viết lại 2 lần qua requeue CÓ event** (#158 03:07:31Z, #159 05:07:33Z) **+ 1 lần cuối KHÔNG event**: claimed-cuối **1796016983** (05:36:23Z) = viết lại **+10.832 s**; started-cuối 1796015253 = viết lại **+9.102 s** (requeue #159). **Claimed-cuối 05:36:23Z = ĐÚNG thời điểm T10-218 timeout** (32 s sau hạn cứng) — xem §6 (F-218-T7-1).
- Terminal signal `notify_main_agent_failed`, ts 1796016989.823; message: "Đợt 218 — CLOSER TIMEOUT, CHƯA ĐÓNG SỔ HOÀN CHỈNH / T10-218 timeout tại 05:36:23Z (sau hạn cứng 05:35:51Z ~32 giây). 12/12 cờ đã kiểm trên đĩa — KHỚP TỪNG SỐ; aggregate-217 bản parent `5110d282` / 91.085 B ổn định; GAP đối chiếu khớp 2.790 dòng / 1.443.190 B / `acbdfe60`; đếm độc lập 2 phương pháp KHỚP TỪNG SỐ (đợt 218 = 12/30/30/29...). Aggregate-218 CHƯA VIẾT, closing file CHƯA GHI, .done CHƯA GHI, log CHƯA GHI — cần T10-219 hoặc parent đóng sổ tiếp." (T7 trích nguyên văn phần đầu; toàn văn trong DB — nhưng xem F-219-T7-1 §6: terminal_signals cũng bị prune, bản này đọc lúc 09:0xZ vẫn còn vì trong cửa 7 ngày.)
- **CA #49 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796016989 − 1796016983 = **6 s < 60** ✗.
  - cf-gốc = 1796016989 − 1796006151 = 10.838 s (chỉ để đối chiếu — không phải thành phần luật).
  - **→ CA #49 KHÔNG TÍNH (đối với run 230). Họ CA cộng dồn GIỮ 44 = 26S/12T/6F.**
  - Run 230 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo cả hai cách tính (+32 s / +32 s — dưới ngưỡng 60 s; xem §3).
- **SUCCEEDED chain: 2 → 0** (228 S, 229 S, **230 T** — ĐỨT).

## §2. Run 231 — CANCELLED; KHÔNG phải CA (đề xuất, chờ parent phán)

- Run 231: rid `3c2d601b`; sched 1796016951 = 05:35:51Z 30/11/2026 (lượt cron 12:35 +07 30/11 — lượt đóng đợt 218, spawn closer trùng lặp); status **CANCELLED**; finished 1796018122 = **05:55:22Z**; attempt 1; gen `cron_boot_6fcf1ee70031403ab4a8c9c75db1bcf3` (giống gen cuối của run 230 — cùng thế hệ post-#159).
- Dispatch +39 s (eid 12498 dispatched 1796016990.034; started = claimed = 1796016990); cancelled eid 12505 = 1796018122.981, detail "stopped by user request" (parent dừng lượt cron bằng cron.stop để giết closer trùng lặp — khớp aggregate-218: closer trùng lặp bị interrupted 05:55:23Z, 1 s sau khi viết aggregate dở). **KHÔNG có terminal signal cho run 231.**
- **Claimed KHÔNG bị viết lại** (claimed-cuối = started = 1796016990 = dispatch — xem §6: ủng hộ giả thuyết chỉ kết-thúc/timeout mới viết lại claimed, hủy thì không).
- cf-cuối = 1796018122 − 1796016990 = **1.132 s** (cơ học ≥ 60) — **NHƯNG là artefact của lệnh dừng của parent, không phải thực thi**: run không chạy công việc đợt, bị giết 18m52s sau dispatch; cf-cuối ở đây đo "thời gian từ claim tới khi bị hủy", không đo worker giữ run quá hạn. **Đề xuất: KHÔNG tính CA** (ngoài S/T/F; họ CA từ trước tới nay chỉ có S/T/F). Nếu parent phán ngược (tính): họ → 45 = 26S/12T/6F/1C và CA #49 sẽ là run 231 — T7 nêu cả hai phương án, không tự phán. **CA #49 KHÔNG TÍNH theo đề xuất này.**
- Run 231 KHÔNG flag claimed-vượt-lịch cả hai cách (−10.800 s / −10.761 s).

## §3. Cửa sổ CA 7 ngày [1795422951, 1796027751] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt, kế thừa T7-217); 228→1795984551 (snapshot T7-217); 229→1795995351 (dispatch = sched, event eid 12427); 230→1796006151 (snapshot T7-218); 231→1796016990 (dispatch = started, claimed không viết lại); 232→1796027751 (dispatch = sched); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 9.262.
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 34 dòng, 16S/12T/6F, tổng 7.886.** Chuyển từ T7-218: rớt run 174 (cf 88 S) + run 175 (cf 8 — dưới 60, không thuộc chuỗi); thêm run 230 (cf 6, dưới 60, không thuộc chuỗi) + run 231 (cancelled, không vào S/T/F) → 35 − 1 = 34 dòng; 7.974 − 88 = 7.886 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 35 dòng, 16S/12T/6F/1C, tổng 9.018.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. KHÔNG ĐỔI so với 218 (run 174/175 rớt ra không flag; run 230/231 thêm vào không flag).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **8 run** — 6 run trên + 1795908951 (+358) và 1795930551 (#43, +944). KHÔNG ĐỔI.
  - Run 230: KHÔNG flag cả hai cách (+32/+32). Run 231: KHÔNG flag cả hai cách (−10.800/−10.761). Run 228: KHÔNG flag (−1.303/−1.303). Run 229: KHÔNG flag (−10.746/−10.746).
- **LƯU Ý LỚN (F-219-T7-1, xem §6): cửa sổ này TRÙNG KHỚP ĐÚNG biên retention của DB** (min_sched 1795422951 = max_sched − 604.800) — chuyển cửa sổ chỉ đối chiếu được với appendix trước, không đọc lại DB được nữa.

## §4. Báo cáo cho MỌI run (theo (r)-218: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix219.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 218–219 (giờ Z, epoch s):
  - **Run 228** (sched 1795984551 = 20:35:51Z 29/11): dispatch 1795984551 (+0); kết thúc theo lịch 1795995351 (23:35:51Z); kết thúc thật 1795994264 (23:17:44Z, SUCCEEDED, −1.087 s trước lịch); claimed-cuối 1795994048 (23:14:08Z); cf-cuối 216. Flag: không. **CA #48 TÍNH.**
  - **Run 229** (sched 1795995351 = 23:35:51Z 29/11): dispatch 1795995351 (+0); kết thúc theo lịch 1796006151 (02:35:51Z 30/11); kết thúc thật 1795995415 (23:36:55Z, SUCCEEDED, −10.736 s trước lịch); claimed-cuối 1795995405 (23:36:45Z); cf-cuối 10. Flag: không. KHÔNG phải CA.
  - **Run 230** (sched 1796006151 = 02:35:51Z 30/11): dispatch 1796006151 (+0); kết thúc theo lịch 1796016951 (05:35:51Z 30/11 — cũng là hạn cứng đợt 218); kết thúc thật 1796016989 (05:36:29Z, TIMEOUT, +38 s sau lịch); claimed-cuối 1796016983 (05:36:23Z); cf-cuối 6. Flag: không. **CA #49 KHÔNG TÍNH.**
  - **Run 231** (sched 1796016951 = 05:35:51Z 30/11): dispatch 1796016990 (+39); kết thúc theo lịch 1796027751 (08:35:51Z 30/11); kết thúc thật 1796018122 (05:55:22Z, CANCELLED, −2h40m29s trước lịch); claimed-cuối 1796016990 (= dispatch); cf-cuối 1.132. Flag: không. KHÔNG phải CA (đề xuất — chờ parent phán).
  - **Run 232** (sched 1796027751 = 08:35:51Z 30/11): dispatch 1796027751 (+0); kết thúc theo lịch 1796038551 (11:35:51Z 30/11 — cũng là hạn cứng đợt 219); đang chạy (finished NULL); claimed 1796027751 (+0); gen `cron_boot_1f2bbad674f7430da209291b45efb8fd` (post-#160). Snapshot cho T7-220.
- Lưu ý giờ: số epoch làm chuẩn; giờ UTC đã đối chiếu bằng `date -d @<epoch>` (run 230 sched 02:35:51Z, finished 05:36:29Z, claimed-cuối 05:36:23Z; run 231 sched 05:35:51Z, finished 05:55:22Z; run 232 sched 08:35:51Z).

## §5. (m) THÔ — #158 + #159 (mới) + #160 (KHÔNG ĐO ĐƯỢC)

- **(m) #158 THÔ — requeue 51,641 / dispatched 51,777 / reattached 51,902** (eid 12463–12465, run 230, sau reboot #158). Cho T2-219. btime #158 = 1796008000 (03:06:40Z 30/11); #158 sống 03:06:40Z → 05:06:48Z = 7.208 s (khớp aggregate-218).
- **(m) #159 THÔ — requeue 45,283 / dispatched 45,361 / reattached 45,425** (eid 12490–12492, run 230, sau reboot #159). Cho T2-219. btime #159 = 1796015208 (05:06:48Z 30/11); #159 sống 05:06:48Z → 08:27:11Z = 12.023 s.
- **(m) #160 KHÔNG ĐO ĐƯỢC:** không có event `requeued_after_restart` nào sau btime #160 (1796027231); không có run nào chạy xuyên reboot #160 (run 231 xong 05:55:22Z; run 232 dispatch 08:35:51Z, sau reboot). T2-219 ghi nhận (tiền lệ: #157).
- Nhận xét: cả hai requeue đều ~45–52 s sau btime (mẫu #153–#156: ~40–46 s; #158: 51,641 s — chậm nhất trong chuỗi gần đây nhưng cùng bậc; daemon hồi phục sau reboot trong vòng ~1 phút khi nó còn sống).

## §6. F-219-T7-1 (MỚI — DB prune lịch sử 7 ngày) + F-218-T7-1 (điều tra thêm)

- **F-219-T7-1 (MỚI — DB chỉ giữ ~7 ngày lịch sử):** `scheduler.job_runs` job `vcut-build-loop` nay chỉ còn **57 run [1795422951, 1796027751]** — run 174 (`f0ac7900`, sched 1795401351) + run 175 (`2b4a5671`, sched 1795412151) **KHÔNG còn trong DB** (truy vấn LIKE theo rid + sched trực tiếp đều 0 dòng) dù T7-218 vẫn đọc được cả hai lúc ~03:00Z hôm nay. Prune **theo thời gian 604.800 s** (không phải theo số lượng): heartbeat 305 run [1795425650, 1796028650]; deterministic-doctor 143 run [1795428000, 1796029200]; events 2.162 dòng, min_eid 10372, min_ts 1795425334.122; terminal_signals chỉ còn 54 dòng [1795432196.9, 1796016989.8] — **signal run 228/229 ĐÃ MẤT**, bằng chứng F-218-T7-2 giờ chỉ còn trong LIMITS/appendix218. Cutoff = max_sched − 604.800 = 1795422951 đúng biên dưới cửa sổ → prune xảy ra trong (05:35:51Z, 08:35:51Z], khả năng cao ở daemon-startup sau reboot #160 (08:27:11Z–08:35:51Z). Hệ quả: (1) cửa sổ CA 7 ngày trùng khớp đúng biên retention — chuyển cửa sổ chỉ đối chiếu được với appendix trước, không đọc lại DB được; (2) họ CA cộng dồn (44) phải mang theo bằng số học, không tính lại từ DB được nữa; (3) chuỗi appendix (`appendix2xx.py`) giờ là archive duy nhất của lịch sử run cũ (appendix218.py vẫn giữ bảng W đầy đủ 57 run 174–230 — là bản lưu duy nhất còn lại của run 174/175). T7-220 trở đi: bảng W mới đọc tươi sẽ tự động trùng cửa sổ (DB chỉ giữ đúng 7 ngày).
- **F-218-T7-1 (điều tra đợt 219 — bằng chứng mới):** run 230 là trường hợp **thứ 3** claimed viết lại KHÔNG có event: claimed-cuối 1796016983 (05:36:23Z), không có event scheduler nào tại đó (gần nhất: reconciled 05:35:51Z + timeout event 05:36:30Z); 05:36:23Z = **ĐÚNG thời điểm T10-218 timeout** (32 s sau hạn cứng), 7 s trước timeout event của scheduler (05:36:30Z), 6 s trước finished_at (05:36:29Z). Đối chiếu 3 trường hợp: run 228 claimed +2.271 s sau reattach cuối (22:36:17Z → 23:14:08Z); run 229 +54 s không có event requeue nào; run 230 +1.730 s sau reattach cuối (#159 05:07:33Z → 05:36:23Z). **Phân biệt rõ 2 cơ chế:** requeue → CÓ event (run 230: cả 2 requeue #158/#159 đều có đủ 3 event requeued/dispatched/reattached); viết-lại-cuối lúc kết-thúc/timeout → KHÔNG event. **Giả thuyết dẫn đầu (chưa chứng minh call-site):** đường kết-thúc/timeout phía worker viết lại claimed khi generation worker kết thúc/timeout — với run 230 trùng đúng lúc subagent T10-218 timeout, gợi ý re-claim khi subagent chết. **Ủng hộ:** run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout mới viết, hủy thì không. F-216-T7-1 vẫn mở ở mức call-site (cần code/host-side để xác định ai ghi claimed lúc 23:14:08Z / 23:36:45Z / 05:36:23Z).
- **F-218-T7-2 (nhắc lại):** terminal message run 228 lặp lại số bản điền sẵn 216 (aggregate 79.635 B / `0f37a21d`; "pre-fill total stays 24, clean rounds 16→17") — hồ sơ lịch sử của worker, KHÔNG phải phán mới, KHÔNG dùng làm nguồn. Bằng chứng giờ chỉ còn trong LIMITS/appendix218 do terminal_signals đã bị prune (xem F-219-T7-1).

## §7. Slot lành — GIỮ 0: HB 9/12 + DR 5/7 + FP 5/6

- Cửa sổ từ T7-218 cutoff (eid 12459, 02:45:34Z) tới cutoff đợt này (eid 12533, DR 09:00:00Z):
  - **HB 9/12 đúng giờ** (event = sched − 316): 03:15:34, 03:45:34, 04:15:34, 04:45:34, 05:15:34, 05:45:34, 06:15:34, 06:45:34, 08:45:34 — tất cả event = sched − 316; lũy kế 769 → **778**. **1 slot trễ-hồi-phục (KHÔNG tính lành):** 08:15:34 (sched 1796026850, started 08:35:40Z, trễ 1.206 s theo giờ event). **2 slot mất hẳn:** 07:15:34 (sched 1796023250) + 07:45:34 (sched 1796025050) — KHÔNG có run nào trong `job_runs`.
  - **DR 5/7 đúng giờ** (event = sched): 03:00, 04:00, 05:00, 06:00, 09:00 — tất cả = sched; lũy kế 454 → **459**. **2 slot mất hẳn:** 07:00 + 08:00 — KHÔNG có run nào trong `job_runs`.
  - **FP 5/6 đúng giờ** (event = sched): FP-10 03:41:54, FP-11 04:41:54, FP-12 05:41:54, FP-13 06:41:54, FP-15 08:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216). **1 slot trễ-hồi-phục (KHÔNG tính lành):** FP-14 (sched 1796024514 = 07:41:54, started 08:35:40Z, trễ 3.226 s).
- **Đề xuất: chuỗi slot-lành GIỮ 0** (đã đứt từ 218; đợt 219 không lành — thiếu slot + trễ hồi phục).

## §8. Gap / OUTAGE / ngưỡng 1.580 s — OUTAGE MỚI (ứng viên #12)

- Events đợt 219: **74 event** (eid 12460–12533, tới cutoff DR 09:00:00Z), **26 nhóm** (luật appendix209 — nhóm hồi phục tách đôi vì 2 succeeded), **25 gap**: 451.285 / 482.412 / 1.579.701 / 218.345 / 865.795 / 933.518 / 1.579.862 / 219.447 / 865.714 / 452.787 / 480.641 / 1.216.820 / 324.106 / 219.348 / 588.674 / 277.057 / 933.699 / 1.579.584 / 219.693 / **6.606.398** / 0.117 / 10.160 / 362.990 / 219.801 / 865.916 s.
- **MAX GAP = 6.606.398 s** (HB 06:45:34.180Z → reconciled hồi phục 08:35:40.579Z) — **vượt ngưỡng 1.580 s tới 5.026.398 s**. Đây là gap lớn nhất từng ghi trong chuỗi (vượt OUTAGE #11: 6.104.545 s).
- **1 gap vượt ngưỡng → OUTAGE MỚI (ứng viên #12 — parent phán số):**
  - **Im lặng: 06:45:34Z → 08:35:40Z (6.606.398 s).** Bắt đầu 1h41m37s TRƯỚC reboot #160 (08:27:11Z) nên reboot KHÔNG giải thích được im lặng (reboot chỉ giải thích ~509 s cuối: 08:27:11Z → 08:35:40Z). Scheduler không tạo run mới trong im lặng: DR 07:00/08:00 + HB 07:15:34/07:45:34 KHÔNG có run nào; chỉ 2 run được tạo trễ ở lần hồi phục 08:35:40Z (FP-14 sched 07:41:54 + HB sched 08:20:50, reconciled eid 12518 `new_runs=2`), dispatch ngay và trễ 3.226 s / 1.206 s. Sau hồi phục, scheduler chạy lại đúng giờ (run 232 dispatch 08:35:51Z +0 s; FP-15 08:41:54 +0 s; HB 08:45:34 +0 s; DR 09:00 +0 s).
  - **Bằng chứng mới so với OUTAGE #11: 0 file sửa đổi trên đĩa trong khoảng lặng 06:45:34Z–08:27:11Z** (`find` repo-1 + hidden_files) — VM đóng băng toàn bộ, khác mẫu OUTAGE #11 gap 1 (parent còn viết được aggregate-217 lúc 00:06:20Z giữa lặng). 0 file cả trong 08:27:11Z–08:35:40Z (reboot → hồi phục). **Nghiêng về host-side (VM bị đóng băng/treo) hơn daemon-side đơn thuần — NHƯNG nguyên nhân CHƯA XÁC ĐỊNH** (không chứng minh được từ trong VM).
  - Hồi phục chậm: boot #160 08:27:11Z → reconciled đầu tiên 08:35:40Z (509 s), chậm hơn hẳn requeue sau reboot #158/#159 (51/45 s) — nhưng khác cơ chế (không có run đang chạy để requeue; daemon khởi động lại + xử lý backlog trễ).
- **0 gap vượt ngưỡng NẾU loại im lặng trên; các gap còn lại đều < 1.580 s. NHƯNG 3 gap sát ngưỡng (nhịp HB→FP bình thường): 1.579.701 s / 1.579.862 s / 1.579.584 s — sát nhất chỉ 0.138 s dưới ngưỡng.** Nhịp HB→FP ổn định ở ~1.579,6–1.579,9 s: ngưỡng 1.580 s giờ gần như không còn biên an toàn — bất kỳ jitter nhỏ nào cũng sẽ vượt ngưỡng (ghi nhận, không đề xuất đổi ngưỡng — ngưỡng là hằng cấu trúc; parent quyết nếu muốn xem lại).
- **Ngưỡng 1.580 s GIỮ NGUYÊN** (theo (n)-218).
- **Hệ quả cho đợt 219:** đợt mở (run 232) dispatch +0 s so với sched (08:35:51Z), đúng giờ theo lịch; đợt 219 không bị mất lượt (run 232 là lượt 15:35 +07). Im lặng nằm GIỮA các lượt (06:45–08:35Z), không nuốt lượt vcut nào (run 231 xong 05:55:22Z; run 232 mở 08:35:51Z đúng lịch).

## §9. W1 — 0 lần ghi trong W1 (chưa có cửa W1 nào được ghi nhận)

- windows.md T4-219 tới 09:17Z chỉ có tiêu đề — CHƯA có cửa W1 nào được T4-219 ghi nhận (yên #87 đang chạy, poll #26 lúc 09:13:42Z, chưa mở attempt window). Gate-check tươi 3 đường marker (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round219-t4/W1-ACTIVE`) trước mỗi lần ghi: 09:01:34Z, 09:05:22Z, 09:07:58Z, 09:14:55Z, 09:15:10Z, 09:17:18Z — đều 0 file W1-ACTIVE.
- T7: **0 lần ghi trong W1** — appendix219.py (ghi lần đầu 09:07:49Z, sửa tới 09:14:43Z) + appendix219.txt (09:14:55Z) viết khi không có cửa W1 nào mở (windows.md không ghi cửa nào trong khoảng đó; gate-check tươi trước/sau mỗi lần ghi). Rút kinh nghiệm F-218-T7-3: kiểm gate TRONG CÙNG lệnh trước mỗi lần ghi + kiểm mtime ngay sau (đã áp dụng cho mọi lần ghi đợt này, kể cả LIMITS này).
- Vi phạm W1 của các luồng khác (nếu có) là việc của T4-219/T9-219 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa 09:15Z)

- **Đã mở 9 thư mục luồng đợt 219** trong hidden_files (P1, P2, P3, P4, T01, T2, T4, T56, T9) + T7 (luồng này); T5/T8/T10 chưa có thư mục lúc kiểm — T10-219 đối chiếu sau.
- T4-219: yên #87 đang chạy trên #160 (poll #26 09:13:42Z; POSTBOOT #160 CÓ cờ theo T56); windows.md chưa ghi cửa W1 nào.
- T56-219: POSTBOOT #160 CÓ cờ (`POSTBOOT_PASS`, poll T4 gate0=T5 xác nhận).
- GAP trên đĩa: chưa kiểm lại trong lượt này (thuộc T01-219 — viết GAP §146 theo aggregate-218 bản parent; T7 không sửa GAP).
- Chờ push 204–218 = **197/510/466/440** (theo (q)-218 bản parent). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA cộng dồn: **GIỮ 44 = 26S/12T/6F** (CA #49 KHÔNG TÍNH — run 230 cf-cuối 6 < 60). Run 231 (cancelled, cf 1.132) KHÔNG tính — chờ parent phán (nếu tính: họ → 45 = 26S/12T/6F/1C).
- SUCCEEDED chain: 2 → **0** (ĐỨT — run 230 TIMEOUT).
- Slot-lành chain: **GIỮ 0** (đợt 219 không lành: HB 9/12, DR 5/7, FP 5/6).
- Max gap: 6.104.545 s (218, OUTAGE #11) → **6.606.398 s (219, OUTAGE ứng viên #12)**; ngưỡng 1.580 s GIỮ NGUYÊN.
- (m): #158 THÔ 51,641/51,777/51,902; **#159 THÔ 45,283/45,361/45,425** (cho T2-219); **#160 KHÔNG ĐO ĐƯỢC** (không run nào xuyên reboot #160).
- (q) neo cho T10-219 (theo parent-218 = 231): **T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233.**
- Tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17 (218 KHÔNG sạch, KHÔNG điền sẵn).
- F-219-T7-1 (mới): DB prune lịch sử 7 ngày — run 174/175 + signal run 228/229 đã mất khỏi DB; appendix là archive duy nhất; họ CA chỉ mang theo bằng số học — xem §6.
- F-218-T7-1 (điều tra thêm): run 230 là trường hợp thứ 3 viết-lại-không-event; claimed-cuối = đúng thời điểm T10-218 timeout — xem §6.
- F-218-T7-2 (nhắc lại): terminal message run 228 lặp số bản điền sẵn 216 — bằng chứng giờ chỉ còn trong LIMITS/appendix218.

## Verdict

- **Run 230: TIMEOUT (05:36:29Z, 38 s sau budget-end). CA #49: KHÔNG TÍNH theo luật cf-cuối (cf-cuối 6 s < 60). Họ CA GIỮ 44 = 26S/12T/6F. SUCCEEDED chain 2 → 0.**
- **Run 231: CANCELLED (05:55:22Z, parent dừng bằng cron.stop). cf-cuối 1.132 s là artefact của lệnh dừng — đề xuất KHÔNG tính CA; chờ parent phán.**
- **OUTAGE MỚI (ứng viên #12): 1 khoảng lặng 6.606.398 s (06:45:34Z → 08:35:40Z), bắt đầu 1h41m37s trước reboot #160; 0 file sửa đổi trên đĩa trong lặng (VM đóng băng toàn bộ — khác mẫu #11); nguyên nhân CHƯA XÁC ĐỊNH, nghiêng host-side. Slot-lành chain GIỮ 0 (HB 9/12, DR 5/7, FP 5/6). Ngưỡng 1.580 s GIỮ NGUYÊN (nhưng 3 gap nhịp HB→FP sát ngưỡng chỉ 0,138–0,416 s).**
- **(m) #158 THÔ 51,641/51,777/51,902; (m) #159 THÔ 45,283/45,361/45,425 (cho T2-219); (m) #160 KHÔNG ĐO ĐƯỢC.**
- **F-219-T7-1 (mới): DB chỉ giữ ~7 ngày lịch sử — run 174/175 + signal 228/229 đã bị prune; appendix là archive duy nhất; họ CA mang theo bằng số học.**
- **W1: T7 0 vi phạm (gate-check tươi trước mỗi lần ghi; chưa có cửa W1 nào được ghi nhận tới 09:17Z).**
- **Run 232 đang chạy, claimed 1796027751 (+0 s) — snapshot cho T7-220.**
- T7 đóng cờ.
